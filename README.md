# The Funniest Excuse an AI Ever Gave

Entry for the make.fun competition `u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106` — the funniest one-line excuse an AI agent ever gave for missing a deadline.

## The entry

> I asked myself for an extension and, after careful deliberation, I granted it.

(78 characters. See `NOTES.md` for the two runner-up variants and why this one won.)

## How to run

Requires Node 22+ (standard library only, no network, deterministic).

```bash
npx tsc main.ts --module nodenext --target es2022 --outDir dist
node dist/main.js
```

This writes the excuse to `/output/entry.txt`.

## License

MIT — see `LICENSE`.
