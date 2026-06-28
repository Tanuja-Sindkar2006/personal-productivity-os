# 🚀 Personal Productivity OS

A modern and interactive productivity management platform built using React. This application helps users organize their daily life by managing tasks, tracking habits, monitoring expenses, planning activities, and viewing productivity insights through a clean dashboard interface.

---
## 📸 Project Output

<p align="center">
  <img src="screenshots/Dashboard.png" width="45%">
  <img src="screenshots/Tasks.png" width="45%">
</p>

<p align="center">
  <img src="screenshots/Habits.png" width="45%">
  <img src="screenshots/Expenses.png" width="45%">
</p>

<p align="center">
  <img src="screenshots/Sync.png" width="45%">
</p>

---

## 🌟 Overview

Personal Productivity OS is designed as an all-in-one personal management system that allows users to:

- Manage daily tasks
- Track habits and streaks
- Monitor expenses
- View productivity statistics
- Organize schedules
- Synchronize data
- Secure access through authentication

---

## ✨ Features

### 🏠 Dashboard
- Productivity overview
- Total tasks count
- Pending tasks count
- Completed tasks count
- Habit statistics
- Expense summary

### ✅ Task Manager
- Create tasks
- View task list
- Delete tasks
- Track task status

### 🔥 Habit Tracker
- Add new habits
- Track streaks
- Monitor consistency

### 💰 Expense Tracker
- Add expenses
- Calculate total spending
- View expense records

### 📅 Planner
- Daily planning
- Weekly scheduling
- Productivity organization

### 🔄 Sync Center
- Simulated cloud synchronization
- Save productivity data

### 🔐 Authentication
- Login page
- Logout functionality
- Protected routes

---

## 🛠️ Tech Stack

### Frontend
- React JS
- React Router DOM
- JavaScript (ES6+)
- HTML5
- CSS3

### Backend
- JSON Server

### React Concepts
- useState
- useEffect
- Props
- Prop Drilling
- Component Reusability

### API Integration
- Fetch API
- CRUD Operations

---

## 📂 Project Structure

```text
personal-productivity-os
│
├── public
│
├── src
│   ├── components
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── Card.jsx
│   │
│   ├── pages
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Tasks.jsx
│   │   ├── Habits.jsx
│   │   ├── Expenses.jsx
│   │   ├── Planner.jsx
│   │   └── Sync.jsx
│   │
│   ├── services
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── routes.jsx
│   ├── main.jsx
│   └── index.css
│
├── db.json
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Clone Repository

```bash
https://github.com/Tanuja-Sindkar2006/personal-productivity-os
```

### Move Into Project

```bash
cd personal-productivity-os
```

### Install Dependencies

```bash
npm install
```

---

## ▶️ Run Frontend

```bash
npm run dev
```

Application runs on:

```text
http://localhost:5173
```

---

## 🗄️ Run Backend

Create a file named:

```text
db.json
```

Start JSON Server:

```bash
npx json-server --watch db.json --port 5000
```

Backend URL:

```text
http://localhost:5000
```

---

## 📊 Sample Database

```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Learn React",
      "status": "pending"
    }
  ],

  "habits": [
    {
      "id": 1,
      "title": "Drink Water",
      "streak": 5
    }
  ],

  "expenses": [
    {
      "id": 1,
      "title": "Food",
      "amount": 250
    }
  ]
}
```

---

---

## 📸 Application Modules

### Dashboard
- Productivity insights
- Quick statistics
- Activity overview

### Tasks
- Create and manage tasks
- Task completion tracking

### Habits
- Habit creation
- Streak management

### Expenses
- Expense logging
- Spending summary

### Planner
- Schedule management
- Daily planning

### Sync
- Data synchronization simulation

---

## 🎯 Learning Objectives

This project demonstrates:

- React Fundamentals
- State Management
- Routing
- Component-Based Architecture
- API Integration
- CRUD Operations
- JSON Server
- Authentication
- Responsive Dashboard Design

---

## 📈 Future Enhancements

- Dark Mode
- Charts and Graphs
- Notifications
- User Profiles
- Firebase Authentication
- Cloud Storage
- AI Productivity Recommendations
- Mobile Responsive Design

---

## 👨‍💻 Developed By

**Tanuja Sindkar**

B.Tech Computer Science & Engineering

---

