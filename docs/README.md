# myabsensi — Employee Attendance System

## Application Demo.


https://github.com/user-attachments/assets/b00fe6d6-712c-47cf-a485-914e511193c9




## Features

### Employee

- Login using employee ID or email.
- Employee dashboard.
- Daily attendance with photo capture and geolocation.
- Attendance history and detail.
- Personal profile.

### HRD

- Attendance dashboard.
- Employee management (CRUD).
- Employee account activation and deactivation.
- Attendance monitoring and detail.
- Personal profile.

## Tech Stack

| Category          | Technology                            |
| ----------------- | ------------------------------------- |
| Frontend          | React, TypeScript, Vite, Tailwind CSS |
| Backend           | NestJS, TypeScript                    |
| Architecture      | API Gateway, TCP Microservices        |
| Database          | MySQL                                 |
| Authentication    | JWT, Passport.js, bcrypt              |
| Camera            | React Webcam                          |
| Maps              | Leaflet, OpenStreetMap                |
| API Documentation | Swagger                               |

## Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd myabsensi
```

### 2. Database Setup

Start MySQL using Laragon and create the database.

```sql
CREATE DATABASE wfh_attendance;
```

### 3. Backend Setup

```bash
cd backend
npm ci
```

Copy the environment configuration.

```powershell
Copy-Item .env.example .env
```

Configure the database credentials, JWT secret, and demo account passwords in `.env`.

Run migrations and seed the database.

```bash
npm run migration:run
npm run seed
```

Start all backend services.

```bash
npm run start:all
```

### 4. Frontend Setup

Open a new terminal from the project root.

```bash
cd frontend
npm ci
```

```powershell
Copy-Item .env.example .env
```

```bash
npm run dev
```

## Notes

- Attendance is limited to one check-in per day.
- Camera and location permissions are required.
- Geolocation is based on the location reported by the employee's device.
- Attendance photos are stored locally and protected by authentication.

## Author

**Yohanes Riangto**
