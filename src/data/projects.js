export const projects = [
  {
    id: "intellichat",
    title: "IntelliChat – AI-Powered Conversational Chat Application",
    image: "https://chennuhunaysubhash.github.io/hunaysubhash-portfolio/assets/images/intellchat.png",
    shortDescription:
      "A full-stack AI chat application featuring real-time streaming, persistent conversations, intelligent tool calling and multi-layer content safety using Spring AI and NVIDIA NIM.",
    fullDescription:
      "IntelliChat is a full-stack conversational AI platform built using Java 21, Spring Boot, Spring AI and React. It integrates NVIDIA Nemotron models through NVIDIA NIM, supports persistent conversation history using PostgreSQL, real-time SSE streaming, AI-powered calculator and date/time tools, and 14-category content safety moderation. The React frontend provides conversation management, Markdown rendering, syntax-highlighted code, responsive layouts and light/dark themes.",
    tags: [
      "Java 21",
      "Spring Boot 4.2",
      "Spring AI 2.1",
      "NVIDIA NIM",
      "Nemotron",
      "React 19",
      "Vite 8",
      "PostgreSQL",
      "Hibernate",
      "REST API",
      "SSE",
      "Reactor",
      "TanStack Query",
      "Zustand",
      "JUnit 5",
      "Mockito",
      "Vitest"
    ],
    category: "fullstack",
    featured: true,
    challenge:
      "Build a contextual AI chat platform with persistent conversation history, real-time streaming, safe AI interactions, validated tool execution and a responsive user experience.",
    solution:
      "Integrated NVIDIA Nemotron through Spring AI ChatClient, implemented conversation persistence with Spring Data JPA and PostgreSQL, SSE streaming with Reactor Flux, calculator and date/time tools using Spring AI function calling, and a 14-category content safety and validation pipeline. Developed a responsive React frontend with conversation management and Markdown rendering.",
    impact: [
      "183 documented passing automated tests: 151 backend and 32 frontend.",
      "14-category content moderation.",
      "2 callable AI tools: Calculator and DateTime.",
      "Persistent conversation and message history.",
      "Real-time streaming with cancellation support.",
      "Responsive light and dark themes."
    ],
    links: {
      github: "https://github.com/Chennuhunaysubhash/Intelli-Chat-AI",
      liveDemo: "",
      pdf: "https://chennuhunaysubhash.github.io/hunaysubhash-portfolio/assets/images/Intelli-Chat-Project-Showcase.pdf",
      readme: "https://github.com/Chennuhunaysubhash/Intelli-Chat-AI/blob/main/README.md",
      demoVideo: "https://github.com/Chennuhunaysubhash/Intelli-Chat-AI/blob/main/README.md"
    },
    year: 2026,
    highlights: [
      "Integrated NVIDIA Nemotron using Spring AI and NVIDIA NIM.",
      "Implemented real-time AI response streaming using SSE.",
      "Added persistent chat sessions and conversation history with PostgreSQL.",
      "Implemented calculator and date/time tools using Spring AI tool calling.",
      "Added content moderation across 14 safety categories.",
      "Built responsive React UI with Markdown rendering and light/dark themes.",
      "Achieved 183 passing automated tests across backend and frontend."
    ],
    challenges: [
      "Integrating NVIDIA AI models with Spring AI.",
      "Implementing real-time streaming with a responsive frontend.",
      "Managing persistent conversations and session history.",
      "Detecting prompt injection and preventing unsafe tool execution.",
      "Testing asynchronous AI responses and tool-calling workflows."
    ],
    learnings: [
      "Spring AI and LLM integration.",
      "SSE and reactive programming with Spring Boot.",
      "AI tool calling using @Tool and @ToolParam.",
      "Prompt injection detection and content moderation.",
      "Full-stack integration with React and PostgreSQL.",
      "Automated testing with JUnit 5, Mockito, and Vitest."
    ]
  },
  {
    id: "fintrack",
    title: "FinTrack – Personal Finance & Budget Management System",
    image: "https://chennuhunaysubhash.github.io/hunaysubhash-portfolio/assets/images/data/fintrack.png",
    shortDescription:
      "A full-stack personal finance management application for tracking income and expenses, managing budgets, automating recurring payments, monitoring trends, converting currencies, and generating financial reports.",
    fullDescription:
      "FinTrack is a full-stack personal finance application developed using Java 21, Spring Boot 4.2, React 19, and MongoDB. It provides centralized financial management through transaction tracking, category-based budgeting, recurring payment automation, currency conversion, and reporting. The interactive dashboard includes income and expense summaries, savings rate, monthly trends, category analysis, budget utilization, and recent transactions. Security uses Spring Security, JWT access and refresh tokens, and BCrypt.",
    tags: [
      "Java 21",
      "Spring Boot 4.2",
      "Spring Security",
      "JWT",
      "MongoDB",
      "GridFS",
      "React 19",
      "JavaScript",
      "Vite 8",
      "React Router 7",
      "Axios",
      "Recharts",
      "iText 7",
      "Apache Commons CSV",
      "Swagger",
      "Maven"
    ],
    category: "fullstack",
    featured: true,
    challenge:
      "Build a secure, maintainable finance application that combines transaction tracking, spending insights, budgets, recurring payments, document storage, and reporting while preserving strict user-specific data access.",
    solution:
      "Built feature-oriented Spring Boot modules for authentication, transactions, categories, budgets, recurring payments, currency, reports, dashboard, and files. Added JWT security, scheduled recurring processing, MongoDB GridFS storage, Recharts visualizations, and iText/Commons CSV reporting.",
    impact: [
      "Consolidates personal finance activities into one application.",
      "Visualizes spending patterns, cash flow, and financial trends.",
      "Monitors budget utilization at 80%, 90%, and 100% thresholds.",
      "Automates recurring payments through scheduled backend processing.",
      "Generates custom, monthly, and yearly PDF and CSV reports.",
      "Provides secure, user-scoped document and transaction management."
    ],
    links: {
      github: "https://github.com/Chennuhunaysubhash/FinTrack-Full-Stack",
      liveDemo: "",
      pdf: "https://github.com/Chennuhunaysubhash/FinTrack-Full-Stack/blob/main/docs/FinTrack-Project-Showcase.pdf",
      readme: "https://github.com/Chennuhunaysubhash/FinTrack-Full-Stack/blob/main/README.md",
      demoVideo: "https://github.com/Chennuhunaysubhash/FinTrack-Full-Stack/blob/main/README.md"
    },
    year: 2026,
    highlights: [
      "Financial dashboard with income, expenses, cash flow, and savings rate.",
      "Income and expense charts with category breakdown and trend analysis.",
      "Transaction CRUD with search, filtering, and pagination.",
      "Built-in and custom categories with budget utilization monitoring.",
      "Scheduled recurring payment processing.",
      "Currency conversion and preferred currency settings.",
      "PDF/CSV reports and MongoDB GridFS document management.",
      "Responsive React interface with protected routes."
    ],
    challenges: [
      "Maintaining strict user-scoped data access across finance features.",
      "Designing reliable scheduled recurring payment processing.",
      "Aggregating dashboard and report data accurately.",
      "Managing transaction documents securely with GridFS.",
      "Building responsive financial visualizations."
    ],
    learnings: [
      "Modular Spring Boot application design.",
      "JWT authentication and secure API authorization.",
      "MongoDB data modeling and GridFS storage.",
      "Scheduled processing and recurring business workflows.",
      "Financial reporting with iText and Apache Commons CSV.",
      "Dashboard visualization with Recharts."
    ]
  },
  {
    id: "rentify",
    title: "Rentify – Car Rental Management System",
    image: "https://chennuhunaysubhash.github.io/hunaysubhash-portfolio/assets/images/data/Rentify.jpg",
    shortDescription:
      "A full-stack car rental platform connecting owners and renters, with vehicle listings, booking requests, wishlists, and role-based access control.",
    fullDescription:
      "Rentify is a web application built with MongoDB, Express.js, React.js, and Node.js. Owners can publish and manage vehicle listings, review incoming requests, and accept or reject reservations. Renters can discover cars, manage wishlists and carts, submit booking requests, and track their rental history. JWT authentication and role-based access control secure role-specific operations, while both user types can manage profiles and customize the application theme.",
    tags: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
      "CSS3",
      "JWT",
      "Role-Based Access",
      "REST API",
      "React Context API",
      "Redux",
      "dotenv"
    ],
    category: "fullstack",
    featured: false,
    challenge:
      "Centralize vehicle listings, renter discovery, booking requests, owner decisions, and rental history while supporting distinct Owner and Renter workflows and protecting restricted operations.",
    solution:
      "Developed a MERN-stack application with modular Express backend models, routes, controllers, middleware, and configuration, alongside reusable React components, pages, and context-based state. Added JWT authentication, role-specific vehicle and booking workflows, wishlists and cart, booking status notifications, profile management, and environment-based configuration.",
    impact: [
      "Unifies vehicle listing and rental booking workflows in one platform.",
      "Supports separate owner and renter interfaces and operations.",
      "Helps owners manage listings and booking decisions.",
      "Enables renters to discover vehicles and track booking history.",
      "Improves booking transparency with approval and rejection notifications.",
      "Restricts protected functionality through JWT authentication and role-based authorization."
    ],
    links: {
      github: "https://github.com/Chennuhunaysubhash/car-rental-management-system",
      liveDemo: "",
      pdf: "",
      readme: "https://github.com/Chennuhunaysubhash/car-rental-management-system/blob/main/README.md"
    },
    year: 2025,
    highlights: [
      "Owners can add, edit, and delete vehicle listings with images.",
      "Owners can accept or reject renter booking requests.",
      "Renters can browse cars, create wishlists, and manage a cart.",
      "Booking history and status notifications for both user roles.",
      "Profile, account, and theme management.",
      "Protected backend routes with JWT and role-based access control."
    ],
    challenges: [
      "Separating owner and renter workflows and permissions.",
      "Managing the booking request, decision, and status lifecycle.",
      "Protecting role-specific operations with authentication and authorization.",
      "Keeping reusable frontend components and backend modules maintainable."
    ],
    learnings: [
      "Full-stack application development with the MERN stack.",
      "JWT authentication and role-based authorization.",
      "Organizing REST APIs with Express routes, controllers, and middleware.",
      "Building role-specific interfaces and booking workflows.",
      "Managing frontend state with React context and Redux."
    ]
  },
  {
    id: "airline-microservices",
    title: "Airline Management System – Microservices Architecture with Docker",
    image: "",
    shortDescription:
      "A distributed airline application built with Java 17, Spring Boot, and Spring Cloud, with independent services for customers, flights, bookings, payments, and invoices.",
    fullDescription:
      "A scalable airline management platform built with Java 17, Spring Boot 3.2, and Spring Cloud 2023. It separates customer management, flight scheduling, booking and ticketing, payment processing, and invoice generation into independently deployable services following the database-per-service pattern. OpenFeign supports synchronous REST communication, while RabbitMQ handles asynchronous payment events. Spring Cloud Config, Netflix Eureka, and Spring Cloud Gateway provide centralized configuration, service discovery, and request routing. PostgreSQL, Docker Compose, Kubernetes profiles, Zipkin tracing, Actuator monitoring, and Resilience4j fault tolerance support deployment and operations.",
    tags: [
      "Java 17",
      "Spring Boot 3.2",
      "Spring Cloud",
      "Netflix Eureka",
      "Spring Cloud Config",
      "Spring Cloud Gateway",
      "OpenFeign",
      "RabbitMQ",
      "PostgreSQL",
      "Spring Data JPA",
      "Zipkin",
      "Resilience4j",
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Maven"
    ],
    category: "backend",
    featured: true,
    challenge:
      "Separate airline operations into independent services while maintaining reliable service communication, centralized routing and configuration, asynchronous payment processing, fault tolerance, and visibility across distributed requests.",
    solution:
      "Designed independent Spring Boot services for customer, flight, booking, payment, and invoice capabilities, supported by Config Server, Eureka, and API Gateway. Added OpenFeign for synchronous calls, RabbitMQ for payment events, separate PostgreSQL databases, Resilience4j circuit breakers, Zipkin tracing, Actuator health monitoring, and Docker Compose deployment with local, Docker, and Kubernetes profiles.",
    impact: [
      "Organizes airline business capabilities into independently deployable services.",
      "Uses database-per-service boundaries for service-level data ownership.",
      "Combines synchronous REST calls with asynchronous RabbitMQ payment processing.",
      "Centralizes routing, configuration, and service discovery.",
      "Adds distributed tracing, health monitoring, and circuit-breaker fault tolerance.",
      "Containerizes services and provides environment-specific deployment profiles."
    ],
    links: {
      github: "https://github.com/Chennuhunaysubhash/microservices-with-docker",
      liveDemo: "",
      pdf: "",
      readme: "https://github.com/Chennuhunaysubhash/microservices-with-docker/blob/main/README.md",
      dockerHub: "https://hub.docker.com/u/hunayhub97"
    },
    year: 2024,
    highlights: [
      "Config Server (8888), Eureka (8761), and API Gateway (9191).",
      "Customer (8090), Flight (8091), Booking (8092), Payment (8093), and Invoice (8094) services.",
      "OpenFeign REST communication and RabbitMQ asynchronous payment events.",
      "Separate PostgreSQL databases following database-per-service.",
      "Zipkin distributed tracing and Spring Boot Actuator monitoring.",
      "Resilience4j circuit breakers and centralized exception handling.",
      "Dockerfiles, Docker Compose infrastructure, and Kubernetes profiles.",
      "Published service images on Docker Hub."
    ],
    challenges: [
      "Coordinating inter-service dependencies while keeping services independently deployable.",
      "Handling asynchronous payment events and service communication failures.",
      "Tracing requests across distributed services.",
      "Maintaining consistent configuration across local, Docker, and Kubernetes environments."
    ],
    learnings: [
      "Spring Cloud service discovery, centralized configuration, and API gateway patterns.",
      "Synchronous service communication with OpenFeign.",
      "Event-driven processing with RabbitMQ and Spring AMQP.",
      "Database-per-service architecture and distributed tracing.",
      "Containerizing and orchestrating microservices with Docker Compose."
    ]
  },
  {
    id: "personal-portfolio",
    title: "Personal Portfolio – Modern & Responsive Web Application",
    image: "https://chennuhunaysubhash.github.io/hunaysubhash-portfolio/assets/images/data/portfolio.png",
    shortDescription:
      "A modern, responsive single-page developer portfolio built with React.js and Vite to showcase professional experience, technical skills, projects, and contact information.",
    fullDescription:
      "A modern single-page portfolio application built with React.js, JavaScript, JSX, and React Hooks to present professional experience, technical skills, projects, and contact information. Reusable UI components, Bootstrap, and responsive design principles provide a consistent experience across desktop, tablet, and mobile devices. Vite supports the development workflow and optimized production builds, and the site is deployed publicly through GitHub Pages.",
    tags: [
      "React.js",
      "JavaScript",
      "JSX",
      "React Hooks",
      "CSS3",
      "Bootstrap",
      "Vite",
      "Responsive Design",
      "Git",
      "GitHub",
      "GitHub Pages"
    ],
    category: "frontend",
    featured: false,
    challenge:
      "Create a professional, accessible, and responsive online portfolio that presents technical skills, career experience, and projects in a clear, visually engaging format.",
    solution:
      "Developed a React single-page application with reusable components and dedicated portfolio sections. Used JSX and React Hooks for interactive UI, Bootstrap and responsive CSS for cross-device layouts, Vite for development and production builds, and GitHub Pages for deployment.",
    impact: [
      "Established a centralized professional online presence.",
      "Makes skills, career experience, and projects accessible from one website.",
      "Presents projects in a structured format for improved discoverability.",
      "Provides a mobile-friendly experience across screen sizes.",
      "Makes professional information easy to share through a public website."
    ],
    links: {
      github: "https://github.com/Chennuhunaysubhash/my-portfolio1",
      liveDemo: "https://chennuhunaysubhash.github.io/my-portfolio1/",
      pdf: ""
    },
    year: 2024,
    highlights: [
      "About Me, technical skills, and professional experience sections.",
      "Project showcase with descriptions and technologies.",
      "Contact section with email and social links.",
      "Reusable React components and interactive UI.",
      "Responsive Bootstrap and CSS layouts.",
      "Public deployment through GitHub Pages."
    ],
    challenges: [
      "Structuring professional and career information for easy navigation.",
      "Maintaining consistent responsive layouts across desktop, tablet, and mobile.",
      "Presenting project and skill details in a clear, reusable format."
    ],
    learnings: [
      "Component-based UI development with React and JSX.",
      "Interactive behavior with React Hooks.",
      "Responsive frontend styling with Bootstrap and CSS.",
      "Frontend development and production builds with Vite.",
      "Publishing a website through GitHub Pages."
    ]
  },
  {
    id: "digital-resume",
    title: "Digital Resume – React-Based Online Resume",
    image: "https://chennuhunaysubhash.github.io/hunaysubhash-portfolio/assets/images/data/DigitalResume.png",
    shortDescription:
      "A responsive, single-page digital resume built with React 18 and Vite to present professional experience, skills, education, certifications, and project contributions.",
    fullDescription:
      "A React-based digital resume that turns a traditional resume into an interactive, publicly accessible web experience. It presents profile details, career summary, employment history, education, technical skills, certifications, and project highlights. Built with React 18, JavaScript, JSX, React Hooks, and custom CSS, it includes interactive certification previews, professional profile links, and responsive layouts for desktop, tablet, and mobile. Vite provides optimized production builds, with deployment automated through gh-pages to GitHub Pages.",
    tags: [
      "React 18",
      "JavaScript",
      "JSX",
      "React Hooks",
      "CSS3",
      "React Icons",
      "Vite 5",
      "ESLint 9",
      "gh-pages",
      "GitHub Pages",
      "Responsive Design"
    ],
    category: "frontend",
    featured: false,
    challenge:
      "Present professional information in a structured, engaging format that remains consistent across devices and supports interactive certification previews and direct access to professional profiles.",
    solution:
      "Built a single-page React application with reusable components and dedicated resume sections. Used React state for interactive certificate previews, React Icons for profile links, responsive CSS media queries for device layouts, and Vite with gh-pages for building and deployment.",
    impact: [
      "Centralizes professional qualifications, experience, skills, and projects in one public URL.",
      "Improves certificate visibility with interactive previews.",
      "Provides direct access to professional profiles and contact channels.",
      "Supports responsive browsing across desktop, tablet, and mobile."
    ],
    links: {
      github: "https://github.com/Chennuhunaysubhash/digital_format_resume",
      liveDemo: "https://chennuhunaysubhash.github.io/digital_format_resume/",
      pdf: "",
      readme: "https://github.com/Chennuhunaysubhash/digital_format_resume/blob/main/README.md"
    },
    year: 2024,
    highlights: [
      "Profile header with personal details and professional links.",
      "Professional summary, employment, and education sections.",
      "Technical skills, certifications, and project highlights.",
      "Interactive certification image previews.",
      "Resume PDF access link within the application.",
      "Responsive layouts and GitHub Pages deployment."
    ],
    challenges: [
      "Presenting diverse resume content in a structured single-page interface.",
      "Making certification previews interactive and easy to explore.",
      "Maintaining responsive layouts across desktop, tablet, and mobile."
    ],
    learnings: [
      "Building reusable interfaces with React 18 and JSX.",
      "Managing interactive UI with React Hooks.",
      "Creating responsive layouts with custom CSS.",
      "Automating static-site deployment with gh-pages and GitHub Pages."
    ]
  },
  {
    id: "goupskill",
    title: "goUPskill – E-Learning Management System",
    image: "",
    shortDescription:
      "A full-stack e-learning platform built with Angular and Spring Boot, where learners discover and enroll in courses and instructors manage course content and enrollments.",
    fullDescription:
      "goUPskill is a monolithic full-stack e-learning application with dedicated learner and instructor workflows. Learners can browse and search courses, view course details, enroll, access enrolled courses, and manage their profiles. Instructors can create, update, and delete courses, define course details such as title, description, price, and duration, and view enrolled students. The Angular frontend communicates with Spring Boot REST APIs secured with Spring Security and JWT. Spring Data JPA and Hibernate provide persistence with MySQL.",
    tags: [
      "Angular 16+",
      "TypeScript",
      "RxJS",
      "Angular Material",
      "Java",
      "Spring Boot 3+",
      "Spring Security",
      "JWT",
      "Spring Data JPA",
      "Hibernate",
      "MySQL",
      "Maven",
      "npm"
    ],
    category: "fullstack",
    featured: false,
    challenge:
      "Build a secure e-learning platform that supports distinct learner and instructor responsibilities, course discovery and enrollment, course administration, and reliable relational data management.",
    solution:
      "Developed an Angular single-page application with learner and instructor functionality backed by Spring Boot REST APIs. Implemented JWT authentication and authorization with Spring Security, persisted application data using Spring Data JPA and Hibernate with MySQL, and organized backend code into controller, service, repository, and entity layers.",
    impact: [
      "Provides one platform for learner enrollment and instructor course management.",
      "Simplifies course discovery and enrollment through a dedicated learner workflow.",
      "Enables instructors to manage courses and view enrolled students.",
      "Demonstrates full-stack development across Angular, Spring Boot, security, and relational data."
    ],
    links: {
      github: "https://github.com/Chennuhunaysubhash/full-stack-capstone-project",
      liveDemo: "",
      pdf: "",
      readme: "https://github.com/Chennuhunaysubhash/full-stack-capstone-project/blob/main/README.md"
    },
    year: 2022,
    highlights: [
      "Learners can browse, search, and enroll in courses.",
      "Learners can access enrolled courses and manage their profiles.",
      "Instructors can create, update, and delete courses.",
      "Instructors can define course details and view enrolled students.",
      "JWT-based authentication and authorization.",
      "MySQL persistence through Spring Data JPA and Hibernate."
    ],
    challenges: [
      "Designing different capabilities for learner and instructor roles.",
      "Securing API functionality with authentication and authorization.",
      "Managing course and enrollment data in a relational database."
    ],
    learnings: [
      "Building single-page applications with Angular and TypeScript.",
      "Developing REST APIs with Spring Boot.",
      "Securing endpoints with Spring Security and JWT.",
      "Persisting relational data with Spring Data JPA and Hibernate."
    ]
  },
  {
    id: "online-movie-booking",
    title: "Online Movie Ticket Booking System",
    image: "",
    shortDescription:
      "A Java and Spring Boot backend for movie listings, showtimes, seat selection, ticket booking, and booking history, developed during initial training at Virtusa.",
    fullDescription:
      "A team-based backend application developed during the initial training period at Virtusa Consulting Services. The platform implements RESTful workflows for user registration and authentication, movie listings, showtime management, seat selection, ticket booking, and booking history. Built with Java, Spring Boot, and Spring Core, it uses a layered Controller-Service-Repository architecture, Hibernate for ORM, and MySQL for relational persistence. As Team Lead / Backend Developer in a four-member team, I coordinated development activities, helped distribute tasks, contributed to REST API development, and tracked milestones.",
    tags: [
      "Java",
      "Spring Boot",
      "Spring Core",
      "REST API",
      "Hibernate",
      "MySQL",
      "Maven",
      "Postman",
      "Virtusa Training",
      "Team Lead"
    ],
    category: "backend",
    featured: false,
    challenge:
      "Develop backend services for core movie-booking workflows, organize business logic into maintainable layers, integrate a relational database, and coordinate development across a four-member training team.",
    solution:
      "Developed RESTful APIs using Java and Spring Boot for user operations, movie listings, showtimes, seat selection, ticket bookings, and booking history. Used Hibernate and MySQL for persistence, followed Controller-Service-Repository layering, validated APIs with Postman, and coordinated team tasks and milestones.",
    impact: [
      "Delivered a team-based backend application covering essential movie-booking workflows.",
      "Gained practical experience with Spring Boot REST APIs and relational database integration.",
      "Applied layered architecture and ORM in a backend project.",
      "Demonstrated team leadership and task coordination during Virtusa initial training."
    ],
    links: {
      github: "https://github.com/Chennuhunaysubhash/Hands-on-For-Different-Skill-Set/tree/main/Project(Spring%20Boot)/onlinemoviebook",
      liveDemo: "",
      pdf: "",
      readme: "https://github.com/Chennuhunaysubhash/Hands-on-For-Different-Skill-Set/blob/main/Project(Spring%20Boot)/onlinemoviebook/README.md.md"
    },
    year: 2022,
    highlights: [
      "Virtusa Consulting Services initial training project.",
      "Team-based training project with four members.",
      "Role: Team Lead / Backend Developer.",
      "User registration and authentication.",
      "Movie listings, showtimes, seat selection, and ticket booking.",
      "Booking history and API testing with Postman."
    ],
    challenges: [
      "Implementing a set of connected booking workflows in a maintainable backend.",
      "Separating REST controllers, business logic, and data access.",
      "Coordinating tasks and milestones across the team."
    ],
    learnings: [
      "Java and Spring Boot backend development.",
      "REST API design and implementation.",
      "Hibernate ORM and MySQL integration.",
      "Controller-Service-Repository architecture.",
      "Team leadership, task planning, and collaborative development."
    ]
  },
  {
    id: "soc-risk-monitoring",
    title: "A User-Centric Machine Learning Framework for Cyber Security Operations Center",
    image: "https://chennuhunaysubhash.github.io/hunaysubhash-portfolio/assets/images/data/user-centric.png",
    shortDescription:
      "A Python and Django cybersecurity monitoring application for analyzing financial transaction activity, highlighting potentially high-risk users, and supporting SOC administrator investigations.",
    fullDescription:
      "A B.Tech final-year major project exploring user-centric security monitoring through transaction analysis and machine learning concepts. Built with Python, Django, and MySQL, the application provides separate registered-user and SOC administrator workflows. Users can submit financial transaction details, review transaction history, view monthly trends, manage profiles, and receive alerts. SOC administrators can review transactions across users, identify potentially high-risk activity using transaction-amount thresholds, visualize analytics, and send alerts. The project discusses Random Forest, Isolation Forest, Logistic Regression, and K-Means Clustering for risk classification, anomaly detection, and behavioral analysis. As Team Lead / Python Developer in a four-member team, I coordinated planning, task assignments, technical discussions, code reviews, progress, and milestones.",
    tags: [
      "Python 3",
      "Django 1.11",
      "MySQL",
      "Machine Learning",
      "Random Forest",
      "Isolation Forest",
      "Logistic Regression",
      "K-Means",
      "CanvasJS",
      "HTML5",
      "CSS3",
      "JavaScript",
      "SOC",
      "Team Lead"
    ],
    category: "backend",
    featured: false,
    challenge:
      "Explore a user-centric monitoring approach that helps SOC administrators prioritize potentially suspicious financial activity, analyze user-level patterns, and send alerts through a maintainable application.",
    solution:
      "Developed a Django application with separate user and SOC administrator workflows, session-based authentication, transaction submission and history, monthly analytics, and administrator alerts. Used MySQL to store user, transaction, and alert data, CanvasJS to visualize activity, and threshold-based transaction amounts to highlight potentially high-risk users. The project report explores Random Forest, Isolation Forest, Logistic Regression, and K-Means for risk and behavioral analysis.",
    impact: [
      "Delivered a user-centric cybersecurity monitoring prototype.",
      "Provides a centralized interface for transaction monitoring and user-level analysis.",
      "Helps administrators review potentially high-risk activity using configured transaction thresholds.",
      "Improves transaction-pattern visibility through graphical analytics.",
      "Explores machine learning concepts for cybersecurity risk analysis."
    ],
    links: {},
    year: 2020,
    highlights: [
      "B.Tech final-year major project in cybersecurity and data analytics.",
      "Separate registered-user and SOC administrator workflows.",
      "Transaction history and monthly activity visualizations.",
      "Administrator review of transactions and threshold-highlighted activity.",
      "Security alerts from administrators to users.",
      "Explores Random Forest, Isolation Forest, Logistic Regression, and K-Means.",
      "Team Lead / Python Developer for a four-member team.",
      "Source repository is private."
    ],
    challenges: [
      "Organizing transaction activity for user-level monitoring and analysis.",
      "Presenting useful risk indicators for administrator review.",
      "Coordinating planning, development tasks, and milestones across the team."
    ],
    learnings: [
      "Python and Django application development.",
      "MySQL integration and transaction data handling.",
      "Visualizing transaction trends with charts.",
      "Machine learning approaches to classification, anomaly detection, and clustering.",
      "Team leadership, code review, and project coordination."
    ]
  }
];

export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'fullstack', label: 'Full Stack' },
];
