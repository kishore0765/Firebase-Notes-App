# Firebase Real-time Notes App 📝

A simple, clean, and real-time note-taking application built with React and Firebase. This application allows users to instantly create, view, and delete notes, with all changes reflected immediately across all clients thanks to Firebase's real-time capabilities.

## ✨ Features

- **Create Notes:** Easily add new notes to your collection.
- **Real-time Updates:** Notes appear and disappear in real-time across all open sessions.
- **Delete Notes:** Remove notes with a single click.
- **Responsive Design:** A clean and functional UI that works on all screen sizes.
- **User Feedback:** Toast notifications for successful operations.
- **Character Limit:** Input validation with a character counter.

## 🛠️ Tech Stack

- **Frontend:** [React](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/)
- **Backend & Database:** [Firebase](https://firebase.google.com/) (Firestore)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Notifications:** [React Hot Toast](https://react-hot-toast.com/)

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js (v18 or newer)
- npm, yarn, or pnpm

### Firebase Setup

1.  Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2.  In your project dashboard, create a new **Web App**.
3.  You will be given a Firebase configuration object. Copy these keys.
4.  In the root of this project, create a new file named `.env.local`.
5.  Paste your Firebase config keys into `.env.local`. It should look like this (Vite requires the `VITE_` prefix for environment variables):

    ```env
    VITE_API_KEY="your-api-key"
    VITE_AUTH_DOMAIN="your-auth-domain"
    VITE_PROJECT_ID="your-project-id"
    VITE_STORAGE_BUCKET="your-storage-bucket"
    VITE_MESSAGING_SENDER_ID="your-messaging-sender-id"
    VITE_APP_ID="your-app-id"
    ```

6.  From the Firebase console, navigate to the **Firestore Database** section.
7.  Create a new database. For quick setup, you can start in **Test Mode**.
    > **Note:** For a production application, you must configure proper security rules to protect your data.
8.  You will need to manually create a collection named `notes` for the app to function correctly.

### Local Installation

1.  Clone the repository to your local machine:
    ```bash
    git clone <https://github.com/kishore0765/Firebase-Notes-App.git>
    ```

2.  Navigate into the project directory:
    ```bash
    cd <firebase-notes-app>
    ```

3.  Install the dependencies:
    ```bash
    npm install
    ```

4.  Run the development server:
    ```bash
    npm run dev
    ```

5.  Open your browser and visit `http://localhost:5173` (or the address shown in your terminal).

## 📂 Folder Structure

Here is an overview of the key files and directories in the project:

```
src
├── components
│   ├── ui
│   │   ├── button.tsx      # Reusable Button component
│   │   ├── input.tsx       # Reusable Input component
│   │   |── NoteForm.tsx    # Form for creating a new note
|   │   └── NoteList.tsx    # Component to display the list of notes       
├── lib
│   ├── firebase.ts         # Firebase initialization and config
│   └── utils.ts            # Utility functions (e.g., cn for classnames)
└── App.tsx                 # Main application component
```

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.
