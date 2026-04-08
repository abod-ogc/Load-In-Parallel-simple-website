# Load In Parallel

## Overview

This repository contains a simple web application that demonstrates how to fetch data from multiple API endpoints in parallel. It uses `Promise.all` with the Fetch API to concurrently request user and post data from the `jsonplaceholder.typicode.com` service. The results are then displayed on a simple dashboard.

## Features

-   **Parallel Data Fetching:** Simultaneously loads data from two separate API endpoints (`/users` and `/posts`) using `async/await` and `Promise.all`.
-   **Dynamic UI Updates:** The dashboard is dynamically populated with cards showing the total number of users, the total number of posts, and the calculated average posts per user.
-   **State Management:** A status indicator provides real-time feedback to the user, showing the current state (e.g., "idle", "Loading...", "✅ Ready", "❌ Error").
-   **Error Handling:** Gracefully handles network errors or failed API requests and displays an informative error message.
-   **Modular JavaScript:** Utilizes ES modules (`import`/`export`) for a clean and organized code structure.

## How It Works

When the "Load Dashboard" button is clicked:
1.  The `fetchData` function is triggered.
2.  It uses `Promise.all` to send two `fetch` requests in parallel to the JSONPlaceholder API.
3.  The UI is updated to a "Loading..." state.
4.  Once both promises resolve, the JSON responses are processed.
5.  The data is used to populate the dashboard with key statistics.
6.  The state indicator is updated to "✅ Ready" on success or "❌ Error" on failure.

## Getting Started

To run this project locally, you can clone the repository and open the `index.html` file in your web browser.

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/abod-ogc/load-in-parallel-simple-website.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd load-in-parallel-simple-website/Load In Parallel
    ```

3.  **Open the application:**
    Open the `index.html` file in a modern web browser. Due to the use of ES modules, it is recommended to serve the file using a local web server (e.g., the Live Server extension for Visual Studio Code) to avoid potential CORS issues.

## File Structure

```
.
└── Load In Parallel/
    ├── app.js           # Main application logic, event handling, and data fetching
    ├── index.html       # The main HTML structure of the web page
    ├── style.css        # All styles for the application
    └── Modules/
        └── UI.js        # A simple UI module for managing error messages
