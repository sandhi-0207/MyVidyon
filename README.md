# MyVidyon – Intelligent Onboarding Platform

MyVidyon is an intelligent student onboarding platform designed to simplify the student registration and onboarding process.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- MongoDB
- Postman

## Features

- Student Registration
- Student Login UI
- Student Dashboard
- Student Profile Management
- MongoDB Database Integration
- Backend API Integration
- CRUD Operations

## Backend APIs

The project uses Next.js API routes to communicate with MongoDB.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/profile` | Save student profile |
| GET | `/api/profile?email=email` | Fetch student profile |
| PUT | `/api/profile` | Update student profile |
| DELETE | `/api/profile?email=email` | Delete student profile |

## Database

- Database: MyVidyon
- Collection: Students

### Student Fields

- Name
- Email
- Phone
- Course
- College
- CreatedAt

## API Testing

The backend APIs were tested using Postman.

- POST – Create/Save profile
- GET – Retrieve profile
- PUT – Update profile
- DELETE – Delete profile

## Backend Architecture

Frontend → Next.js API Routes → MongoDB → Response → Frontend

## Run Locally

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Configure `.env.local`:

```env
MONGODB_URI=mongodb://localhost:27017/MyVidyon
```

4. Start the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000` in your browser.

## Project Status

Frontend pages, profile management, MongoDB integration, and basic CRUD APIs are implemented.

Authentication security and document verification features can be developed further.