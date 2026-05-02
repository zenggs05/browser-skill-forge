# Quickstart

Run:

```bash
npm test
npm run demo
```

The CLI uses plain JSON. The extension records clicks and input changes, then stores a recording in Chrome local storage. Copy that JSON into a file and export it:

```bash
node bin/skill-forge.js export --recording recording.json --target skill --out SKILL.md
```

Start with internal tools and QA flows. They are usually stable enough to replay and valuable enough to share.
