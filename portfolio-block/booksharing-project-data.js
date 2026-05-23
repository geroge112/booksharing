export const booksharingProject = {
  slug: "booksharing",
  title: "BookSharing App",
  eyebrow: "Java client/server university project",
  type: "University Client/Server Project",
  layout: "default",
  theme: "ai",
  year: "University",
  shortDescription:
    "Java 17 client/server book sharing app with a Spring Boot REST API, MySQL persistence, DTOs and a CLI client.",
  description:
    "BookSharing App is a university portfolio project that demonstrates a Java CLI client communicating with a Spring Boot backend through REST endpoints. The server uses controller, service and repository layers, Spring Data JPA entities, DTO request/response models and a MySQL database connection.",
  repoUrl: "https://github.com/your-username/booksharing",
  liveUrl: "",
  techStack: ["Java 17", "Spring Boot", "Spring Web", "Spring Data JPA", "MySQL", "Gradle", "REST API", "DTO", "CLI"],
  metrics: ["Client/server modules", "REST API endpoints", "Repository/service layer", "MySQL config template"],
  accent: "#4f8cff",
  themeStyle: {
    accent: "#4f8cff",
    gradient: "linear-gradient(135deg, #07111f 0%, #12335f 44%, #101827 100%)",
    cardStyle: "terminal",
  },
  preview: {
    kind: "wave",
    label: "CLI -> REST API -> Services -> Repositories -> MySQL",
  },
  blocks: [
    {
      title: "Project goal",
      text:
        "Build a simple client/server book sharing system where users can register, log in and manage book records through a backend API.",
    },
    {
      title: "Backend structure",
      text:
        "The server is built with Spring Boot, Spring Web and Spring Data JPA. It separates controller, service, repository, model and DTO layers.",
    },
    {
      title: "Client communication",
      text:
        "The CLI client sends HTTP requests to the backend, serializes request bodies and reads API responses for user and book flows.",
    },
    {
      title: "Portfolio note",
      text:
        "This is a university/portfolio project, useful for showing backend fundamentals, REST API thinking and Java module structure.",
    },
  ],
};
