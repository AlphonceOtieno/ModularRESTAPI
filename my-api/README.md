# Modular REST API

A small modular REST API built with Express. This project includes:

- `GET`, `POST`, `PATCH`, and `DELETE` endpoints for users and products
- Modular routes and controllers
- Basic middleware for security, CORS, JSON parsing, and logging
- Centralized 404 and error handling

## Available endpoints

- `GET /api/v1/users`
- `GET /api/v1/users/:id`
- `POST /api/v1/users`
- `PATCH /api/v1/users/:id`
- `DELETE /api/v1/users/:id`
- `GET /api/v1/products`
- `GET /api/v1/products/:id`
- `POST /api/v1/products`
- `PATCH /api/v1/products/:id`
- `DELETE /api/v1/products/:id`

## Scripts

- `npm start` - Run the server
- `npm run dev` - Run with `nodemon` for auto-reloads

## Setup

1. `npm install`
2. `npm run dev`

## Notes

This API uses in-memory arrays for data storage, which makes it easy to expand into a database later.
