# Personal Learning Tracker

A web app to plan and track my Python learning, practise daily and push my code to GitHub.

## Dashboard
![Learning tracker dashboard](screenshots/dashboard.png)

Shows today's task, day streak, coding tasks solved, activity calendar and topic progress.

## Features
- Login and per-user progress
- Python 28 Days: basic, medium, interview and theory tasks
- Run Python in the browser
- Push Day 1 solutions to GitHub
- Dashboard, project tracker and LinkedIn drafts

## Tech Stack
HTML, CSS, JavaScript, Supabase (Auth, Database, Edge Functions), Pyodide

## Run Locally
    python -m http.server 5500 --bind 127.0.0.1

Open http://localhost:5500

## Note
Built with help from AI coding tools. The app needs a Supabase project; GitHub push also needs an Edge Function and a token stored in Supabase secrets.
