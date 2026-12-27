# Experiment 10: Version Control and GitHub

## Aim
Express aur MongoDB project ko Git se manage karke GitHub par push karna.

## Features and Tech Stack
Student CRUD API: Node.js, Express, MongoDB, Mongoose

## Prerequisites
Node.js, MongoDB, Git

## Steps to run
1. npm install
2. .env.example ko dekh kar .env banao (PORT=3000, MONGODB_URI=mongodb://127.0.0.1:27017/studentDB)
3. node server.js

## API Endpoints
| Method | URL | Kaam |
|---|---|---|
| POST | /students | Student add |
| GET | /students | Sab students |
| PUT | /students/:id | Update |
| DELETE | /students/:id | Delete |

## Testing
PowerShell (Invoke-WebRequest) ya Postman se requests bhejo.

## Result
Project GitHub par push hua, .env aur node_modules upload nahi hue.
