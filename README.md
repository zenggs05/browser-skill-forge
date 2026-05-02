# Browser Skill Forge

> Turn browser recordings into reusable Playwright scripts and agent skills.

Browser Skill Forge is a Chrome extension plus zero-dependency CLI for turning a human browser workflow into something an agent can reuse. Record once, export to Playwright, Browser Use style plans, or a `SKILL.md` playbook.

```bash
npx browser-skill-forge export --recording recording.json --target skill
```

## Why Star This

- A 30 second demo is enough: record a workflow, export a skill, replay it.
- Bridges human ops knowledge and agent automation.
- Avoids vendor lock-in with plain JSON recordings.
- Ships with a Chrome extension, CLI exporters, tests, examples, and launch assets.

## Quickstart

```bash
git clone https://github.com/zenggs05/browser-skill-forge
cd browser-skill-forge
npm test
npm run demo
npm run demo:playwright
```

Export a Playwright script:

```bash
node bin/skill-forge.js export \
  --recording examples/login-recording.json \
  --target playwright \
  --out login.spec.js
```

Export an agent skill:

```bash
node bin/skill-forge.js export \
  --recording examples/login-recording.json \
  --target skill \
  --out SKILL.md
```

## Chrome Extension

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Load the `extension/` folder.
4. Start recording, complete a workflow, then copy the JSON.
5. Feed the JSON to `skill-forge export`.

## Recording Format

```json
{
  "name": "Login and open billing dashboard",
  "startUrl": "https://app.example.com/login",
  "steps": [
    {
      "type": "fill",
      "role": "textbox",
      "name": "Email",
      "selector": "input[name=email]",
      "value": "{{EMAIL}}"
    },
    {
      "type": "click",
      "role": "button",
      "name": "Sign in"
    }
  ]
}
```

## Exports

| Target | Output |
| --- | --- |
| `playwright` | Runnable Playwright test skeleton |
| `skill` | Agent-friendly `SKILL.md` workflow |
| `browser-use` | JSON plan for browser agents |

## Roadmap

- Visual step editor.
- Selector health scoring.
- Replay screenshots on failure.
- Browser Use and MCP server templates.

## License

MIT
