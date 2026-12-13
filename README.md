# HariLib: front-end prototype

React + Tailwind CSS prototype for the pitch. It runs on sample data (`src/data/mock.js`) and an in-memory store (`src/lib/store.jsx`), so no backend is needed yet.

## Run it
```
cd front-end
npm install
npm run dev
```
Log in with any email ending in `@plm.edu.ph`. For a single-file demo build: `npm run build -- --mode preview`.

## Screens (from the Figma)
Log in, Sign up, Email verification, ID verification, Home, Browse by program, File preview (ratings, reviews, report), Study Buddy, Smart Search, Upload, Flashcards and deck study, Profile, Settings.

## Connecting the backend later
`src/lib/api.js` lists the call each action will make. Planned stack: Node + Express API, Supabase Postgres, Supabase Storage for files, Supabase Auth for sign up and verification.

## What is not real yet
Email codes, ID verification, the duplicate/exam-leak scan, the file viewer, Study Buddy answers, flashcard generation and downloads are placeholders. Study Buddy and flashcards need a real AI service behind the Express API.
