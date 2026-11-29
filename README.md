# Portfolio (Next.js)
1. `npm install`
2. `npm run dev` → http://localhost:3000
3. Edit `data.js` to change all content (projects, skills, links).
Deploy: push to GitHub and import the repo on vercel.com.

## Adding a dashboard or analysis
1. Add an object to `projects` in `data.js` (also add a short card to `analysis` if you like) (copy an existing one, give it a unique `slug`).
2. Screenshot: save to `public/projects/` and set `image: "/projects/name.png"`.
3. Live dashboard: publish it (Looker Studio "Embed report", Power BI "Publish to web", Tableau Public) and paste the URL into `embed`.
4. Resume: put your PDF at `public/resume.pdf`.
Only publish data you are allowed to share; anonymize or use sample data for internship work.
