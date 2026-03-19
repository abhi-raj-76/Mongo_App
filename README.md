# Person Management REST API

A RESTful web service built with Node.js, Express, and MongoDB Atlas for managing person records.

## Features

- **GET /person** - Display list of all people
- **POST /person** - Create a new person
- **PUT /person/:id** - Update an existing person
- **DELETE /person/:id** - Delete a person

## Person Schema

| Field | Type | Description |
|-------|------|-------------|
| name | String | Person's full name |
| age | Number | Person's age |
| gender | String | Male, Female, or Other |
| mobileNumber | String | Contact phone number |

## Prerequisites

- Node.js installed
- MongoDB Atlas account with cluster created
- IP address whitelisted in Atlas

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file with:
```
PORT=3000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/personDB
```

## Usage

```bash
node app.js
```

The server will start on `http://localhost:3000`

## Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /person | List all people |
| GET | /person/new | Form to create person |
| POST | /person | Create new person |
| GET | /person/:id/edit | Form to edit person |
| PUT | /person/:id | Update person |
| GET | /person/:id/delete | Confirm delete |
| DELETE | /person/:id | Delete person |

## Technologies

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- EJS
- Tailwind CSS
