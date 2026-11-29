# MyVidyon – API Documentation

## Project
MyVidyon – Intelligent Onboarding Platform

## Backend Technology
- Next.js API Routes
- TypeScript
- MongoDB
- Postman

## Base URL
http://localhost:3000/api/profile

## 1. POST – Save Student Profile

**Endpoint:** `/api/profile`

**Method:** POST

**Purpose:** Saves a student's profile into the MongoDB database. If the email already exists, the profile is updated.

**Request Body:**
```json
{
  "name": "Student Name",
  "email": "student@gmail.com",
  "phone": "9876543210",
  "course": "Computer Science",
  "college": "ABC College"
}
```

**Response:** Profile saved successfully!

## 2. GET – Fetch Student Profile

**Endpoint:** `/api/profile?email=student@gmail.com`

**Method:** GET

**Purpose:** Retrieves student profile information using email.

**Response:** Student profile data in JSON format.

## 3. PUT – Update Student Profile

**Endpoint:** `/api/profile`

**Method:** PUT

**Purpose:** Updates an existing student's profile.

**Request Body:**
```json
{
  "email": "student@gmail.com",
  "name": "Updated Student",
  "phone": "9876543210",
  "course": "Computer Science",
  "college": "ABC College"
}
```

**Response:** Profile updated successfully!

## 4. DELETE – Delete Student Profile

**Endpoint:** `/api/profile?email=student@gmail.com`

**Method:** DELETE

**Purpose:** Deletes a student record from MongoDB using email.

**Response:** Student deleted successfully!

## Database

**Database Name:** MyVidyon

**Collection Name:** Students

### Fields
- name – String
- email – String
- phone – String
- course – String
- college – String
- createdAt – Date

## API Testing

All four API methods were tested using Postman.

- POST – Profile save
- GET – Profile fetch
- PUT – Profile update
- DELETE – Profile deletion

## Backend Flow

Frontend → Next.js API → MongoDB → API Response → Frontend

## Conclusion

The MyVidyon backend supports basic CRUD operations using Next.js API routes and MongoDB. APIs were tested using Postman to verify the functionality.