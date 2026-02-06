# 🚌 Public Bus Tracker

A comprehensive real-time public transportation tracking system with admin dashboard, REST API, and mobile application. Track buses in real-time, manage routes, stops, and service providers all in one platform.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Features](#features)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Project Overview

Public Bus Tracker is a full-stack application that enables:

- **Real-time Bus Tracking**: Monitor bus locations in real-time on an interactive map
- **Route Management**: Create and manage bus routes and stops
- **Service Provider Management**: Handle multiple service providers
- **Admin Dashboard**: Comprehensive dashboard for system management and monitoring
- **Mobile Access**: Native mobile app for passengers and drivers
- **Bus Verification**: Approve and manage bus registrations

## 🏗️ Architecture

The project is structured as a monorepo with three main components:

```
vehicle-tracker/
├── public-bus-tracker-admin-master/    # React Admin Dashboard
├── public-bus-tracker-backend-master/  # Node.js/Express API Server
└── PublicBusTracker-master/            # React Native Mobile App
```

### Component Relationships

```
┌─────────────────────┐
│   Mobile App        │
│  (React Native)     │
└──────────┬──────────┘
           │
           ▼
┌──────────────────────────┐         ┌──────────────────────┐
│   REST API               │◄────────┤ Admin Dashboard      │
│  (Node.js/Express)       │         │   (React)            │
│                          │         └──────────────────────┘
│ ┌──────────────────────┐ │
│ │   MongoDB Database   │ │
│ └──────────────────────┘ │
└──────────────────────────┘
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **File Upload**: Multer
- **Validation**: express-validator
- **Utilities**: Axios, CORS

### Admin Dashboard
- **UI Framework**: React 16
- **CSS**: Styled Components, Bootstrap 4
- **Maps**: Leaflet, React-Leaflet
- **Routing**: React Router DOM
- **Forms**: Formik, Yup
- **Icons**: React Icons
- **HTTP Client**: Axios

### Mobile App
- **Framework**: React Native (Expo)
- **Navigation**: React Navigation
- **Maps**: React Native Maps
- **Forms**: Formik
- **Storage**: Async Storage, Expo Secure Store
- **Location**: Expo Location
- **UI**: React Native Elements, React Native Paper
- **JWT Decoding**: jwt-decode

## 📁 Project Structure

### Backend Structure
```
public-bus-tracker-backend-master/
├── config/                    # Configuration files
├── src/
│   ├── app.js                # Express app setup
│   ├── controllers/          # Request handlers
│   ├── models/               # MongoDB schemas
│   ├── routes/               # API endpoints
│   ├── middlewares/          # Custom middleware & validators
│   ├── helpers/              # Utility functions
│   ├── error/                # Error handling
│   ├── mongoose/             # Database connection
│   └── api/                  # External API integrations
└── uploads/                  # File storage
```

### Admin Dashboard Structure
```
public-bus-tracker-admin-master/
├── src/
│   ├── App.js               # Root component
│   ├── Routes.js            # Route configuration
│   ├── components/          # React components
│   │   ├── Bus.jsx
│   │   ├── BusRoute.jsx
│   │   ├── BusStop.jsx
│   │   ├── ServiceProvider.jsx
│   │   └── ...
│   ├── context/             # React Context for state management
│   ├── style/               # Styling
│   └── assests/             # Images and static files
└── public/                  # Static files
```

### Mobile App Structure
```
PublicBusTracker-master/
├── app/
│   ├── api/                 # API service calls
│   ├── components/          # React Native components
│   ├── screens/             # Screen components
│   ├── navigation/          # Navigation configuration
│   ├── context/             # State management
│   └── config/              # App configuration
└── app.json                 # Expo configuration
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v12 or higher)
- **Yarn** package manager
- **MongoDB** (local or cloud instance)
- **Expo CLI** (for mobile app)
- **Git**

### Installation

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd vehicle-tracker
```

#### 2. Backend Setup

```bash
cd public-bus-tracker-backend-master

# Install dependencies
yarn install

# Create nodemon.json in the project root (required for development)
# {
#   "env": {
#     "NODE_ENV": "development"
#   }
# }
```

#### 3. Admin Dashboard Setup

```bash
cd ../public-bus-tracker-admin-master

# Install dependencies
yarn install
```

#### 4. Mobile App Setup

```bash
cd ../PublicBusTracker-master

# Install dependencies
yarn install

# Install Expo CLI globally (if not already installed)
npm install -g expo-cli
```

## ⚙️ Configuration

### Backend Configuration

Create configuration files in `config/` directory:

**config/default.json**
```json
{
  "mongoUrl": "mongodb://localhost:27017/public-bus-tracker",
  "jwtSecret": "your-secret-key",
  "jwtExpiry": "7d",
  "port": 5000
}
```

**config/custom-environment-variables.json**
```json
{
  "mongoUrl": "MONGO_URL",
  "jwtSecret": "JWT_SECRET",
  "port": "PORT"
}
```

### Environment Variables

Create a `.env` file in the backend directory:

```env
NODE_ENV=development
MONGO_URL=mongodb://localhost:27017/public-bus-tracker
JWT_SECRET=your-secret-key
PORT=5000
```

## 🏃 Running the Application

### Start Backend Server

```bash
cd public-bus-tracker-backend-master
yarn start
```

Server will run at `http://localhost:5000`

### Start Admin Dashboard

```bash
cd public-bus-tracker-admin-master
yarn start
```

Dashboard will open at `http://localhost:3000`

### Start Mobile App

```bash
cd PublicBusTracker-master
yarn start
```

Choose your target:
- Press `a` for Android
- Press `i` for iOS
- Press `w` for Web

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
- **Public Endpoints**: No authentication required
- **Admin Endpoints**: Requires JWT token with ADMIN role
- **User Endpoints**: Requires JWT token

### Core Endpoints

#### Service Providers
```
GET    /serviceprovider         # List all service providers
GET    /serviceprovider/:id     # Get specific provider
POST   /serviceprovider         # Create new provider (Admin)
DELETE /serviceprovider/:id     # Delete provider (Admin)
```

#### Buses
```
GET    /bus                     # List all verified buses
GET    /bus/active              # List active buses
GET    /bus/:id                 # Get specific bus
GET    /bus/serviceprovider/:id # Get buses by provider
GET    /bus/busroute/:id        # Get buses by route
POST   /bus                     # Register new bus
PATCH  /bus/updatelocation      # Update bus location (Bus User)
PATCH  /bus/toggleactive        # Toggle bus active status
DELETE /bus/:id                 # Delete bus (Admin)
```

#### Bus Routes
```
GET    /busroute                # List all routes
GET    /busroute/:id            # Get specific route
POST   /busroute                # Create new route (Admin)
```

#### Bus Stops
```
GET    /busstop                 # List all stops
GET    /busstop/:id             # Get specific stop
POST   /busstop                 # Create new stop (Admin)
```

For detailed endpoint specifications, refer to the backend README.

## ✨ Features

### User Roles
- **Admin**: Full system access, user management, verification
- **Service Provider**: Manage their buses and routes
- **Bus Driver**: Update bus location, toggle active status
- **Passenger**: Track buses and view routes

### Core Features

#### Real-time Tracking
- Live bus location updates
- Interactive map with marker clustering
- Route visualization

#### Bus Management
- Bus registration and verification workflow
- Service provider assignments
- Active/inactive status management
- Location tracking and history

#### Route & Stop Management
- Create and manage bus routes
- Define bus stops with coordinates
- Distance calculation between stops
- Route optimization

#### Admin Dashboard
- System-wide monitoring
- User and bus management
- Verification workflows
- Analytics and reporting

#### Mobile App
- Passenger-friendly interface
- Real-time bus tracking
- Route search and filtering
- Push notifications for updates
- Offline mode support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 📞 Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.

---

**Happy Tracking!** 🚌
