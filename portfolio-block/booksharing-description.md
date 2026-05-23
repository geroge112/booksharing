# BookSharing App

BookSharing App is a university client/server project for book sharing. It demonstrates a Java CLI client communicating with a Spring Boot REST API backed by MySQL.

## Short Card Text

Java 17 client/server book sharing app with a Spring Boot REST API, MySQL persistence, DTOs and a CLI client.

## Full Project Page Text

The project is split into two modules: a Spring Boot backend server and a Java CLI client. The backend exposes REST endpoints for users and books, stores entities through Spring Data JPA repositories and connects to a MySQL database. The client sends HTTP requests to the backend and provides a simple terminal flow for registration, login and book actions.

This is a university/portfolio project, not a production-ready system. Its value is in showing Java backend fundamentals, REST API design, DTO usage, client/server separation and database configuration hygiene.

## Tech Stack

- Java 17
- Spring Boot
- Spring Web
- Spring Data JPA
- MySQL
- Gradle Kotlin DSL
- REST API
- DTO
- CLI client
- Gson

## Features

- User registration/login
- User roles
- Book creation/deletion
- MySQL database connection
- REST API endpoints
- Repository/service layer
- DTO usage
- CLI client communication with backend

## Architecture Diagram

```txt
Client / CLI
  ↓
REST API
  ↓
Spring Boot Services
  ↓
Repository Layer
  ↓
MySQL Database
```

## What I Learned

- How to split a Java project into client and server modules
- How Spring Boot controllers, services and repositories work together
- How REST endpoints connect client logic with backend services
- How DTOs keep API contracts clearer
- How to connect Spring Boot to MySQL safely without publishing credentials

## Portfolio Metadata

- Project type: University Client/Server Project
- GitHub link: `https://github.com/your-username/booksharing`
- Live/demo: local backend + CLI demo only
