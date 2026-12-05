# Emelia's Organic Products
1. `npm install` then `npm run dev`
2. Firebase console: enable Email/Password + Google sign-in, create Firestore, paste `firestore.rules`, add your domain to Auth > Authorized domains.
3. Worker: `cd worker && npx wrangler deploy && npx wrangler secret put GEMINI_API_KEY`. Put the worker URL in `.env` as VITE_ASSISTANT_URL (copy .env.example).
4. Cloudinary: preset `emeliasorganics` must be Unsigned.
5. `npm run build && firebase deploy`
Owners (hard-coded): xtaticbizadmin@gmail.com, emeliafraser2020@gmail.com. Owners add admins in Admin > Team.
