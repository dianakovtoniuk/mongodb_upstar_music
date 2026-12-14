# UpStarMusic

Desktop app for managing a database of music artists, built with Electron, React, Redux, TypeScript and MongoDB.

## Features

- Browse artists with pagination
- Search by name and filter by age and years active
- Sort results by name, age or years active
- Create, edit and delete artists
- Mark artists as retired or active in bulk
- Seed script that fills the database with generated artists

## Tech stack

- TypeScript
- Electron
- React, Redux, React Router, redux-form
- MongoDB (native driver) and Mongoose
- Webpack 1 with ts-loader

## Requirements

- Node.js
- A local MongoDB instance on `mongodb://localhost:27017`

## Getting started

```
git clone <repository-url>
cd upstar-music
npm install
npm start
```

On first launch the app seeds the `upstar_music` database with generated artists
if it contains fewer than 200.

Name search uses a MongoDB text index. Create it once in the Mongo shell:

```
use upstar_music
db.artists.createIndex({ name: "text" })
```

## Scripts

| Command             | Description                                       |
| ------------------- | ------------------------------------------------- |
| `npm start`         | Starts Electron and the webpack dev server        |
| `npm run typecheck` | Runs the TypeScript compiler without emitting     |
| `npm run validator` | Adds a validation rule to the artists collection  |

## Project structure

```
database/   Mongoose models, queries and shared types
src/        React components, Redux actions and reducers, seeds
tasks/      Maintenance scripts
```
