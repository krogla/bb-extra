// Prompt box: 1 line tall by default, grows with content up to MAX_LINES,
// then scrolls inside.
//
// Targets bb--composer's scroll container. Its inline style sets
// minHeight 68px and maxHeight ~50% of the shell; we override both.
// Line height comes from ProseMirror (leading 1.7, same font-size as the
// container, so `em` matches); 1rem = pt-3 + pb-1 padding.
import { definePluginApp } from "@get-bb/plugin-sdk/app";

const MAX_LINES = 10;
const LINE = "1.7em";
const PADDING = "1rem";

const CSS = `
[data-promptbox-editor-scroll] {
  min-height: calc(${LINE} + ${PADDING}) !important;
  max-height: min(
    calc(${LINE} * ${MAX_LINES} + ${PADDING}),
    var(--composer-editor-available-height, 100dvh)
  ) !important;
}
`;

export default definePluginApp((app) => {
  app.contentScripts.register({
    id: "composer-height",
    mount() {
      const style = document.createElement("style");
      style.dataset.bbPlugin = "compact-composer";
      style.textContent = CSS;
      document.head.append(style);
      return () => style.remove();
    },
  });
});
