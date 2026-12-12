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
- **Offline fallback:** if the API can't be reached, the app uses a saved copy of the data

## How it fits together

This is the third part of a three-part system:

1. **Admin app** (ASP.NET Core MVC with Auth0): administrators manage movie data and critics publish reviews.
2. **API** (ASP.NET Core): serves movies and published reviews as JSON.
3. **This React app:** the public site that consumes the API.

## Running it locally

### Requirements
- Node.js
- (Optional) the Movies API running locally, to see live data

### Steps

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

### Using the live API (optional)

1. Start the Movies API. By default the app expects it at
   `https://localhost:7091/api/MoviesAdminApi`.
2. Trust the .NET dev certificate once: `dotnet dev-certs https --trust`
3. Make sure the API's CORS policy allows `http://localhost:5173`.
4. To use different addresses, create a `.env` file in the project root:

```
VITE_API_URL=https://localhost:7091/api/MoviesAdminApi
VITE_IMAGE_BASE_URL=https://nscc-0303706-moviesadmin-b9abhuerbwgpeeck.westus3-01.azurewebsites.net
```

Restart `npm run dev` after changing `.env`.

### No API? No problem

If the API isn't running, the app automatically falls back to a saved copy of
the data in `public/snapshot`, so the whole site can still be viewed. The
snapshot is a copy of the API's responses, so it doesn't update on its own.

Movie poster images are loaded from the deployed admin site.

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
