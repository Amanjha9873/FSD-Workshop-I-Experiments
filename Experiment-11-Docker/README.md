# Experiment 11: Dockerizing Node.js and MongoDB App

## Aim
Node.js API ki Docker image banana aur container mein MongoDB se connect karna.

## Steps to run
1. MongoDB chalu karo
2. docker build -t fsd-student-api .
3. docker run -d --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI=mongodb://host.docker.internal:27017/studentDB fsd-student-api

## Result
Container chala, MongoDB connect hua aur API ne response diya.
