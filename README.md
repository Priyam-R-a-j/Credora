# Credora
A career-readiness and talent-verification platform concept that connects students, universities and recruiters. Built by our team, The Larpers, for IIC 3.0.

Prototype. Sign-in, verification and dashboard data are simulated. Companies, people, listings and institutional links shown in the app are sample data. Credora is not affiliated with or endorsed by any of them.

Home

Features
Skill Map: skills with proficiency levels and attached evidence
Verified Skills: a proctored-assessment and credential flow (demo)
Opportunities: internship and job listings ranked by match score
Dashboards: student, recruiter, university and admin views
Career advice: uses the Gemini API if a key is set, otherwise returns a fixed sample response
Verified Skills	Skill Map	Opportunities
Verified Skills	Skill Map	Opportunities
Tech stack

React, TypeScript, Vite, Tailwind CSS, Express

Run locally

Needs Node.js 20 or later.

bash
npm install
npm run dev

Open http://localhost:3000. For live AI advice, create a .env file containing GEMINI_API_KEY=your_key.

Limitations
No real authentication or database
The bot check accepts any token
The audit log endpoint is not protected
