# Experiment 12: Student Management System (MERN)

## Aim
React, Express aur MongoDB se student management app banana, Dockerize karke Render par deploy karna.

## Features
Student add, list aur delete. Health check: /health

## Steps to run
1. docker build -t sms-app .
2. docker run -d --name sms -p 5000:5000 -e MONGODB_URI=<connection string> sms-app
3. http://localhost:5000 kholo

## Render
Web Service, Root Directory: Experiment-12-MERN-Student-System, Language: Docker, env: MONGODB_URI

## Result
(apne words mein, deploy ke baad live URL ke saath)
