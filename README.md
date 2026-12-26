# bb-extra

Plugins for bb.

- [Inline Code Copy](plugins/inline-code-copy) adds a copy button to inline code in chat messages.
- [Compact Composer](plugins/compact-composer) makes the prompt box one line tall and grows it up to 10 lines. It also asks before Stop cancels a run.

## Install from a local checkout

Run from the repository root. Replace `inline-code-copy` with the plugin you want.

```sh
npm --prefix plugins/inline-code-copy ci
bb plugin install "path:$PWD" --plugin inline-code-copy
```

## Add a plugin

Give each plugin a directory under `plugins/` with its own `package.json` and dependency lockfile. Add the directory to [`.bb/plugins.json`](.bb/plugins.json) so bb can install it by name.
