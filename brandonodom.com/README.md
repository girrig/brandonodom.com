# brandonodom.com

Personal website built with Next.js.

## Getting Started

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying

Pushing to `main` builds the site on GitHub and sends the result to the server,
which only runs it (see `.github/workflows/deploy.yml`). The server needs Node,
pm2, and the `.env` described below.

The workflow also needs a `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` secret on GitHub,
which keeps the contact form working across deploys. Create it once with
`openssl rand -base64 32`.

## Contact Form / Email Setup

The `/contact` page has a "Send a Message" form that emails submissions to you
via your own Gmail account over SMTP (no third-party service). Reply-To is set
to the visitor's address, so hitting **Reply** in Gmail writes back to them.

The required values are listed in `.env.example`. They are **not** committed to
git (`.env*` is git-ignored, except the example), so they must be recreated on
every server. Without them, the form shows an error and sends nothing.

- **`GMAIL_USER`** (required) — the Gmail address that **sends** the emails (and
  receives them by default).
- **`GMAIL_APP_PASSWORD`** (required) — a 16-char Google App Password, not your
  normal password. See step 1.
- **`CONTACT_RECIPIENT`** (optional) — deliver messages to a different inbox than
  `GMAIL_USER`. Defaults to the sender.

### 1. Create a Gmail App Password (one time)

1. Enable **2-Step Verification** on the Google account: <https://myaccount.google.com/security>
2. Create an **App Password**: <https://myaccount.google.com/apppasswords>
3. Copy the 16-character password (this is used instead of your normal password).

### 2. Configure the environment

The values live in a `.env` file: in the project root locally, and in the deploy
folder on the server. It is git-ignored, so it stays on the machine and never lands
in the repo, and Next.js reads it automatically on start. Create it by copying the example
and filling in your real values:

```bash
cp .env.example .env
nano .env   # set GMAIL_USER and GMAIL_APP_PASSWORD
```

Locally, `yarn dev` picks it up. On the server, restart so the running
process re-reads it:

```bash
pm2 restart brandonodom.com
```

## To-Do

- Move this project and the server to Node 24 before Node 22 reaches end of
  life on April 30, 2027.
