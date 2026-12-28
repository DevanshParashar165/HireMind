
## 2. System Architecture

HireMind follows a modular, service-oriented architecture using a monorepo structure. The system separates frontend responsibilities, backend business logic, and asynchronous background processing.

The architecture is designed to support independent development, maintainability, scalability, and efficient AI-powered workflows.

### 2.1 High-Level Architecture

The application consists of the following major components:

**1. Frontend – Next.js Application**

The frontend provides the user interface and handles user interactions.

Responsibilities:
- User authentication and session management.
- Resume uploads and profile management.
- Job discovery, filtering, and sorting.
- Displaying ATS scores and analysis results.
- Displaying personalized job recommendations.
- Communicating with backend APIs.

**2. Backend – Node.js API Service**

The backend acts as the central application layer and manages business logic.

Responsibilities:
- Authentication and authorization.
- User and candidate profile management.
- Job listing management.
- Resume upload and processing requests.
- Job recommendation orchestration.
- Database operations.
- Communication with background workers.
- API validation and error handling.

**3. Background Worker – Asynchronous Processing**

The worker handles resource-intensive operations outside the main request-response lifecycle.

Responsibilities:
- Resume parsing and information extraction.
- Generating embeddings for candidate profiles.
- Generating embeddings for job descriptions.
- AI-powered resume analysis.
- ATS compatibility evaluation.
- Skill gap identification.
- Processing job recommendation tasks.

Redis and BullMQ are used for job queuing and background task management.

**4. PostgreSQL – Primary Database**

PostgreSQL serves as the primary persistent storage layer.

It stores:
- User accounts and authentication-related data.
- Candidate profiles.
- Resume metadata and extracted information.
- Job listings.
- Skills and experience information.
- Recommendation records.
- Resume analysis results.

**5. pgvector – Vector Search**

pgvector extends PostgreSQL with vector storage and similarity search capabilities.

It enables:
- Storing candidate profile embeddings.
- Storing job description embeddings.
- Performing semantic similarity searches.
- Identifying relevant opportunities based on contextual meaning rather than exact keyword matches.

**6. Redis – Caching and Queue Management**

Redis supports:
- Background job queues through BullMQ.
- Temporary processing state.
- Caching frequently accessed information.
- Improving application responsiveness.

**7. AI Processing Layer**

The AI layer integrates language models, embeddings, and agentic workflows.

Planned responsibilities:
- Resume understanding and structured information extraction.
- Job description analysis.
- Semantic matching between candidates and jobs.
- Resume improvement suggestions.
- Skill gap analysis.
- Multi-step AI workflows using LangChain.js and LangGraph.js.

### 2.2 Request and Data Processing Flow

A typical resume-based job recommendation workflow follows these steps:

1. The user uploads a resume through the Next.js frontend.
2. The frontend sends the resume to the backend API.
3. The backend validates the request and stores the resume file using the configured file-storage provider.
4. The backend creates an asynchronous processing job and adds it to a Redis-backed BullMQ queue.
5. The background worker picks up the job.
6. The worker extracts structured information from the resume, including skills, education, experience, and qualifications.
7. The AI processing layer generates embeddings and performs relevant analysis.
8. Candidate profile embeddings are compared against job embeddings using pgvector similarity search.
9. Relevant job opportunities are identified and ranked.
10. The processing results are persisted in PostgreSQL.
11. The frontend retrieves and displays the analysis and personalized recommendations.

This asynchronous workflow prevents long-running AI operations from blocking normal API requests.

### 2.3 Architectural Design Principles

HireMind follows these architectural principles:

- **Separation of Concerns:** Frontend, backend, and background processing responsibilities are separated.
- **Modularity:** Features are organized into independent modules to simplify development and maintenance.
- **Asynchronous Processing:** Long-running tasks are delegated to background workers.
- **Scalability:** API and worker services can be scaled independently.
- **Database Consistency:** PostgreSQL provides structured and reliable persistent storage.
- **AI Integration:** AI capabilities are integrated through dedicated processing workflows rather than tightly coupling model calls with API request handling.
- **Maintainability:** TypeScript provides static type checking and improved code maintainability across services.
