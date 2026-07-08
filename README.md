# To Do Manager

A clean, responsive, and intuitive To Do List application built with **React**, **Vite**, and **Tailwind CSS**. It helps users organize, track, and complete their tasks efficiently.

---

## 🚀 Features

- **Add Tasks**: Easily insert new items into your active checklist.
- **Edit & Delete**: Modify existing tasks or delete them if they are no longer needed.
- **Finish Tasks**: Mark tasks as complete by checking them off, which moves them to the **Finished todos** column.
- **LocalStorage Persistence**: Your tasks and progress are automatically saved to your browser's local storage and persist across page reloads.
- **Responsive Layout**: Designed to look great and function seamlessly on mobile, tablet, and desktop screens.

---

## 🛠️ Tech Stack

- **Core**: React 19 + JavaScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS v4
- **Helper Packages**: `uuid` (for unique task key generation)

---

## 💻 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd "To Do List"
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Development Server

Run the development server locally:
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser to view the application.

### Build

To build the application for production:
```bash
npm run build
```
The output files will be generated in the `dist` directory.
