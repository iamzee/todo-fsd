# Todo App

A small full-stack app for learning GitHub Actions. You do not need to know React or Express to use it.

## What is in here

| Folder | What it is | Commands you will use |
| --- | --- | --- |
| `backend/` | An Express API that stores todos | `npm ci`, `npm test`, `npm start` |
| `frontend/` | A React page that shows the todos | `npm ci`, `npm test`, `npm run build` |
| `scripts/deploy.sh` | A pretend deployment that needs a token | `bash scripts/deploy.sh` |
| `examples/` | One example workflow per topic. These do not run from here. | Copy one into `.github/workflows/` to run it |
| `.github/workflows/` | The workflows GitHub actually runs | |

## The three commands

- `npm ci` installs the packages the app needs.
- `npm test` runs the tests. It fails if the code is wrong.
- `npm run build` turns the React code into plain files in `frontend/dist`.

## Run it on your own computer (optional)

You need Node.js 22.12 or newer.

```bash
cd backend && npm ci && npm start
```

In a second terminal:

```bash
cd frontend && npm ci && npm run dev
```

Then open the address that the second terminal prints.
