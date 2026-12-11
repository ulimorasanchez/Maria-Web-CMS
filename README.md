# Maria-Web-CMS

Retro portfolio site with TinaCMS. Text lives in `content/site.json` and `content/portfolio.json`. The editor lives at `/admin`.

## Run locally
1. npm install
2. npm run dev
3. Open http://localhost:3000/admin (no login needed locally)

## Go live
1. Push this folder to a new GitHub repo.
2. At app.tina.io, create a project, connect the repo, and add your Vercel URL as a site URL.
3. Copy the Client ID and a Read Only Token from the TinaCloud project.
4. In Vercel, import the repo and add env vars NEXT_PUBLIC_TINA_CLIENT_ID and TINA_TOKEN. Deploy.
5. Invite Maria under Users in TinaCloud. She logs in at yoursite.com/admin.
