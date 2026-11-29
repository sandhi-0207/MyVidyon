# MyVidyon – Intelligent Onboarding Platform

## About the Project
MyVidyon is an intelligent student onboarding platform developed as part of a CSE internship project. It helps students register, log in, manage their profiles, and track their onboarding progress.

## Technologies Used
- Next.js
- React
- TypeScript
- Tailwind CSS
- MongoDB
- MongoDB Compass

## Features

### Student Registration
- Student registration form
- Basic input validation
- Registration details stored locally for the frontend demonstration

### Student Login
- Login interface
- Basic form validation

### Dashboard
- Personalized welcome message
- Onboarding status
- Profile completion status

### Student Profile
- Name
- Email
- Phone
- Course
- College

### MongoDB Integration
- MongoDB database connection
- Student profile storage
- Profile update functionality
- API integration using Next.js

## Database Structure

**Database Name:** MyVidyon

**Collection Name:** Students

| Field | Data Type |
|---|---|
| _id | ObjectId |
| name | String |
| email | String |
| phone | String |
| course | String |
| college | String |
| createdAt | Date |

## Database Operations
- Create: Save student profile information.
- Update: Update existing profile information using email.
- Read: Verify stored records through MongoDB Compass.
- Delete: Not implemented.

## Project Structure

```text
myvidyon-app/
├── app/
│   ├── api/
│   │   └── profile/
│   │       └── route.ts
│   ├── dashboard/
│   │   └── profile/
│   ├── login/
│   └── page.tsx
├── lib/
│   └── mongodb.ts
├── .env.local
└── README.md
```

## MongoDB Configuration

Create a `.env.local` file in the project root and add:

```env
MONGODB_URI=mongodb://localhost:27017/MyVidyon
```

Do not upload `.env.local` to GitHub.

## Running the Project

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Configure the MongoDB connection in `.env.local`.
4. Start the development server:

```bash
npm run dev
```

5. Open:

```text
http://localhost:3000
```

## Project Status
The student registration, login interface, dashboard, profile management, and MongoDB profile integration have been implemented.

Authentication is currently a frontend demonstration and is not yet connected to a secure authentication system.

## Developer
Developed as part of a CSE internship project.