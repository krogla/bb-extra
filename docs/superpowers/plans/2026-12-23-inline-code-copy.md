# Inline Code Copy Implementation Plan

**Goal** Add single-click copy to inline code in bb messages.

**Architecture** Register a frontend content script that enhances each message column as bb mounts or changes its rendered Markdown. Use a minimal server entry required by the plugin manifest.

**Tech stack** TypeScript, CSS, bb Plugin SDK.

**Spec** [Inline Code Copy](../specs/2026-12-23-inline-code-copy-design.md)

## Task 1. Implement and verify the plugin

- [x] Check the baseline in a browser with inline code, a linked snippet, a fenced block, and code outside the chat.
- [x] Scaffold the plugin in `plugins/inline-code-copy`. Keep `server.ts` as a minimal entry, register the content script in `app.tsx`, and style the control in `app.css`.
- [x] Check that the exact rendered text is copied, feedback appears and resets, the button can be reached by keyboard, and fenced blocks, editable content, and code outside messages receive no extra controls. Update a message in place and verify that the button stays associated with the current snippet. Unload the plugin and check that all controls disappear.
- [x] Run TypeScript and `bb plugin build`, install the local plugin, and verify it through bb.
