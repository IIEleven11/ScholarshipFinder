# ScholarMatch AI

ScholarMatch AI is a web application for discovering scholarships that match a student's academic profile and background. It combines a detailed student profile with Gemini AI, Google Search grounding, personalized application guidance, and a local scholarship tracker.

## Features

- **Profile-based scholarship search** using academic level, major, GPA, location, citizenship, demographics, activities, financial need, institution type, and custom interests
- **Live, grounded search** for current scholarship opportunities through Gemini with Google Search
- **Match explanations** that describe eligibility, competitiveness, requirements, award details, and application tips
- **Search filters and sorting** for category, score, requirements, keyword, and award amount
- **Scholarship tracker** for saving opportunities and managing application status
- **CSV export** for tracked scholarships
- **AI essay coach** with tailored strategy for a selected scholarship
- **Niche and quick searches** for no-essay awards, state-specific opportunities, STEM, community college, and other categories
- **Sample profiles** for exploring the app with preset student personas
- **Browser persistence** for the profile, search results, and tracked scholarships
- **Curated fallback results** when live AI search is unavailable or the API quota is exceeded

## Tech Stack

- React 19
- TypeScript
- Vite 8
- Express
- Tailwind CSS 4
- Gemini API with Google Search grounding
- Motion and Lucide React

## Prerequisites

- Node.js 20 or newer
- npm, pnpm, Bun, or another compatible package manager
- A Gemini API key

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```dotenv
   GEMINI_API_KEY=your_gemini_api_key
   PORT=3000
   ```

   `PORT` is optional and defaults to `3000`.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

The development server runs the Express API and Vite middleware on the same origin.

## Production

Build the client and serve it with Express:

```bash
npm run build
NODE_ENV=production npm start
```

On Windows PowerShell, set the environment variable before starting:

```powershell
$env:NODE_ENV="production"
npm start
```

The Express server serves the generated `dist` directory and listens on `0.0.0.0:$PORT`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Express and Vite development server |
| `npm run build` | Create a production build in `dist` |
| `npm start` | Start the Express server |
| `npm run preview` | Preview the Vite production build |
| `npm run lint` | Run the TypeScript type checker |
| `npm run clean` | Remove generated `dist` and `server.js` directories |

## How to Use

1. Complete or load a student profile.
2. Select **Find Scholarships** to search with AI and live web grounding.
3. Review match scores, eligibility summaries, deadlines, award amounts, requirements, and official links.
4. Filter and sort results to narrow the list.
5. Save scholarships to **My Tracker**.
6. Update application status and notes in the tracker.
7. Open **Essay Strategy** for scholarship-specific application guidance.
8. Use **Niche Finder** for quick searches tailored to a specific category or location.

## API Endpoints

All API routes are handled by `server.ts`.

### `POST /api/scholarships/search`

Searches for scholarships using the submitted user profile.

```json
{
  "profile": {
    "fullName": "Student Name",
    "academicLevel": "Undergraduate",
    "intendedMajor": "Computer Science",
    "gpa": "3.8",
    "stateOrRegion": "California",
    "country": "USA",
    "citizenshipStatus": "US Citizen",
    "demographics": [],
    "interestsAndActivities": ["Research", "Coding"],
    "financialNeed": "Moderate",
    "institutionType": ["Any"],
    "specialCircumstances": "",
    "focusKeywords": "STEM scholarships"
  }
}
```

### `POST /api/scholarships/essay-coach`

Generates application and essay strategy for a scholarship and profile.

### `POST /api/scholarships/quick-filter-search`

Runs a focused search for a niche category or location.

## Data Storage

ScholarMatch stores the following data in browser `localStorage`:

- Student profile
- Saved scholarships and tracker status
- Personal notes
- Most recent search results

Profile and tracker data are not sent to a database by this application. Scholarship searches are sent to the configured Gemini API through the Express server.

## Project Structure

```text
src/
  App.tsx                 Main application state and search flow
  components/             Finder, tracker, profile, modal, and niche UI
  data/personas.ts        Example student profiles
  types.ts                Shared TypeScript interfaces
server.ts                 Express API and Gemini integration
vite.config.ts            Vite configuration
index.html                Application entry document
metadata.json             Application metadata
```

## Future Upgrades

- Persistent user accounts and cloud-backed profiles and trackers
- Deadline reminders, application calendars, and follow-up notifications
- Direct integrations with verified scholarship providers and college financial aid systems
- Automated scholarship deadline and availability verification
- Document uploads for transcripts, resumes, and recommendation tracking
- Improved essay coaching with saved drafts and revision history
- More advanced match ranking based on applicant competition and award history
- Collaborative planning for students, counselors, families, and mentors
- Expanded localization, accessibility, and mobile-first improvements
- Automated tests and CI/CD for API, search, tracker, and interface workflows
- Optional caching and provider fallbacks for more reliable live searches

## Environment Variables

| Variable | Required | Default | Purpose |
| --- | --- | :---: | --- |
| `GEMINI_API_KEY` | Yes | - | Authenticates Gemini API requests |
| `PORT` | No | `3000` | HTTP server port |
| `NODE_ENV` | No | - | Set to `production` to serve the built `dist` directory |
| `DISABLE_HMR` | No | `false` | Disable Vite HMR and file watching in development environments |

## License

This project is licensed under the [MIT License](LICENSE).
