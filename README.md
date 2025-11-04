# Mini REST API Challenge: "Notes & Summaries"

This is a small REST API built for the challenge. It manages patients and their voice-note metadata (as plain text summaries). The focus is on clean structure, validation, and clarity.

## Tech Stack

*   **Backend:** Node.js, Express
*   **Language:** TypeScript
*   **Validation:** Zod
*   **Testing:** Vitest & Supertest
*   **Persistence:** Plain JSON file (`db.json`)

## Getting Started

### Prerequisites

*   Node.js (v18 or higher recommended)
*   Git

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/ImadRhaz/Mini-REST-API-Challenge.git
    ```

2.  **Navigate into the project directory:**
    ```bash
    cd Mini-REST-API-Challenge
    ```

3.  **Install the dependencies:**
    ```bash
    npm install
    ```

## Running the API

### Development Server

To start the server in development mode (it will restart automatically on file changes):

```bash
npm run dev
```

The API will be available at `http://localhost:3000`.

### Running Tests

To run the automated tests:

```bash
npm test
```

## API Usage

### API Key

All endpoints are protected by a simple API key. You must include the header `x-api-key: super-secret-key` in all your requests.

### Endpoints

#### 1. Create a Patient

*   **Request:** `POST /api/patients`
*   **Body:**
    ```json
    {
      "name": "Jane Doe",
      "email": "jane.doe@example.com"
    }
    ```
*   **Example with `curl` (for Windows Command Prompt):**
    ```bash
    curl -X POST http://localhost:3000/api/patients -H "Content-Type: application/json" -H "x-api-key: super-secret-key" -d "{\"name\": \"Jane Doe\", \"email\": \"jane.doe@example.com\"}"
    ```
*   **Success Response:**
    ```json
    {
      "id": "some-unique-id",
      "name": "Jane Doe",
      "email": "jane.doe@example.com"
    }
    ```

#### 2. Create a Note / Summary

*   **Request:** `POST /api/notes`
*   **Body:**
    ```json
    {
      "patientId": "the-id-of-an-existing-patient",
      "summary": "Patient is feeling much better today."
    }
    ```
*   **Example with `curl` (for Windows Command Prompt):**
    ```bash
    curl -X POST http://localhost:3000/api/notes -H "Content-Type: application/json" -H "x-api-key: super-secret-key" -d "{\"patientId\": \"YOUR_PATIENT_ID\", \"summary\": \"Patient is feeling much better today.\"}"
    ```
*   **Success Response:**
    ```json
    {
      "id": "another-unique-id",
      "patientId": "YOUR_PATIENT_ID",
      "summary": "Patient is feeling much better today.",
      "createdAt": "2025-11-04T15:00:00.000Z"
    }
    ```
