# InmoVR - VR Video Real Estate Catalog

## Overview
InmoVR is a modern real estate catalog platform focused on VR video experiences. The application allows users to browse property catalogs and view immersive 360° VR videos of properties. Built with React and Express, it provides a streamlined video-based virtual tour experience for real estate exploration, designed for both desktop and VR headset viewing.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Video Player**: Native HTML5 video with VR support
- **VR Integration**: WebXR API for immersive viewing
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

### VR Video Features
- **360° Videos**: Support for immersive VR video content
- **VR Headset Support**: WebXR integration for VR device compatibility
- **Video Controls**: Custom video player with VR-specific controls
- **Property Thumbnails**: Image previews for catalog browsing
- **Agent Contact**: Integrated contact information for property agents

## Key Components

### State Management Stores
- **useProperty**: Manages selected property and view modes (catalog/video)
- **useAudio**: Controls audio system with mute functionality

### Video Components
- **VRVideoViewer**: Main VR video player modal
- **PropertyCatalog**: Grid-based property browsing with search and filters
- **PropertyCard**: Individual property preview cards with thumbnails
- **VR Controls**: WebXR session management for immersive viewing

### UI Components
- **PropertyCatalog**: Grid-based property browsing with search and filters
- **PropertyCard**: Individual property preview cards
- **NavigationControls**: 3D scene navigation helpers
- **VRControls**: VR mode activation interface

## Data Flow

1. **Property Selection**: User browses catalog and selects a property
2. **Video Loading**: VR video modal opens with property video content
3. **Video Playback**: User controls video playback and can enter VR mode
4. **Agent Contact**: Direct contact options available for interested users
5. **State Management**: Selected property state managed via Zustand

### Property Data Structure
Properties contain metadata including:
- Basic info (title, location, price, type)
- Physical attributes (bedrooms, bathrooms, area)
- VR video URL and thumbnail image
- Feature lists and descriptions
- Agent contact information (name, phone, email)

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

## Recent Changes

### December 26, 2024 - Architecture Transformation
- **Major Change**: Converted from 3D property visualization to VR video catalog
- **Removed**: Three.js, React Three Fiber, 3D models, and related 3D components
- **Added**: VRVideoViewer component for 360° video playback
- **Updated**: Property data structure to include vrVideo URLs and thumbnailImage
- **Enhanced**: PropertyCard with video thumbnails and VR badges
- **Modified**: App.tsx to use modal-based video viewing instead of 3D scene
- **Focus**: Streamlined user experience for VR video property tours

### June 26, 2025 - Initial Setup
- Project foundation established with React, TypeScript, and Express