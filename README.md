# Lengthy Lemons: Movie Reviews (Public Site)

The public-facing frontend for the Movie Reviews system. Visitors can browse
movies, see each movie's average critic score, and read published critic
reviews.

Built with React, TypeScript, Vite and Tailwind CSS.

## Features

- **Home page:** every movie with its poster, title and average critic score (out of 5, with stars)
- **Search, filter and sort:** search by title, filter by genre, sort by title, rating or release year
- **Movie details:** genre, audience rating, runtime, release year, directors, description, synopsis and fun fact
- **Critic reviews:** published reviews with the critic's name, rating and date, newest first
- **Responsive layout** for phones and desktops
- **Loading and error states**, with a retry button on the home page

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

No other setup is needed. The app is built to read from the Movies API from my
earlier sprint, which is a separate project. If that API isn't running, the app
automatically uses a saved copy of its data in `public/snapshot`, so the whole
site can still be viewed and used.

Movie poster images are loaded from my deployed admin site.

### Connecting to the live API (optional)

If the Movies API is running, the app uses it automatically. By default it
looks for `https://localhost:7091/api/MoviesAdminApi`. To use a different
address, create a `.env` file in the project root:

```
VITE_API_URL=https://localhost:7091/api/MoviesAdminApi
VITE_IMAGE_BASE_URL=https://nscc-0303706-moviesadmin-b9abhuerbwgpeeck.westus3-01.azurewebsites.net
```

Restart `npm run dev` after changing `.env`. The API must allow requests from
`http://localhost:5173` (CORS).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run the linter |

## Project structure

```
src/
  components/
    Home.tsx        Movie grid with search, genre filter and sorting
    MovieCard.tsx   Poster, title and average score
    Details.tsx     Movie details and critic reviews
    Stars.tsx       Star rating display
  config.ts         API address, image address and data-fetching helper
  types.tsx         TypeScript types matching the API's responses
public/
  snapshot/         Saved API data used when the API is unavailable
```

## Screenshots
<img width="1091" height="653" alt="image" src="https://github.com/user-attachments/assets/cdaedd34-f98c-4d3f-a626-fcf724fb2e2a" />
<img width="1093" height="518" alt="image" src="https://github.com/user-attachments/assets/f030d337-b7f7-4092-ba99-3792a90b0f08" />


