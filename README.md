# Learning Management System (LMS)

A full-stack Learning Management System built with the MERN stack that connects to external database APIs for all data operations.

## Features

- **Authentication & Authorization**: JWT-based auth with role-based access (Student/Teacher)
- **External API Integration**: Fetches all data from external database APIs
- **Student Dashboard**: View and access available courses
- **Teacher Dashboard**: Create and manage courses
- **Course Management**: View course details and materials
- **Responsive Design**: Mobile-friendly interface
- **Security**: Helmet, CORS, rate limiting, and secure token handling

## Tech Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express.js
- **Authentication**: JWT
- **Styling**: CSS3 with responsive design
- **External Integration**: REST APIs

## Project Structure

```
LMS/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── courses.js
│   │   └── users.js
│   ├── services/
│   │   └── externalApi.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CourseDetails.js
│   │   │   ├── Login.js
│   │   │   ├── ProtectedRoute.js
│   │   │   ├── StudentDashboard.js
│   │   │   └── TeacherDashboard.js
│   │   ├── contexts/
│   │   │   └── AuthContext.js
│   │   ├── App.css
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Access to external LMS API

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env` file and configure:

   ```env
   PORT=5000
   JWT_SECRET=your_super_secure_jwt_secret_key_here
   EXTERNAL_API_BASE_URL=https://api.external-lms.com
   EXTERNAL_API_KEY=your_external_api_key_here
   NODE_ENV=development
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Token verification
- `POST /api/auth/logout` - User logout

### Courses

- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `GET /api/courses/:id/materials` - Get course materials
- `POST /api/courses` - Create course (Teachers only)
- `PUT /api/courses/:id` - Update course (Teachers only)

### Users

- `GET /api/users/profile` - Get user profile

## Usage

1. **Login**: Choose your role (Student/Teacher) and enter credentials
2. **Student Dashboard**: View and access available courses
3. **Teacher Dashboard**: Create new courses and manage existing ones
4. **Course Details**: View course information and download materials

## Security Features

- JWT token-based authentication
- Role-based authorization
- Rate limiting
- CORS protection
- Helmet security headers
- Input validation and sanitization

## External API Integration

The application acts as a proxy to external LMS APIs:

- All user data is fetched from external authentication service
- Course data is retrieved from external course management API
- Files and materials are served from external storage

## Environment Variables

| Variable                | Description                          |
| ----------------------- | ------------------------------------ |
| `PORT`                  | Backend server port                  |
| `JWT_SECRET`            | Secret key for JWT signing           |
| `EXTERNAL_API_BASE_URL` | Base URL for external API            |
| `EXTERNAL_API_KEY`      | API key for external service         |
| `NODE_ENV`              | Environment (development/production) |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.
