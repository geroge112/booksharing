# syntax=docker/dockerfile:1

FROM eclipse-temurin:17-jdk AS build

WORKDIR /workspace

COPY gradlew gradlew.bat settings.gradle.kts build.gradle.kts gradle.properties ./
COPY gradle ./gradle
COPY client/build.gradle.kts ./client/build.gradle.kts
COPY server/build.gradle.kts ./server/build.gradle.kts
COPY server/src ./server/src

RUN chmod +x ./gradlew
RUN ./gradlew :server:bootJar --no-daemon

FROM eclipse-temurin:17-jre

WORKDIR /app

COPY --from=build /workspace/server/build/libs/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
