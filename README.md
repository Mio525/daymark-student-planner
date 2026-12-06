# Daymark

Daymark is a student planner for keeping coursework, classes, and grades in one calm, easy-to-scan workspace. It is built as a responsive React app and runs entirely in the browser.

## Features

- Overview of upcoming work, weekly progress, and course averages
- Assignment list with course, type, due date, and completion state
- Add assignments and save them in browser storage
- Course overview with current grades and upcoming work
- Month calendar with simple previous and next month navigation
- Responsive layout with a mobile navigation drawer
- Sample school data so the dashboard is useful on first launch

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Vite prints a local URL after the development server starts. To create a production build, run:

```bash
npm run build
```

## Notes

The included classes, assignments, and grades are sample data. New assignments are saved in the current browser using `localStorage`; no account or server is required. Clearing browser storage resets the saved assignments to the sample set.

## License

MIT
