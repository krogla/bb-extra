# Inline Code Copy

Approved 2026-12-23.

Add a small copy icon after inline Markdown code in user and assistant messages. One click copies the rendered snippet as plain text. The icon appears on hover or keyboard focus with a mouse and stays visible on touch. A check signals success for one second. A failed write shows an error on the button.

Use a bb content script to decorate snippets in the existing transcript. It can cover both sides of the conversation and turns that are still streaming. A code-fence renderer targets fenced blocks, which already have a copy button in bb. A core renderer change would require shipping a bb app update.

The plugin uses the host clipboard API. It scopes its buttons to chat messages, skips preformatted blocks and editable content, and places buttons outside links. It cleans up when bb unloads the script. It targets bb 0.52, whose transcript markup was inspected for this design.
