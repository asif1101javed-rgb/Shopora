# Shopora — React + FakeStore API

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Build
Run `npm run build`, then `npm run preview`.

## Demo authentication notes
- Products come from FakeStore API.
- FakeStore's `/auth/login` endpoint expects a **username and password**, not an email. This starter maps the text before `@` to the username, so use the API's published sample credentials and matching username/email prefix if testing login.
- Signup creates only a local demo profile in localStorage. It does not create a server-side account.
- Forgot-password is an explanatory demo state; no email is sent.
- For production, replace demo auth with a trusted backend/auth provider, server-side validation, secure sessions, and password reset email flow.
- Cart and wishlist are persisted in localStorage. Checkout/payment is intentionally not implemented.

## Project structure
- `src/api/` API requests
- `src/context/` auth and store state
- `src/components/` shared navigation, footer, product card, loading
- `src/pages/` route-level screens
