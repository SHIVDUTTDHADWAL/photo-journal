# Photo Journal
live demo https://shivduttdhadwal.github.io/photo-journal/
A beginner-friendly photo journal website built with React. Users can add a memory with a title, location, date, story, and photo. Photos can be added either from a URL or from a local file on the computer.

## Features

- Add a new journal entry with simple form fields
- Upload a local image from your computer
- Paste a photo URL instead of uploading
- Delete an entry when you no longer need it
- Keep journal entries after refresh using `localStorage`

## React Concepts Used

- Components
- Props
- `useState`
- `useEffect`
- Rendering lists with `map()`
- Form handling
- Browser `localStorage`

## Project Structure

```text
src/
  components/
    Header.js
    PhotoCard.js
  App.js
  App.css
  data.js
  index.js
```

## Run Locally

```bash
npm install
npm start
```

Then open `http://localhost:3000`.

## Build For Production

```bash
npm run build
```

## Deploy To GitHub Pages

This project is configured for GitHub Pages.

```bash
npm run deploy
```

## Interview Explanation

This project uses a component-based structure in React. `App.js` is the main parent component. The form stores user input in state, and when the form is submitted a new journal entry is added to the entries list. The app uses `map()` to display each journal card. Entries are saved in `localStorage`, so they remain visible even after refreshing the page.
