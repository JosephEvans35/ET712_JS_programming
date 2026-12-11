# Integration hand-off

- **Backend:** None by approved plan. No run/build command, port, or health endpoint.
- **Frontend:** `project2/`; `npm.cmd --prefix project2 start`, `npm.cmd --prefix project2 run build`, `npm.cmd --prefix project2 test -- --runInBand`.
- **API seam:** None. Static sample catalog is in `project2/src/data/products.js`; no live API wiring is in scope.
- **Mock cleanup:** No mock API client, mock datasets, duplicated shared types, or preview-state switcher exists.
- **API routes:** None. Client-side routes: `GET /` (Home), `GET /about` (About), wildcard (Not Found).
- **Database:** None; no migration tool, directory, or connection variables. Do not create a database or seed data.
- **Shared types:** None.
- **Services:** Essential — React SPA. Enhancement — none.
