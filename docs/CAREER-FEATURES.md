# Career tools: setup, demonstration and viva

Run `npm install`, then `npm run dev` to start both the API and site. Open Student tools. The API prints a temporary admin key on startup when RECRUITER_ADMIN_KEY is unset. Sign in with a recruiter or coordinator account, open Manage openings, and verify the key; it is held only in component memory. Set RECRUITER_ADMIN_KEY in the server environment for a stable key. Never put this key in a VITE_ variable or commit it.

## Demonstration (five minutes)
1. Select a campus and open Student tools. Build a resume, save it, reload, and download it. Open the downloaded HTML and use Print / Save as PDF.
2. In the separate Manage openings page, publish an opening with branches, minimum CGPA, deadline, assessment and interview dates. Show the success message and dates in the calendar. Edit a date and show the calendar updating immediately.
3. Add a personal application and interview date. Filter the calendar to interviews. Switch campus and show the records remain separate.
4. Close an opening: its dates disappear from the active calendar. Demonstrate an invalid CGPA and an invalid admin key. Stop the API and refresh to demonstrate the retry state.
5. Resize to mobile, toggle theme, and run `npm test` and `npm run build`.

## Problem and workflow
Students need a resume and a single view of hiring dates. Recruiters need to maintain current openings and eligibility requirements. These tools work for the selected campus, without copying historical placement figures into live openings.

StudentTools composes three lazy-loaded components. OpeningsProvider owns API data; RecruiterDashboard changes it and PlacementCalendar derives events from it. ApplicationTracker is the source for personal application dates. ResumeBuilder stores one resume per account in browser storage. Opening records are shared campus data persisted by the Node API in server/data/openings.json.

## Rubric evidence
- UI and ES6: semantic sections, labelled controlled inputs, CSS Grid, responsive breakpoints, theme tokens, modules, spread, map/filter, promises and async/await.
- React architecture: existing nested/dynamic routes and PortalContext, new OpeningsContext, functional components, props, useState, useEffect, useRef, useMemo and useCallback. Hooks serve actual state, lifecycle, memoization and DOM needs.
- REST: GET /api/openings?campus=ID, POST /api/openings, PUT /api/openings/:id, DELETE /api/openings/:id. Loading, empty, success and error/retry states. Server validation and authorization run independently of browser validation.
- Quality: Vitest/Testing Library tests cover validation, date derivation, account isolation and request failure/retry. Existing test suite remains in place. Lazy-loaded career components split their code from initial loading.
- Viva: explain why opening dates are derived rather than copied; why a browser role cannot authorize server writes; why localStorage differs from server persistence; why closed openings are excluded; how request IDs prevent stale responses; and why shared validators still run on the server.

Assign each team member an actual module, have them explain and test it, and record their own commits. Do not claim generated work as independent contribution. Rubric marks depend on demonstrated understanding; implementation alone cannot guarantee excellent marks.

## Deployment and limits
This is a local project API, not a production identity system. It binds to localhost, uses one shared administrator key, and a JSON file suitable for one process. Production needs individual recruiter accounts with campus permissions, a database, HTTPS, secrets management, audit history and backups. Configure a reverse proxy for /api/openings to the Node server and SPA fallback to index.html. Static hosting alone cannot persist these writes. Existing placement JSON endpoints remain static.

Resumes and applications stay in this browser; they do not synchronize across devices. The HTML download has a print stylesheet for PDF export, not a server PDF generator. No deployment or GitHub contribution history is created by this feature change. Published openings start empty so invented hiring drives are not mistaken for real announcements.
