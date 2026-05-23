# BookSharing App

BookSharing App is a university client/server project for book sharing. It demonstrates a Java CLI client communicating with a Spring Boot REST API backed by a MySQL database.

> This is a university/portfolio project. It is not production-ready and should not be used as a real authentication or book-management system without security improvements.

## Tech Stack

- Java 17
- Spring Boot 3.2
- Spring Web
- Spring Data JPA
- MySQL
- Gradle Kotlin DSL
- REST API
- DTO
- CLI client
- Gson

## Requirements

- JDK 17
- MySQL 8 or compatible MySQL server
- Internet access for the first Gradle wrapper dependency download

## Features

- User registration and login flow
- User roles: `USER` and `ADMIN`
- Book creation and deletion
- MySQL database connection through Spring Data JPA
- REST API endpoints for users and books
- Repository/service/controller layering
- DTO usage for API request/response models
- CLI client communication with the backend
- OpenAPI YAML description in `server/src/main/resources/openAPI.yaml`

## Project Structure

```txt
booksharing/
├── client/
│   └── src/main/java/ru/george/booksharing/client/
│       ├── controller/
│       ├── model/
│       └── view/
├── server/
│   └── src/main/java/ru/george/booksharing/server/
│       ├── controller/
│       ├── model/
│       ├── repository/
│       └── service/
├── server/src/main/resources/
│   ├── application-example.properties
│   └── openAPI.yaml
├── portfolio-block/
├── build.gradle.kts
├── settings.gradle.kts
└── gradlew / gradlew.bat
```

## Configuration

Real database credentials are intentionally not included.

1. Create a local MySQL database:

```sql
CREATE DATABASE booksharing;
```

2. Copy the example config:

```powershell
Copy-Item server\src\main\resources\application-example.properties server\src\main\resources\application.properties
```

3. Edit `server/src/main/resources/application.properties` locally:

```properties
spring.datasource.username=your_mysql_username
spring.datasource.password=your_mysql_password
```

`application.properties` is ignored by Git to avoid publishing local credentials.

## Running

Use Windows PowerShell from the project root.

Start the backend server:

```powershell
.\gradlew.bat :server:bootRun
```

In another terminal, start the CLI client:

```powershell
.\gradlew.bat :client:run
```

The CLI client currently targets:

```txt
http://localhost:8080
```

The value is stored in `client/src/main/java/ru/george/booksharing/client/model/ApiConfig.java`.

## API Overview

```txt
POST   /users
GET    /users
POST   /users/credentials
POST   /books
DELETE /books/{id}
```

## Architecture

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
- How REST endpoints connect frontend/client logic with backend services
- How DTOs help separate API contracts from internal models
- How to connect a Spring Boot application to MySQL
- Why local credentials must not be committed to public repositories

## Portfolio Notes

The `portfolio-block/` folder contains prepared text/data that can be reused in a CV website project page.
