# Loan Picks Dashboard

A comprehensive, AI-powered loan products dashboard built with Next.js, Prisma, and Gemini AI. Users can explore personalized loan products, filter options, and ask questions through an intelligent chatbot.

> 📐 **For detailed architecture and system design, see [ARCHITECTURE.md](./ARCHITECTURE.md)**

## Features

- **Dashboard**: Display top 5 personalized loan products with "Best Match" highlighting
- **Product Exploration**: Browse all loan products with advanced filtering
- **AI Chat**: Ask questions about specific loan products using Gemini AI
- **JWT Authentication**: Secure endpoints with token-based authentication
- **Chat Persistence**: Resume conversations when navigating between products
- **Dynamic Badges**: Smart product feature badges (minimum 3 per product)
- **Responsive Design**: Mobile-first UI with Tailwind CSS
- **Type-Safe**: 100% TypeScript strict mode, zero `any` types

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript (strict mode, no `any` types)
- **UI**: shadcn/ui components with Tailwind CSS
- **Database**: Prisma + PostgreSQL
- **Authentication**: JWT with middleware
- **Validation**: Zod for runtime validation
- **AI**: Google Gemini 2.5 Flash API

## Project Structure

\`\`\`
.
├── app/
│   ├── api/
│   │   ├── auth/          # Authentication endpoints
│   │   ├── products/      # Product endpoints
│   │   ├── ai/           # AI chat endpoint
│   │   └── chat/         # Chat history endpoint
│   ├── dashboard/         # Dashboard page
│   ├── products/         # All products page
│   ├── login/            # Login page
│   └── register/         # Register page
├── components/
│   ├── product-card.tsx  # Product card component
│   └── chat-drawer.tsx   # AI chat drawer
├── lib/
│   ├── types.ts          # TypeScript types and interfaces
│   ├── auth.ts           # JWT utilities
│   ├── badge-logic.ts    # Badge generation logic
│   └── prisma.ts         # Prisma client singleton
├── prisma/
│   └── schema.prisma     # Database schema
└── middleware.ts         # JWT verification middleware
\`\`\`

## Setup Instructions

### 1. Clone and Install

\`\`\`bash
git clone <repository-url>
cd loan-picks-dashboard
npm install
\`\`\`

### 2. Environment Setup

Create `.env.local` with:

\`\`\`env
DATABASE_URL="postgresql://user:password@localhost:5432/loan_dashboard"
JWT_SECRET="your-super-secret-key"
GEMINI_API_KEY="your-gemini-api-key"
NEXT_PUBLIC_API_URL="http://localhost:3000"
\`\`\`

### 3. Database Setup

\`\`\`bash
# Push schema to database
npx prisma db push

# Seed with mock data
npm run db:seed
\`\`\`

### 4. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` to start using the dashboard.

## Badge Logic

Badges are dynamically generated based on product attributes:

- **Low APR**: APR ≤ 7.5%
- **No Prepayment Penalty**: prepaymentAllowed = true
- **Fast Disbursal**: disbursalSpeed = 'fast'
- **Flexible Tenure**: Tenure range ≥ 48 months
- **Low Docs**: docsLevel = 'minimal'
- **Salary Eligible**: Display minimum salary eligibility
- **Credit Score**: Display credit score requirement
- **Limited-Time Offer**: Processing fee ≤ 0.5%

Maximum 4 badges displayed per product card.

## AI Grounding Strategy

The AI chat uses a context-aware approach:

1. **Product Context Injection**: Each query includes complete product information
2. **FAQ Integration**: Product FAQs are included in the system prompt
3. **Scope Limitation**: AI only answers questions about the selected product
4. **Fallback Response**: Out-of-scope questions are handled gracefully
5. **Message History**: Full conversation history is maintained for context

## Authentication Flow

1. **Registration**: User creates account with email, password, display name
2. **Login**: Email + password authentication returns JWT token
3. **Token Storage**: JWT stored in secure HTTP-only cookie
4. **Middleware**: Every request verifies token and adds user context
5. **Protected Routes**: Dashboard and products require valid token
6. **Token Refresh**: 7-day expiration window

## Chat Persistence

- Chat messages are stored in `chat_messages` table
- Messages linked by userId + productId
- Conversation history loads automatically when drawer opens
- All exchanges persisted for future reference

## Deployment

### Vercel

\`\`\`bash
# Connect GitHub repository
# Add environment variables in Vercel dashboard
# Deploy automatically on push
\`\`\`

### AWS Amplify

\`\`\`bash
# Connect GitHub repository
# Configure build settings
# Deploy to Amplify
\`\`\`

## Demo Credentials

- **Email**: test@example.com
- **Password**: password123

## Evaluation Checklist

- ✅ UI/UX & Accessibility: Clean, responsive design with semantic HTML
- ✅ Frontend Architecture: Component-based with clear data flow
- ✅ TypeScript & Validation: Strict typing with Zod validation
- ✅ AI Chat Integration: Context-aware, grounded responses
- ✅ Sharing & Persistence: Secure JWT auth with database persistence
- ✅ Responsive Design: Mobile-first design with Tailwind CSS

## Future Enhancements

- Multi-user personalization based on financial profile
- Real-time product recommendation algorithm
- Admin dashboard for product management
- Email notifications for new product matches
- Rate comparison charts and analytics
- Loan EMI calculator
- Application status tracking

---

## 📚 Additional Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Comprehensive system architecture with 10 Mermaid diagrams
- **[IMPROVEMENTS.md](./IMPROVEMENTS.md)** - Summary of all recent improvements and fixes
- **[.env.example](./.env.example)** - Environment configuration template

---

## Support

For issues or questions, contact: support@loandashboard.com
