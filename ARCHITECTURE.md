# Loan Picks Dashboard - Architecture Documentation

## System Architecture Overview

This document provides a comprehensive overview of the Loan Picks Dashboard architecture, including component hierarchy, data flow, and API structure.

---

## 1. High-Level System Architecture

\`\`\`mermaid
graph TB
    subgraph "Frontend - Next.js App Router"
        A[Public Pages] --> B[Login/Register]
        C[Protected Pages] --> D[Dashboard]
        C --> E[Products Page]
        
        D --> F[Product Cards]
        E --> G[Product Grid + Filters]
        
        F --> H[Chat Drawer]
        G --> H
        
        H --> I[Chat Interface]
    end
    
    subgraph "Middleware Layer"
        J[JWT Middleware]
        K[Route Protection]
        L[User Context Injection]
    end
    
    subgraph "Backend - API Routes"
        M[Auth API]
        N[Products API]
        O[AI Chat API]
        P[Chat History API]
    end
    
    subgraph "Data Layer"
        Q[Prisma ORM]
        R[PostgreSQL Database]
        S[Gemini AI API]
    end
    
    B --> J
    D --> J
    E --> J
    
    J --> K
    K --> L
    L --> M
    L --> N
    L --> O
    L --> P
    
    M --> Q
    N --> Q
    O --> Q
    O --> S
    P --> Q
    
    Q --> R
\`\`\`

---

## 2. Component Hierarchy

\`\`\`mermaid
graph TD
    A[App Layout] --> B[Page Router]
    
    B --> C[Public Routes]
    B --> D[Protected Routes]
    
    C --> E[Login Page]
    C --> F[Register Page]
    
    D --> G[Dashboard Page]
    D --> H[Products Page]
    
    G --> I[ProductCard Component]
    H --> I
    
    I --> J[Badge Component]
    I --> K[Button Component]
    I --> L[Card Component]
    
    I --> M[ChatDrawer Component]
    
    M --> N[Sheet Component]
    M --> O[ScrollArea Component]
    M --> P[Input Component]
    M --> Q[Button Component]
    M --> R[Alert Component]
    
    style A fill:#e1f5ff
    style G fill:#fff4e1
    style H fill:#fff4e1
    style M fill:#e8f5e9
\`\`\`

---

## 3. Data Flow Architecture

\`\`\`mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant M as Middleware
    participant A as API Routes
    participant P as Prisma ORM
    participant D as PostgreSQL DB
    participant G as Gemini AI
    
    Note over U,G: Authentication Flow
    U->>F: Login Request
    F->>A: POST /api/auth/login
    A->>P: Query User
    P->>D: SELECT * FROM users
    D-->>P: User Data
    P-->>A: User Found
    A->>A: Generate JWT Token
    A-->>F: Set Cookie + Token
    F-->>U: Redirect to Dashboard
    
    Note over U,G: Product Fetching Flow
    U->>F: Visit Dashboard
    F->>M: Request with Cookie
    M->>M: Verify JWT Token
    M->>M: Extract User ID
    M->>A: GET /api/products (with headers)
    A->>P: Query Products
    P->>D: SELECT * FROM loan_products
    D-->>P: Product List
    P-->>A: Products Data
    A-->>F: JSON Response
    F-->>U: Render Product Cards
    
    Note over U,G: AI Chat Flow
    U->>F: Click "Ask About Product"
    F->>M: Open Chat Drawer
    F->>A: GET /api/chat/history
    A->>P: Query Chat Messages
    P->>D: SELECT * FROM chat_messages
    D-->>P: Message History
    P-->>A: Chat History
    A-->>F: Previous Messages
    
    U->>F: Type Message + Send
    F->>A: POST /api/ai/ask
    A->>P: Fetch Product Details
    P->>D: SELECT * FROM loan_products
    D-->>P: Product Data
    P-->>A: Product Context
    A->>G: Send Prompt + Context
    G-->>A: AI Response
    A->>P: Save User Message
    A->>P: Save AI Response
    P->>D: INSERT INTO chat_messages
    A-->>F: AI Answer
    F-->>U: Display Response
\`\`\`

---

## 4. API Routes Structure

\`\`\`mermaid
graph LR
    A[API Routes] --> B[Auth Routes]
    A --> C[Product Routes]
    A --> D[AI Routes]
    A --> E[Chat Routes]
    
    B --> B1[POST /api/auth/login]
    B --> B2[POST /api/auth/register]
    B --> B3[POST /api/auth/logout]
    
    C --> C1[GET /api/products]
    C --> C2[GET /api/products/id]
    
    D --> D1[POST /api/ai/ask]
    
    E --> E1[GET /api/chat/history]
    
    style B fill:#ffebee
    style C fill:#e3f2fd
    style D fill:#f3e5f5
    style E fill:#e8f5e9
\`\`\`

---

## 5. Database Schema

\`\`\`mermaid
erDiagram
    USER ||--o{ CHAT_MESSAGE : creates
    LOAN_PRODUCT ||--o{ CHAT_MESSAGE : "discussed in"
    
    USER {
        string id PK
        string email UK
        string password
        string displayName
        datetime createdAt
        datetime updatedAt
    }
    
    LOAN_PRODUCT {
        string id PK
        string name
        string bank
        enum type
        float rateAPR
        float minIncome
        int minCreditScore
        int tenureMinMonths
        int tenureMaxMonths
        float processingFeePct
        boolean prepaymentAllowed
        string disbursalSpeed
        string docsLevel
        string summary
        json features
        json faq
        json terms
        datetime createdAt
        datetime updatedAt
    }
    
    CHAT_MESSAGE {
        string id PK
        string userId FK
        string productId FK
        enum role
        string content
        datetime createdAt
    }
\`\`\`

---

## 6. Authentication & Middleware Flow

\`\`\`mermaid
flowchart TD
    A[Incoming Request] --> B{Check Path}
    B -->|Public Route| C[Allow Access]
    B -->|Protected Route| D{Has Token?}
    B -->|API Route| D
    
    D -->|No Token| E[Redirect to /login]
    D -->|Has Token| F{Verify JWT}
    
    F -->|Invalid| E
    F -->|Valid| G[Extract User Context]
    
    G --> H[Add x-user-id Header]
    H --> I[Add x-user-email Header]
    I --> J[Pass to Route Handler]
    
    J --> K[Execute Business Logic]
    K --> L[Return Response]
    
    style E fill:#ffcdd2
    style C fill:#c8e6c9
    style L fill:#c8e6c9
\`\`\`

---

## 7. AI Chat Integration Architecture

\`\`\`mermaid
graph TB
    A[User Question] --> B[Chat Drawer Component]
    B --> C[POST /api/ai/ask]
    
    C --> D[Validate Request with Zod]
    D --> E[Fetch Product from DB]
    E --> F[Build Context Prompt]
    
    F --> G[Product Name]
    F --> H[Product Details]
    F --> I[FAQs]
    F --> J[History Messages]
    
    G --> K[Gemini API]
    H --> K
    I --> K
    J --> K
    
    K --> L[Generate Response]
    L --> M{Response Type}
    
    M -->|In Scope| N[Save to DB]
    M -->|Out of Scope| O[Polite Decline]
    
    N --> P[Return to Frontend]
    O --> P
    
    P --> Q[Display in Chat]
    Q --> R[Scroll to Bottom]
    
    style K fill:#fff9c4
    style N fill:#c8e6c9
    style O fill:#ffccbc
\`\`\`

---

## 8. Badge Generation Logic Flow

\`\`\`mermaid
flowchart TD
    A[Product Data] --> B[Badge Generator Function]
    
    B --> C{APR <= 7.5%?}
    C -->|Yes| D[Add 'Low APR' Badge]
    C -->|No| E{Check Next Rule}
    
    E --> F{Prepayment Allowed?}
    F -->|Yes| G[Add 'No Prepayment' Badge]
    
    E --> H{Disbursal Speed = 'fast'?}
    H -->|Yes| I[Add 'Fast Disbursal' Badge]
    
    E --> J{Tenure Range >= 48?}
    J -->|Yes| K[Add 'Flexible Tenure' Badge]
    
    E --> L{Docs Level = 'minimal'?}
    L -->|Yes| M[Add 'Low Docs' Badge]
    
    E --> N{Min Income >= 5L?}
    N -->|Yes| O[Add 'Salary Eligible' Badge]
    
    E --> P{Credit Score >= 700?}
    P -->|Yes| Q[Add 'Credit Score' Badge]
    
    E --> R{Processing Fee <= 0.5%?}
    R -->|Yes| S[Add 'Limited Offer' Badge]
    
    D --> T[Collect All Badges]
    G --> T
    I --> T
    K --> T
    M --> T
    O --> T
    Q --> T
    S --> T
    
    T --> U[Return Top 3-4 Badges]
    U --> V[Display on Product Card]
    
    style D fill:#c8e6c9
    style G fill:#c8e6c9
    style I fill:#c8e6c9
    style K fill:#c8e6c9
    style M fill:#c8e6c9
    style O fill:#c8e6c9
    style Q fill:#c8e6c9
    style S fill:#ffccbc
\`\`\`

---

## 9. Technology Stack Breakdown

\`\`\`mermaid
mindmap
  root((Loan Dashboard))
    Frontend
      Next.js 14+
        App Router
        Server Components
        Client Components
      React 19
      TypeScript
        Strict Mode
        No 'any' Types
        Zod Validation
      shadcn/ui
        Tailwind CSS
        Radix UI
        Components
    Backend
      Next.js API Routes
        Route Handlers
        Edge Runtime
        Middleware
      Prisma ORM
        PostgreSQL Adapter
        Type Safety
        Migrations
      Authentication
        JWT Tokens
        HTTP-only Cookies
        bcryptjs Hashing
    External Services
      PostgreSQL Database
        Neon Serverless
        Connection Pooling
      Google Gemini AI
        gemini-2.5-flash
        Context Aware
        Rate Limited
    Development
      TypeScript
      ESLint
      Prettier
      Git Version Control
\`\`\`

---

## 10. Deployment Architecture

\`\`\`mermaid
graph TB
    subgraph "Development"
        A[Local Dev Server]
        B[localhost:3000]
    end
    
    subgraph "Git Repository"
        C[GitHub Repo]
        D[Main Branch]
        E[Feature Branches]
    end
    
    subgraph "CI/CD Pipeline"
        F[Vercel/Amplify]
        G[Build Process]
        H[Type Check]
        I[Lint Check]
        J[Build Output]
    end
    
    subgraph "Production"
        K[Vercel Edge Network]
        L[CDN Distribution]
        M[Serverless Functions]
        N[Environment Variables]
    end
    
    subgraph "Database"
        O[Neon PostgreSQL]
        P[Connection Pooling]
        Q[Auto-scaling]
    end
    
    subgraph "External APIs"
        R[Gemini AI API]
        S[Rate Limiting]
    end
    
    A --> C
    C --> D
    C --> E
    D --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J --> K
    K --> L
    K --> M
    M --> N
    M --> O
    O --> P
    P --> Q
    M --> R
    R --> S
    
    style K fill:#4caf50
    style O fill:#2196f3
    style R fill:#ff9800
\`\`\`

---

## Key Architectural Decisions

### 1. **Next.js App Router**
- **Why**: Modern routing with built-in SSR and streaming
- **Benefit**: Better performance and SEO

### 2. **Prisma with Custom Output**
- **Why**: Type-safe database access with custom generated client location
- **Benefit**: Clean imports and better type inference

### 3. **PostgreSQL Adapter**
- **Why**: Direct database connection over Neon serverless
- **Benefit**: More reliable connections for seeding and development

### 4. **JWT in HTTP-only Cookies**
- **Why**: More secure than localStorage
- **Benefit**: Protected from XSS attacks

### 5. **Middleware-based Auth**
- **Why**: Centralized authentication logic
- **Benefit**: Consistent protection across all routes

### 6. **Zod Validation**
- **Why**: Runtime type validation
- **Benefit**: Type safety at API boundaries

### 7. **Gemini AI Context Injection**
- **Why**: Grounded responses specific to products
- **Benefit**: Accurate, relevant answers without hallucination

### 8. **Chat Persistence in Database**
- **Why**: Long-term storage and cross-session access
- **Benefit**: Resume conversations anytime

---

## Performance Optimizations

1. **Database Connection Pooling**: Reuse connections with pg adapter
2. **Middleware Caching**: Global Prisma client instance
3. **Component Code Splitting**: Lazy loading with dynamic imports
4. **Image Optimization**: Next.js automatic image optimization
5. **Edge Runtime**: Faster API responses with edge functions

---

## Security Measures

1. **JWT Expiration**: 7-day token validity
2. **Password Hashing**: bcryptjs with salt rounds
3. **HTTP-only Cookies**: Token not accessible via JavaScript
4. **Input Validation**: Zod schemas on all API endpoints
5. **SQL Injection Protection**: Prisma parameterized queries
6. **Rate Limiting**: Gemini API quota management
7. **CORS Configuration**: Restricted origins in production

---

## Scalability Considerations

1. **Stateless Architecture**: No server-side session storage
2. **Horizontal Scaling**: Multiple Vercel edge nodes
3. **Database Pooling**: Handle concurrent connections
4. **Caching Strategy**: Static generation where possible
5. **CDN Distribution**: Static assets on edge network

---

This architecture provides a solid foundation for a production-ready loan dashboard application with excellent performance, security, and maintainability.
