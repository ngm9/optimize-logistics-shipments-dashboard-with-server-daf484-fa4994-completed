# Task Overview



Utkrusht's logistics customers track shipments through a dashboard: a React application backed by a Node.js (Express) API and MongoDB, holding shipments, customers, carriers, locations, routes and events. The service is fully functional and the data it shows is correct.

It has been running for some time, and the teams that depend on it have reported behaviour that does not fit; their reports are listed under Objectives. This environment receives continuous live traffic for as long as your session runs, whether or not you are using it. Look into each report and make the outcome right, without changing what the business logic means.

## Environment

- **Stack:** three docker-compose services — `mongo` (27017), `backend` (5000), `frontend` (3000).
- **Database:** `utkrusht_logistics`, user `utkrusht_user`, password `utkrusht_pass`. The backend reaches it at `mongodb://mongo:27017/utkrusht_logistics` inside the Docker network.
- **Surfaces:** the dashboard and the API are each reachable from the preview links in your task environment; from a terminal inside the sandbox they are `http://localhost:3000` and `http://localhost:5000/api/v1`.
- The database is pre-populated with realistic logistics data: shipments, customers, carriers, locations, routes, shipment events and users.

## Objectives




- Operations reported that opening the shipments list takes long enough that they assume it has stalled. It has been getting worse.
- A network review found the browser receiving far more than the page was showing.
- An engineer tracing a slow page could not tell which part of the round trip the time belonged to.
- Testers found the whole page flickers when moving between pages. They also could not tell whether it was loading or had failed.
- A QA pass found malformed requests answered with something other than a clear status.
- Responses keep the shape and field names the React application relies on, and the work sits inside the existing architecture.

## Helpful Tips




- Get the stack running and browse the dashboard the way an operations user would before you touch anything.
- Reproduce what each team saw before deciding what to change.
- Think about what correct means for a dashboard people work in all day, not just whether the page loads without errors.
- Whatever you change should still be checkable by hand afterwards.

## How to Verify



- Opening the shipments list and moving through it should feel immediate, however large the collection grows.
- The browser should receive no more than the view it is showing.
- A slow page should be explainable from the service's own output, without guessing.
- Moving between pages should redraw only what changed, and the page should make its state plain while it waits.
- A malformed request should come back with a clear status rather than an error page.
- Every response should keep the shape and field names the React application relies on.

