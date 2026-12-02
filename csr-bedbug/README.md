# csr-bedbug

Domain assistant for the City Skyline Realty annual HPD bedbug filing.

It lists the 17 CSR buildings by BBL and reminds you that owners file from December 1 through December 31. It does not invent infestation counts. It does not handle passwords.

## Run it

From this folder:

```bash
npx @grok/agent-sdk dev
```

Open http://127.0.0.1:3000/csr-bedbug/playground.

The same server accepts HTTP at http://127.0.0.1:3000/csr-bedbug/v1/session.

Check the project without a model call:

```bash
npx @grok/agent-sdk validate --dir .
npx @grok/agent-sdk info --dir . --json
npx tsc --noEmit -p .
npx @grok/agent-sdk tool call list_buildings --dir . --input '{}' --json
```

A model turn needs a Cursor credential on your machine:

```bash
npx @grok/agent-sdk run --dir . --message "Which buildings are in the December bedbug filing window?"
```
