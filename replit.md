# InmoVR - 3D Property Visualization Platform

## Overview
InmoVR is a modern real estate visualization platform that combines traditional web technologies with 3D graphics and virtual reality capabilities. The application allows users to browse property catalogs, view detailed 3D models of properties, and explore them in virtual reality environments. Built with React, Three.js, and Express, it provides an immersive experience for property exploration.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **3D Graphics**: React Three Fiber (@react-three/fiber) with Three.js
- **3D Utilities**: @react-three/drei for common 3D components and helpers
- **Post-processing**: @react-three/postprocessing for visual effects
- **State Management**: Zustand for lightweight state management
- **UI Components**: Radix UI primitives with custom styling
- **Styling**: Tailwind CSS for utility-first styling
- **Build Tool**: Vite for fast development and building
- **Animations**: Framer Motion for smooth UI transitions

### Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for REST API
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Database Provider**: Neon (configured but can use any PostgreSQL provider)
- **Session Management**: Express sessions with PostgreSQL store
- **Development**: tsx for TypeScript execution in development

### 3D and VR Features
- **3D Models**: Custom apartment and house models with procedural generation
- **Textures**: Support for various texture formats
- **VR Support**: WebXR integration for immersive experiences
- **GLSL Shaders**: Custom shader support via vite-plugin-glsl
- **Audio**: Spatial audio system for immersive experiences

## Key Components

### State Management Stores
- **useProperty**: Manages selected property and view modes (catalog/3d/vr)
- **useAudio**: Controls audio system with mute functionality
- **useGame**: Handles game-like interactions and phases

### 3D Components
- **Property3DViewer**: Main 3D scene renderer
- **Apartment/House Models**: Procedurally generated property models
- **Room Components**: Individual room rendering with furniture
- **VR Controls**: WebXR session management

### UI Components
- **PropertyCatalog**: Grid-based property browsing with search and filters
- **PropertyCard**: Individual property preview cards
- **NavigationControls**: 3D scene navigation helpers
- **VRControls**: VR mode activation interface

## Data Flow

1. **Property Selection**: User browses catalog and selects a property
2. **3D Rendering**: Property data drives procedural 3D model generation
3. **Interaction**: User can navigate 3D scene with mouse/touch controls
4. **VR Mode**: Optional WebXR session for immersive viewing
5. **State Persistence**: View preferences maintained across sessions

### Property Data Structure
Properties contain metadata including:
- Basic info (title, location, price, type)
- Physical attributes (bedrooms, bathrooms, area)
- 3D coordinates for positioning
- Feature lists and descriptions

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React, React DOM, React Three Fiber
- **3D Graphics**: Three.js, @react-three/drei, @react-three/postprocessing
- **Database**: Drizzle ORM, @neondatabase/serverless
- **UI Framework**: Radix UI components, Tailwind CSS
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Data Fetching**: TanStack Query

### Development Dependencies
- **Build Tools**: Vite, esbuild
- **TypeScript**: Full TypeScript support across frontend and backend
- **Linting**: ESLint configuration
- **Styling**: PostCSS, Autoprefixer

## Deployment Strategy

### Production Build
- **Frontend**: Vite builds optimized static assets
- **Backend**: esbuild bundles Node.js application
- **Assets**: Support for large 3D models and textures
- **Environment**: Configured for Replit deployment with auto-scaling

### Development Environment
- **Hot Reload**: Vite HMR for frontend, tsx for backend
- **Error Handling**: Runtime error overlay for development
- **Port Configuration**: Frontend on 5000, API routes prefixed with /api

### Database Strategy
The application uses Drizzle ORM configured for PostgreSQL, with plans to add database functionality as needed. Current implementation includes:
- User schema definition
- Memory storage implementation for development
- Migration support via drizzle-kit

## User Preferences

Preferred communication style: Simple, everyday language.

## Changelog

Changelog:
- June 26, 2025. Initial setup