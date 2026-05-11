# CRUD Exercise API

A RESTful API built with Node.js, Express, and MongoDB for managing a collection of items.

## Prerequisites

- Node.js installed
- MongoDB installed and running locally

## Setup

1.  Clone the repository (or copy the files).
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the root directory (one has been created for you):
    ```env
    PORT=3000
    MONGODB_URI=mongodb://localhost:27017/crud-exercise
    ```

## Running the Application

- **Development mode** (with nodemon):
  ```bash
  npm run dev
  ```
- **Production mode**:
  ```bash
  npm start
  ```

## API Endpoints

### Items

| Method | Endpoint      | Description                      | Status Code |
| :----- | :------------ | :------------------------------- | :---------- |
| GET    | `/items`      | Get all items                    | 200 OK      |
| GET    | `/items/:id`  | Get item by ID                   | 200 OK      |
| POST   | `/items`      | Create a new item                | 201 Created |
| PUT    | `/items/:id`  | Update an existing item by ID    | 200 OK      |
| DELETE | `/items/:id`  | Delete an item by ID             | 204 No Content |

### Item Schema

```json
{
  "id": "unique_identifier",
  "name": "Item Name",
  "description": "Item Description",
  "price": 99.99
}
```

## Error Handling

The API returns appropriate status codes and error messages:
- `400 Bad Request`: Validation errors or malformed requests.
- `404 Not Found`: Item not found with the provided ID.
- `500 Internal Server Error`: Unexpected server errors.
