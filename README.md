# TaskFlow - Full Stack Task Management Application

TaskFlow is a comprehensive full-stack task management application built with Spring Boot and React. It features secure user authentication, real-time task updates via WebSockets, and a modern, responsive user interface.

## 🚀 Features

- **User Authentication**: Secure Login and Registration using JWT.
- **Task CRUD**: Create, Read, Update, and Delete tasks.
- **Real-time Updates**: Instant task updates across windows/sessions via WebSockets (STOMP).
- **Modern UI**: Built with React and Tailwind CSS v4 for a premium look and feel.
- **Responsive Design**: Works perfectly on desktops and mobile devices.

## 🛠️ Tech Stack

### Backend
- **Framework**: Spring Boot 3.2.x
- **Security**: Spring Security with JWT (Stateless)
- **Database**: H2 (In-memory for development)
- **Real-time**: Spring WebSocket (STOMP)
- **Utilities**: Lombok, JJWT

### Frontend
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS v4
- **State Management**: React Context API
- **Icons**: Lucide React
- **Forms**: Formik & Yup
- **API Client**: Axios

## ⚙️ Setup Instructions

### Prerequisites
- JDK 17 or higher
- Node.js 18 or higher
- Maven 3.6+

### 1. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`.

### 2. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The frontend will be accessible at `http://localhost:5173`.

## 🧪 Verification

1. Start both servers.
2. Open `http://localhost:5173` in your browser.
3. Register a new account.
4. Login and start managing your tasks!
5. Open a second tab to witness real-time updates as you modify tasks.

---

Built with ❤️ by Antigravity
