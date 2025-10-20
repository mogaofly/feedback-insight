# Customer Feedback Dashboard

## Overview

This is a full-stack customer feedback management application built with React on the frontend and Express.js on the backend. The application provides a dashboard interface for viewing, filtering, and analyzing customer feedback across different channels (chat, voice, SMS) with support for both NPS and CSAT scoring systems.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library using the "new-york" style
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for development and building
- **UI Components**: Comprehensive set of accessible components using Radix UI primitives

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon serverless PostgreSQL
- **Session Management**: Connect-pg-simple for PostgreSQL-backed sessions
- **Development**: TSX for TypeScript execution in development

### Data Storage
- **Primary Database**: PostgreSQL hosted on Neon
- **ORM**: Drizzle ORM with automatic type generation
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage class with sample data for development/testing

## Key Components

### Database Schema
The application uses two main tables:
- **feedback**: Stores customer feedback with fields for channel, customer info, message content, scoring (NPS/CSAT), topics, and sentiment analysis
- **users**: Basic user authentication table (currently unused but prepared)

### Frontend Components
- **Dashboard**: Main application view with metrics cards, topic filtering, and feedback list
- **Sidebar**: Navigation component with fixed positioning
- **FeedbackList**: Displays feedback items with channel icons, scoring badges, and search highlighting
- **SidePanel**: Detailed view of selected feedback item
- **TopicFilters**: Interactive topic-based filtering system
- **MetricsCards**: Display key performance indicators

### Backend Services
- **Storage Interface**: Abstraction layer for data access with both database and in-memory implementations
- **API Routes**: RESTful endpoints for feedback retrieval and topic aggregation
- **Vite Integration**: Development server setup with HMR support

## Data Flow

1. **Client Requests**: Frontend makes API calls using TanStack Query for caching and state management
2. **API Layer**: Express.js routes handle requests and delegate to storage layer
3. **Data Access**: Storage layer abstracts database operations using Drizzle ORM
4. **Response Handling**: JSON responses with proper error handling and logging
5. **State Updates**: React Query automatically updates UI when data changes

### Sample Data Structure
The application includes 100+ sample feedback items covering:
- Multiple communication channels (chat, voice, SMS)
- Various topics (checkout, billing, shipping, support, etc.)
- Different scoring types (NPS, CSAT) with realistic score distributions
- Sentiment analysis (positive, neutral, negative)

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React, React DOM, TanStack Query for state management
- **Backend**: Express.js, Node.js with TypeScript support
- **Database**: Drizzle ORM, Neon serverless PostgreSQL driver
- **UI Framework**: Extensive Radix UI component library with Tailwind CSS

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript for type safety across the full stack
- **Development Experience**: Hot module replacement, runtime error overlays
- **Replit Integration**: Specialized plugins for Replit development environment

### Utility Libraries
- **Styling**: class-variance-authority for component variants, clsx for conditional classes
- **Date Handling**: date-fns for date manipulation and formatting
- **Form Management**: React Hook Form with Zod validation (prepared but not actively used)
- **Icons**: Lucide React for consistent iconography

## Deployment Strategy

### Development Environment
- **Local Development**: Vite dev server with Express backend
- **Database**: Neon PostgreSQL with environment-based connection string
- **Hot Reloading**: Full-stack development with automatic restarts

### Production Build
- **Frontend**: Vite builds optimized React application to `dist/public`
- **Backend**: esbuild compiles TypeScript server code to `dist/index.js`
- **Static Assets**: Express serves built frontend assets in production
- **Database Migrations**: Drizzle Kit handles schema migrations via `db:push` command

### Environment Configuration
- **DATABASE_URL**: Required environment variable for PostgreSQL connection
- **Node Environment**: Automatic detection for development vs production behavior
- **Asset Serving**: Conditional setup based on environment for optimal performance

The application follows a modern full-stack architecture with clear separation of concerns, type safety throughout, and optimized development experience while maintaining production readiness.