# Age Calculator Web App

A simple web application built with React and TypeScript to calculate a user's age based on their year of birth.

## Features

*   Input field for year of birth.
*   Validates input for format, future dates, and historical range (1900 onwards).
*   Calculates age based on the current year.
*   Displays calculated age or user-friendly error messages.
*   Responsive design for various screen sizes.

## Technologies Used

*   React
*   TypeScript
*   Vite
*   Jest & React Testing Library for testing

## Getting Started

### Prerequisites

Make sure you have Node.js and npm (or yarn) installed.

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/KhoaPham-dev/age-calculator-web-app.git
    cd age-calculator-web-app
    ```

2.  Install dependencies:

    ```bash
    npm install
    # or yarn install
    ```

### Running the Application

```bash
npm run dev
# or yarn dev
```

This will start the development server, and you can view the application in your browser at `http://localhost:5173` (or another port if 5173 is in use).

### Running Tests

```bash
npm test
# or yarn test
```

## Project Structure

```
age-calculator-web-app/
├── public/
├── src/
│   ├── components/    # Reusable UI components
│   ├── hooks/         # Custom React hooks for logic encapsulation
│   ├── utils/         # Utility functions (e.g., validation)
│   ├── types/         # TypeScript type definitions
│   ├── App.tsx        # Main application component
│   ├── main.tsx       # Entry point for the React app
│   └── index.css      # Global styles
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```
