<div align="center">

# 🏢 HostelHub — Smart Hostel Management System

**Modern Campus Living, Simplified & Transparent**

[![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Dark_UI-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.2.0-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)](https://spring.io/projects/spring-boot)
[![MySQL](https://img.shields.io/badge/MySQL-hostel--db-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![JWT](https://img.shields.io/badge/Security-HS512_JWT-black?style=for-the-badge&logo=json-web-tokens&logoColor=white)](https://jwt.io/)

<br />

<img src="public/hero.png" alt="HostelHub Hero Banner" width="100%" />

<br />

[**Features**](#-key-features) • [**Screenshots**](#-live-screenshots) • [**Campus Tour**](#-campus--room-previews) • [**Allotment Rules**](#-merit-room-allotment-rules) • [**Setup**](#-getting-started) • [**Credentials**](#-default-demo-credentials)

</div>

---

## 📌 About The Project

**HostelHub** is a full-stack, dark-themed residential hostel management portal designed to eliminate manual paperwork and bring transparency to campus housing. Built with **React + Vite + Tailwind CSS** on the frontend and powered by a **Java Spring Boot + Spring Security (HS512 JWT) + MySQL** backend, it unifies students, wardens, and administrators on one platform.

### Highlights
- **100% Merit-Based Room Allotment** sorted automatically by academic year and college rank
- **Unified Role-Based Portal** for Students, Wardens, and Administrators
- **4-Meal Dining & Weekly Rotating Menu** with live student mess ratings
- **Digital Gate Passes & Night Curfew Roll-Call** for campus safety
- **Real-Time Maintenance Ticket Tracking** from submission to resolution

---

## 📸 Live Screenshots

### 1. Public Campus Portal (`/`)
| Hero Section & Highlights | Academic Year Room Tiers |
| :---: | :---: |
| <img src="public/hero.png" alt="Hero Section" width="420" /> | <img src="public/room-tiers.png" alt="Room Tiers" width="420" /> |

| Mess & Weekly Rotating Menu | Essential Hostel Facilities |
| :---: | :---: |
| <img src="public/mess-menu.png" alt="Mess Menu" width="420" /> | <img src="public/facilities.png" alt="Facilities" width="420" /> |

| Hostel Guidelines & Safety Rules |
| :---: |
| <img src="public/guidelines.png" alt="Hostel Guidelines" width="600" /> |

### 2. Authentication Portal (`/auth`)
| Unified Role-Based Login | Student Self-Registration |
| :---: | :---: |
| <img src="public/login.png" alt="Auth Login" width="420" /> | <img src="public/register.png" alt="Student Registration" width="420" /> |

### 3. Role-Based Dashboards
| Student Dashboard (`/student`) | Warden Command Desk (`/warden`) |
| :---: | :---: |
| <img src="public/student-dashboard.png" alt="Student Dashboard" width="420" /> | <img src="public/warden-dashboard.png" alt="Warden Dashboard" width="420" /> |

| Admin Control Center (`/admin`) | Admin Control Center (Management View) |
| :---: | :---: |
| <img src="public/admin-dashboard.png" alt="Admin Dashboard" width="420" /> | <img src="public/admin-dashboard2.png" alt="Admin Dashboard 2" width="420" /> |

---

## 🏫 Campus & Room Previews

| Illuminated Campus Night View | Main Residential Wing |
| :---: | :---: |
| <img src="public/campus_night.png" alt="Campus Night View" width="420" /> | <img src="public/hostel_front.png" alt="Hostel Front View" width="420" /> |

| Volleyball Court & Courtyard | Aerial Campus Overview |
| :---: | :---: |
| <img src="public/hostel_court.png" alt="Volleyball Court" width="420" /> | <img src="public/campus_aerial.png" alt="Aerial Campus View" width="420" /> |

| 1st & 2nd Year (3-Bed Suite) | 3rd Year (2-Bed Executive) | 4th Year (1-Bed Studio) |
| :---: | :---: | :---: |
| <img src="public/tirpleRoom.png" alt="Triple Occupancy Room" width="280" /> | <img src="public/doubleRoom.png" alt="Double Occupancy Room" width="280" /> | <img src="public/singleRoom.png" alt="Single Occupancy Room" width="280" /> |

---

## ✨ Key Features

<details open>
<summary><b>🎓 Student Portal (<code>/student</code>)</b></summary>

- **Live Allocated Room Card:** Displays allotted Room No, Block, Floor, Bed Number, and the exact matching room interior preview.
- **Roommates Directory:** Automatically fetches and lists co-residents sharing the same room.
- **Maintenance Tickets:** Submit electrical, Wi-Fi, plumbing, or room swap requests and track real-time resolution status.
- **Mess & Quality Feedback:** Check daily 4-meal timings and submit ratings/reviews directly to the Warden.
- **Digital Gate Pass:** Apply for home leave or night-out passes and track approval status.
- **Digital Resident ID Card:** Verified resident pass with registration number, branch, year, and merit rank.
</details>

<details>
<summary><b>🛡️ Warden Command Desk (<code>/warden</code>)</b></summary>

- **Live KPI Summary:** Bed occupancy percentage, pending gate passes, open tickets, and average mess rating.
- **Wing & Room Occupancy Inspector:** Visual progress bars showing occupied vs. vacant beds in every room.
- **Gate Pass Approval Queue:** Approve or reject student leave requests with guardian contact details.
- **Maintenance Ticket Desk:** Filter (`ALL`, `PENDING`, `RESOLVED`) and resolve student issues.
- **Night Curfew Roll-Call:** Searchable resident list to mark daily presence (`PRESENT`, `LEAVE`, `ABSENT`).
- **Mess Supervision:** Monitor student food quality ratings and reviews.
</details>

<details>
<summary><b>👑 Admin Control Center (<code>/admin</code>)</b></summary>

- **Room Inventory Management:** Add and manage hostel rooms across blocks and bed capacities.
- **One-Click Merit Allotment Engine:** Runs automated room allocation sorted strictly by academic year and college merit rank.
- **User & Warden Management:** Create Warden accounts and manage student access.
- **Notice Board:** Publish announcements with priority tags (`FRESH`, `URGENT`, `UPDATE`).
</details>

---

## 🧮 Merit Room Allotment Rules

| Academic Year | Room Tier | Capacity | Allocation Priority |
| :--- | :--- | :---: | :--- |
| **1st & 2nd Year** | Triple Occupancy Suite | 3 Beds / Room | Ascending College Rank (`#1` first) |
| **3rd Year** | Double Occupancy Executive | 2 Beds / Room | Ascending College Rank (`#1` first) |
| **4th Year** | Single Occupancy Studio | 1 Bed / Room | Ascending College Rank (`#1` first) |

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS, Framer Motion, Lucide React, Axios |
| **Backend** | Java, Spring Boot 4.2.0, Spring Security, HS512 JWT (`jjwt 0.12.6`), Spring Data JPA |
| **Database** | MySQL (`hostel-db` on port `3306`) |
| **Dev Tools** | VS Code, Spring Tool Suite (STS), Postman, phpMyAdmin |

---

## 📂 Project Structure

```text
hostel-frontend/
├── public/
├── src/
│   ├── api/
│   │   └── axiosClient.js        # Axios instance with JWT interceptor
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx    # Role-based route guard
│   ├── context/
│   │   └── AuthContext.jsx       # Global auth state & token handling
│   ├── pages/
│   │   ├── AdminDashboard.jsx
│   │   ├── AuthPortal.jsx
│   │   ├── Home.jsx
│   │   ├── StudentDashboard.jsx
│   │   └── WardenDashboard.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
