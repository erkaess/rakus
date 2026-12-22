# Rakus — Local-first HPP Calculator

A static, responsive frontend based on the supplied Stitch design. No backend, database, account, external CDN, or package dependencies. Browser localStorage is the primary data store.

## Run
Extract the ZIP. In the project directory, run:
```
python -m http.server 8000
```
Open http://localhost:8000. On Windows, use `py -m http.server 8000` if Python is installed as `py`. Alternatively use VS Code Live Server. Opening index.html directly is not recommended because ES modules need HTTP.

## Features
- Product summary, create/edit/delete, search and margin filter.
- Cost calculator with material catalog and manual ingredients, batch yield, overhead, labor, selling price.
- Material and supplier CRUD; purchase price divided by pack quantity. Use matching units (e.g. pack 1000 g, usage 18 g).
- Profit simulation with discount, platform fee, volume, scenario comparison.
- JSON import/export backup in the sidebar. First launch includes example data; replace or delete it.
- Product recipes preserve a cost snapshot. Edit the product and choose Update harga to refresh a catalog item's price and package size in the same unit.
- localStorage is scoped to the browser profile and origin. Clearing browser data or using a different origin/device will not preserve records. If storage fails, session memory remains available and a warning appears. Export before closing. Import explicitly replaces current data.
- HPP includes the entered material, overhead and labor costs; profit is an estimate, not full accounting profit. Margin is shown as 0% if revenue is zero.

## Tests
Node.js with support for ES modules and the built-in test runner:
```
npm test
```
No npm install required.

## Structure
- index.html — application shell
- assets/style.css — responsive layout
- src/app.js — views and form interactions
- src/calculations.js — cost and simulation logic
- src/storage.js — validation, storage and sample data
- tests/app.test.js — automated tests
- DESIGN.md — supplied design reference
