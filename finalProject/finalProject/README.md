# Final Project

An [Expo](https://expo.dev) app built with Expo Router and Firebase.

**Web4 link:** [TODO: add link here](https://example.com)

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

## Project Requirements

### 1. Authentication

- Users must be able to register, log in, and log out.
- Main application content must be protected and accessible only after authentication.

### 2. Camera and GPS

- Users must be able to capture a photo using their device's camera.
- Retrieve the device's current GPS coordinates.
- Associate a photo and location with each discovery.
- Handle camera and location permissions appropriately.

### 3. Firebase Firestore

- Save each discovery with a title, description, GPS coordinates, and photo reference.
- Users must only be able to access their own discoveries.
- Implement create, read, update, and delete functionality.
- Photos may be stored locally on the device; Firebase Storage is not required.

### 4. Screens

Create at least three screens using Expo Router:

- **Authentication** — Login and registration.
- **Discoveries** — Display the user's saved discoveries in a visually appealing layout.
- **Discovery Details** — Capture or view a photo, display location information, and add or edit discovery details.

### 5. Styling and User Experience

- Create a unique visual design appropriate for your theme.
- Use consistent colors, typography, and spacing.
- Provide loading indicators and error messages.
- Handle denied permissions gracefully.

### 6. Code and Submission

- Upload your complete project to GitHub.
- Include a short README explaining your application and its features.
- Your application will be graded in class. Have it running on your phone and be prepared to demonstrate its functionality.
