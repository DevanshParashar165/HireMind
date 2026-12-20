# Initial High-Level Design


flowchart TB
    U["User / Developer"]

    subgraph FRONTEND["Frontend Layer"]
        WEB["Next.js Application"]
    end

    subgraph BACKEND["Backend Layer"]
        API["Node.js + TypeScript API"]
        AUTH["Authentication & Authorization"]
        CORE["Core Business Logic"]
    end

    subgraph DATA["Data Layer"]
        DB[("PostgreSQL + pgvector")]
        REDIS[("Redis Cache")]
    end

    subgraph AI["AI & Processing Layer"]
        AIENGINE["AI Engine"]
        QUEUE["BullMQ Job Queue"]
        WORKER["Background Worker"]
        LLM["LLM Provider"]
    end

    U --> WEB
    WEB --> API
    API --> AUTH
    API --> CORE
    CORE --> DB
    CORE --> REDIS
    CORE --> AIENGINE
    AIENGINE --> LLM
    API --> QUEUE
    QUEUE --> WORKER
    WORKER --> DB
    WORKER --> AIENGINE