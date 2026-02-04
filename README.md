# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Mobile app (Expo) quick start

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

Once the backend (below) is running, point your mobile client to it by storing the API base URL (for example `http://localhost:4000`) in an app-level config file or environment module, then use that URL for fetch requests. The React Native app should **not** connect directly to PostgreSQL; always call the backend API.

## Backend API (Express + PostgreSQL)

The backend lives in the `backend/` folder and expects a PostgreSQL database named `ai_coach` reachable on `localhost`.

1. **Install backend dependencies**

   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   Update `.env` with your local credentials. Example `DATABASE_URL` for a local postgres install:

   ```
   DATABASE_URL=postgres://postgres:YOUR_PASSWORD@localhost:5432/ai_coach
   ```

   If you use SSL or a non-default port, adjust `PGSSL` / `PORT` as needed.

3. **Run the dev server**

   ```bash
   npm run dev
   ```

   The server boots on `http://localhost:4000` by default and exposes:

   - `GET /health` – verifies the API is up
   - `GET /sample/time` – runs `SELECT NOW()` against PostgreSQL to confirm connectivity

With both Expo and the backend running, the mobile app can call `http://localhost:4000/...` (or your LAN/IP) for data.

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
