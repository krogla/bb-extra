import { definePluginApp, experimental_copyToClipboard } from "@get-bb/plugin-sdk/app";
import "./app.css";

const messageSelector = "[data-message-column]";
const snippetSelector = "code, a[data-clipboard-inline-code]";
const buttonClass = "bb-inline-code-copy";

function mount({ signal }: { signal: AbortSignal }): () => void {
  const buttons = new WeakMap<Element, HTMLButtonElement>();
  const resetTimers = new Map<HTMLButtonElement, number>();

  function setFeedback(button: HTMLButtonElement, state: "ready" | "pending" | "copied" | "failed"): void {
    const label = {
      ready: "Copy code",
      pending: "Copy code",
      copied: "Copied",
      failed: "Could not copy code",
    }[state];
    button.dataset.copyState = state;
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  function clearFeedbackTimer(button: HTMLButtonElement): void {
    window.clearTimeout(resetTimers.get(button));
    resetTimers.delete(button);
  }

  function createButton(snippet: Element): HTMLButtonElement {
    const button = document.createElement("button");
    button.type = "button";
    button.className = buttonClass;
    setFeedback(button, "ready");

    button.addEventListener("click", async (event) => {
      event.stopPropagation();
      if (signal.aborted || button.dataset.copyState === "pending") return;

      clearFeedbackTimer(button);
      setFeedback(button, "pending");
      const copied = await experimental_copyToClipboard({ text: snippet.textContent ?? "" });
      if (signal.aborted) return;
      if (!button.isConnected) {
        setFeedback(button, "ready");
        return;
      }

      setFeedback(button, copied ? "copied" : "failed");
      resetTimers.set(button, window.setTimeout(() => {
        setFeedback(button, "ready");
        resetTimers.delete(button);
      }, 1000));
    });

    buttons.set(snippet, button);
    return button;
  }

  function updateMessage(message: Element): void {
    if (!message.isConnected) return;

    const unusedButtons = new Set(
      Array.from(message.querySelectorAll<HTMLButtonElement>(`.${buttonClass}`))
        .filter((button) => button.closest(messageSelector) === message),
    );
    const lastButtonsByLink = new Map<Element, HTMLButtonElement>();
    for (const snippet of message.querySelectorAll(snippetSelector)) {
      if (snippet.closest(messageSelector) !== message ||
          snippet.closest("pre, [contenteditable]:not([contenteditable=false])")) continue;

      const link = snippet.closest("a");
      if (link?.matches("a[data-clipboard-inline-code]") && link !== snippet) continue;

      const button = buttons.get(snippet) ?? createButton(snippet);
      const previous = link ? lastButtonsByLink.get(link) ?? link : snippet;
      if (previous.nextSibling !== button) previous.after(button);
      if (link) lastButtonsByLink.set(link, button);
      unusedButtons.delete(button);
    }

    for (const button of unusedButtons) {
      button.remove();
    }
  }

  const observer = new MutationObserver((records) => {
    const messages = new Set<Element>();
    for (const record of records) {
      if (record.target instanceof Element) {
        const message = record.target.closest(messageSelector);
        if (message) messages.add(message);
      }
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches(messageSelector)) messages.add(node);
        for (const message of node.querySelectorAll(messageSelector)) messages.add(message);
      }
    }

    for (const message of messages) updateMessage(message);
  });

  for (const message of document.querySelectorAll(messageSelector)) updateMessage(message);
  observer.observe(document.body, { childList: true, subtree: true });

  return () => {
    observer.disconnect();
    for (const timer of resetTimers.values()) window.clearTimeout(timer);
    resetTimers.clear();
    for (const button of document.querySelectorAll(`.${buttonClass}`)) button.remove();
  };
}

export default definePluginApp((app) => {
  app.contentScripts.register({ id: "inline-code-copy", mount });
});
