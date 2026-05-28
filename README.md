# greeting-frontend

Example repo for the **Ship feature across repos** use case (Scenario A:
backend API + frontend).

## What it is
A tiny React app with a header. The header shows no greeting today.

## The test
Polygraph ships the random-greeting feature together with `greeting-backend`:
- Call `GET /api/greeting` and render the returned phrase in the header.

The fetch + render does not exist yet, that is what the workflow should add.
