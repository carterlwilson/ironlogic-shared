# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with the IronLogic workspace containing multiple applications.

## Workspace Overview

This is the **IronLogic Workspace** - a monorepo containing three interconnected applications:

1. **Client App** (`/client`) - Web dashboard for gym owners and trainers
2. **Mobile App** (`/ironlogic-mobile`) - PWA for gym clients/members  
3. **Server** (`/server`) - Node.js/Express API backend
4. **Shared Types** (`/shared`) - Common TypeScript interfaces

## Quick Start Commands

```bash
# Install all dependencies across workspace
npm run install:all

# Run all apps in development mode
npm run dev

# Run individual apps
npm run dev:client    # Client app on https://client.local:3000
npm run dev:server    # Server on localhost:3000 (default)
npm run dev:shared    # Shared types compilation

# Build all apps
npm run build
```

## Architecture Overview

### Multi-Tenant Fitness Platform
- **Server**: RESTful API with MongoDB, session-based auth, multi-gym support
- **Client**: Next.js admin dashboard for gym management 
- **Mobile**: Next.js PWA for gym member experience
- **Shared**: Common TypeScript types used across all apps

### Authentication Flow
1. All apps authenticate against the server API
2. Session-based authentication with cookies
3. Multi-gym users can switch gym context via API
4. Role-based access: admin/user (system) + owner/trainer/client (gym-level)

## Application Details

### Server (`/server`)
**Tech Stack:** Node.js, Express, TypeScript, MongoDB, Passport.js
**Port:** 3000 (configurable via PORT env var)
**Key Features:**
- Multi-tenant gym management with location support
- Session-based authentication with MongoDB session store
- Role-based authorization (system + gym-level roles)
- RESTful API with consistent response format
- Complex scheduling system with enrollment/capacity limits

**Development Commands:**
```bash
cd server
npm run dev          # Development with hot reload
npm run build        # Compile TypeScript
npm run start        # Production server
npm run create-admin # Create admin user
```

**Environment Variables Required:**
- `MONGODB_URL` - MongoDB connection string
- `SESSION_SECRET` - Session encryption key  
- `CORS_ORIGIN` - Allowed CORS origin
- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 3000)

**Key API Patterns:**
- Gym-scoped: `/api/gyms/:gymId/...`
- Location-scoped: `/api/gyms/:gymId/locations/:locationId/...`
- All responses include `meta.userRole` for UI permissions

### Client App (`/client`) 
**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS, Mantine UI, TanStack Query, Zustand
**Port:** 3000 (HTTPS at https://client.local:3000)
**Key Features:**
- Multi-tenant gym management dashboard
- Role-based UI (owner/trainer views)
- Client management and program assignment
- Schedule management and analytics
- Responsive design with mobile support

**Development Commands:**
```bash
cd client
npm run dev          # Development server (HTTPS)
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint
npm run test         # Jest tests
npm run test:watch   # Jest watch mode
npm run type-check   # TypeScript checking
```

**Key Dependencies:**
- `@ironlogic/shared` - Shared TypeScript types
- `@mantine/core` - UI component library
- `@tanstack/react-query` - Server state management
- `zustand` - Client state management
- `@dnd-kit/*` - Drag and drop functionality

### Mobile App (`/ironlogic-mobile`)
**Tech Stack:** Next.js 15, TypeScript, Mantine UI, PWA capabilities
**Port:** 3001 (HTTPS at https://mobile.local:3001)
**Key Features:**
- Progressive Web App for gym members
- Workout tracking and progress monitoring
- Schedule viewing and class enrollment
- Benchmark/performance tracking
- Offline-capable mobile experience

**Development Commands:**
```bash
cd ironlogic-mobile
npm run dev          # Development server (HTTPS)
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint
```

**PWA Configuration:**
- Service worker enabled in production
- Manifest for app-like experience
- Offline functionality via next-pwa

### Shared Types (`/shared`)
**Tech Stack:** TypeScript
**Purpose:** Common interfaces and types used across all applications

**Development Commands:**
```bash
cd shared
npm run build        # Compile types
npm run dev          # Watch mode compilation
```

## Development Workflow

### Working Across Apps
1. Start individual apps as needed using `npm run dev:client`, `npm run dev:server`, etc.
2. Server must be running for client/mobile apps to function
3. Shared types are automatically linked via `file:../shared` references
4. Use workspace commands for coordinated operations
5. When asked to plan the implementation of a new feature, always read the USER_STORIES.md file for more details on the feature, and write out your implementation plan and questions there.

### Making Changes
1. **API Changes**: Update server routes, then update shared types, then client/mobile
2. **Type Changes**: Update shared package, rebuild, then update consuming apps  
3. **UI Changes**: Work directly in client or mobile apps
4. **Database Changes**: Update Mongoose schemas in server, consider migrations
5. **Always Validate Changes**: After making any code changes, run compilation and type-checking commands to ensure no errors:
   ```bash
   # Check shared types first (other apps depend on this)
   cd shared && npm run build
   
   # Check server compilation
   cd server && npm run build
   
   # Check client type checking and linting
   cd client && npm run type-check
   cd client && npm run lint
   
   # Check mobile app compilation
   cd ironlogic-mobile && npm run build
   ```

### SSL/HTTPS Setup
Both client and mobile apps use HTTPS in development:
- Client: `https://client.local:3000` 
- Mobile: `https://mobile.local:3001`
- Certificates stored in respective `/certificates` directories
- Update `/etc/hosts` if needed:
  ```
  127.0.0.1 client.local
  127.0.0.1 mobile.local
  ```

## Key Implementation Patterns

### API Integration
- All apps use `credentials: 'include'` for session cookies
- Consistent error handling across client/mobile apps
- Role-based UI rendering using `meta.userRole` from API responses
- Gym context switching via `POST /api/auth/select-gym/:gymId`

### State Management
- **Server State**: TanStack Query with caching/synchronization
- **Client State**: Zustand for global state (auth, gym context, UI)
- **Local Storage**: Persist user preferences and offline data

### Security
- Session-based authentication (no JWT tokens)
- Role-based access controls throughout UI
- Secure cookie configuration
- CORS properly configured for cross-origin requests

## Testing

### Client App Testing
```bash
cd client
npm run test         # Run Jest tests
npm run test:watch   # Watch mode
```
- Uses Jest + Testing Library
- Tests located alongside components
- Setup in `jest.config.js` and `jest.setup.js`

### Server Testing
Currently no test suite implemented. When adding tests:
- Consider Jest + Supertest for API testing
- Test authentication flows and authorization
- Test multi-tenant data isolation
- Mock MongoDB for unit tests

## Deployment Considerations

### Environment Variables
Each app requires different environment variables:
- **Server**: MongoDB, sessions, CORS, port
- **Client**: API endpoints, environment flags
- **Mobile**: API endpoints, PWA settings

### Build Order
1. Shared types (`npm run build --workspace=shared`)
2. Server (`npm run build --workspace=server`)
3. Client (`npm run build --workspace=client`)

### Database
- MongoDB required for server
- Connection string via `MONGODB_URL` environment variable
- Docker Compose available for local development

## Troubleshooting

### Common Issues
1. **CORS Errors**: Check server CORS_ORIGIN matches client domains
2. **Session Issues**: Verify cookies are being sent with `credentials: 'include'`
3. **Type Errors**: Rebuild shared package when interfaces change
4. **SSL Issues**: Regenerate certificates if HTTPS fails locally

### Debug Commands
```bash
# Check all workspace dependencies
npm ls --workspaces

# Verify shared types are linked correctly
npm ls @ironlogic/shared --workspace=client
npm ls @ironlogic/shared --workspace=server

# Clean and reinstall if needed
rm -rf node_modules client/node_modules server/node_modules shared/node_modules
npm run install:all
```

## Important Notes

- This workspace uses npm workspaces for dependency management
- Server API must be running for client/mobile functionality
- All apps share common authentication and authorization patterns
- Focus on multi-tenant data isolation and role-based access
- HTTPS is configured for local development across all apps
- Mobile app is a PWA, not a native mobile application