# Product Management Frontend

A modern, scalable product management frontend application built with React, TypeScript, and Vite. This application features a comprehensive UI for managing products with mock API support and in-memory data storage.

## 🚀 Features

### Core Functionality

- **Product Management**: Full CRUD operations for products (Create, Read, Update, Delete)
- **URL-based Pagination**: Scalable pagination using URL query parameters (limit, offset, page)
- **Mock API Integration**: Simulated API responses with in-memory data storage
- **Form Handling**: Robust form validation and submission with React Hook Form and Zod

### Technical Features

- **Type Safety**: Full TypeScript support with strict type checking
- **Component Library**: Built with **shadcn/ui** for consistent, accessible components
- **State Management**: TanStack React Query for efficient server state management
- **Routing**: React Router DOM v7 for client-side routing
- **Styling**: Tailwind CSS v4 with CSS animations
- **Code Quality**: ESLint and Prettier for code formatting and linting
- **Error Handling**: Comprehensive error boundary implementation


---

## 🏗️ Brief Architectural Decisions / Trade-offs

- **Feature-based architecture**: Modules are organized by feature (items, api, hooks, schemas, pages, etc.) to improve scalability, maintainability, and team collaboration.
- **Mock API with in-memory storage**: Simplifies development and focuses on frontend architecture and UX. Data persists only during the session.
- **React Query for server state**: Efficient caching and data fetching without introducing complex global state.
- **URL-based pagination**: Pagination state stored in URL query parameters for shareable/bookmarkable views, trading slight complexity for better UX.
- **Type safety over speed**: Full TypeScript + Zod schemas for runtime and compile-time type safety, trading some initial development speed for reliability.
- **shadcn/ui + Tailwind CSS**: Provides accessible, composable UI components while maintaining flexibility in styling.

---

## 🛠️ Tech Stack

### Core Dependencies

- **React 19** - UI Library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework

### UI & Components

- **shadcn/ui** - Accessible component library
- **Radix UI** - Primitives for building UI components
- **Lucide React** - Icon library
- **Class Variance Authority** - Type-safe class name utilities

### State & Data

- **TanStack React Query** - Server state management
- **React Hook Form** - Form handling
- **Zod** - Schema validation

### Developer Experience

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📁 Project Structure

```
product-management/
├── src/
│   ├── app/                 # Application providers and routing
│   │   ├── providers/       # Global providers (App, Routes)
│   ├── assets/             # Static assets (images, fonts)
│   ├── components/         # Reusable components
│   │   ├── common/         # Shared components
│   │   │   ├── feedback/   # Toast, loading states
│   │   │   ├── layout/     # Layout components
│   │   │   └── ui/         # Base UI components
│   ├── data/              # Mock data and constants
│   ├── error-boundary/    # Error handling components
│   └── features/          # Feature-based modules
│       ├── items/         # Product management feature
│       │   ├── api/       # API calls and configurations
│       │   ├── components/# Feature-specific components
│       │   ├── hooks/     # Custom React hooks
│       │   ├── lib/       # Feature utilities
│       │   ├── pages/     # Feature pages
│       │   ├── routes/    # Feature routes
│       │   ├── schemas/   # Validation schemas
│       │   └── types/     # TypeScript types
├── public/                # Public assets
└── configuration files    # ESLint, Prettier, Tailwind, etc.
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository

```bash
git clone git@github.com:suman7802/product-management.git
cd product-management
```

2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Start the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier

## 🔧 Configuration

### Environment Setup

No environment variables are required for the mock API setup. The application uses in-memory storage.

### Adding New Components with shadcn/ui

```bash
npx shadcn add <component-name>
```

### Mock API

The application uses a simulated API with in-memory data storage. All data is stored in RAM and persists only during the current session.

## 🎯 Key Implementation Details

### URL Query Parameters

The application supports pagination through URL parameters:

- `limit`: Number of items per page
- `offset`: Starting position
- `page`: Page number (calculated from limit and offset)

Example: `/products?limit=10&offset=20`

### Form Validation

- Uses **Zod** for schema validation
- **React Hook Form** for form state management
- **@hookform/resolvers** for Zod integration

### Styling Approach

- Utility-first CSS with Tailwind
- Component variants using `class-variance-authority`
- CSS merging with `tailwind-merge` and `clsx`

## 📱 Features in Detail

### Product Management

1. **Add Product**: Modal/form for creating new products
2. **Edit Product**: Inline or modal editing of existing products
3. **Delete Product**: With confirmation dialog
4. **Product List**: Paginated view with search/filter capabilities

### Scalability Features

- URL-based state for shareable views
- Efficient data fetching with React Query
- Component-based architecture for easy feature addition
- Type-safe throughout the application

## 📦 Build & Deployment

### Production Build

```bash
npm run build
```

The build output will be in the `dist` directory, ready for deployment to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

### Deployment Considerations

1. The mock API only works in development/browser context
2. For production, replace mock API with real backend endpoints
3. Update API configuration in feature/api directories

## 🤝 Contributing

1. Follow the established project structure
2. Use TypeScript for all new code
3. Format code: `npm run format`
4. Create feature-based modules in the `src/features` directory

## 📄 License

This project is for demonstration purposes. Adjust license as needed for production use.

---

**Note**: This is a frontend-only application with mock API. For production use, connect to a real backend API by updating the API configuration in the feature modules This is created for demonstration purposes.
