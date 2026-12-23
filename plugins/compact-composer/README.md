# Compact Composer

Make the bb prompt box one line tall. It grows with the text up to 10 lines, then scrolls inside.

To change the limit, edit `MAX_LINES` in `app.tsx`, then run `bb plugin build` and `bb plugin reload compact-composer`.

The plugin overrides the height of bb's internal `data-promptbox-editor-scroll` element. If a bb update renames it, the prompt box returns to its default height.

## Local install

Requires bb 0.52 or later. Run from this directory.

```sh
npm ci
bb plugin install .
```
