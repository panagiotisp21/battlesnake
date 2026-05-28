# Battlesnake — Group Project

A competitive [Battlesnake](https://play.battlesnake.com/) built with **JavaScript / Node.js** and **Express**, hosted live via **ngrok**.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher

- npm (comes with Node.js)

- [ngrok](https://ngrok.com/) account + CLI installed

### Installation

```bash

git clone https://github.com/panagiotisp21/battlesnake.git

cd battlesnake

npm install

```

---

##  Running & Hosting with ngrok

We use **ngrok** to expose our local server to the internet so the Battlesnake game engine can reach it.

### Step 1 — Start the snake server

```bash

npm start

```

### Step 2 — Open a public tunnel with ngrok

In a **separate terminal**:

```bash

ngrok http 8080

```

ngrok will display a public URL like:

```

Forwarding   https://abc123.ngrok-free.app -> http://localhost:8080

```

### Step 3 — Register on Battlesnake

1. Go to [play.battlesnake.com](https://play.battlesnake.com/)

2. Create or edit your snake

3. Set the URL to your ngrok forwarding address

4. Click **Save** — your snake is now live!

> **Important:** The ngrok URL changes every time you restart ngrok (on the free plan). You'll need to update the URL on Battlesnake each session.

---

## Testing

```bash

npm test

npm run test:coverage

```

- **`floodfill.test.js`** — Unit tests for the flood fill algorithm

- **`integration.test.js`** — End-to-end tests for the API endpoints

---

## Technologies Used

We built this using [Node.js](https://nodejs.dev/) and [Express](https://expressjs.com/) to handle the Battlesnake API, and used [ngrok](https://ngrok.com/) to expose our local server so the game engine could reach it during development. We also included a [Dockerfile](https://docs.docker.com/engine/reference/builder/) for anyone who wants to run it in a container.

To keep the codebase clean and maintainable, we used the following tools throughout development:

- [Jest](https://jestjs.io/) — for writing and running unit & integration tests

- [ESLint](https://eslint.org/) — to catch errors and enforce consistent code style (with the sonarjs, unicorn, eslint-comments, and jest plugins)

- [Prettier](https://prettier.io/) — to handle code formatting automatically

- [JSDoc](https://jsdoc.app/) — to document our functions and keep things readable

- [EditorConfig](https://editorconfig.org/) — so everyone on the team had consistent editor settings

---

## Team

| Name | GitHub |

|Alexios Kalmpouros|samaelshs|

|Albert Jefferson Abuy|ichiiexe|

|Artem Kazban|artemkazban5-art|

|Panagiotis Peppas|panagiotisp21|

|Ydnar Nick Rico|iBeWuff|