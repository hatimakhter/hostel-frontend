# HostelHub — Smart Hostel Management System (Frontend)

<p align="center">
  <img src="./public/screenshots/hero.jpg" alt="HostelHub Hero Section" width="100%" />
</p>

A modern, dark-themed residential hostel management portal built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. It connects seamlessly with the **Java Spring Boot + MySQL + HS512 JWT** backend (`localhost:8085`) to deliver merit-based room allotment, role-based dashboards, mess dining management, digital gate passes, and maintenance tracking.

---

## Live Application Screenshots

### 1. Public Campus Portal (`/`)
| Hero & Key Highlights | Academic Year Room Tiers |
| :---: | :---: |
| <img src="./public/screenshots/hero.jpg" alt="Hero Section" width="420" /> | <img src="./public/screenshots/room-tiers.jpg" alt="Room Tiers" width="420" /> |

| Mess & Weekly Rotating Menu | Hostel Facilities Grid |
| :---: | :---: |
| <img src="./public/screenshots/mess-menu.png" alt="Mess Menu" width="420" /> | <img src="./public/screenshots/facilities.png" alt="Facilities" width="420" /> |

| Hostel Guidelines & Safety Rules |
| :---: |
| <img src="./public/screenshots/guidelines.jpg" alt="Hostel Guidelines" width="600" /> |

### 2. Authentication Portal (`/auth`)
| Unified Role-Based Login | Student Self-Registration |
| :---: | :---: |
| <img src="./public/screenshots/login.jpg" alt="Auth Login" width="420" /> | <img src="./public/screenshots/register.jpg" alt="Student Registration" width="420" /> |

### 3. Role-Based Dashboards
| Student Dashboard (`/student`) | Warden Command Desk (`/warden`) | Admin Control Center (`/admin`) |
| :---: | :---: | :---: |
| <img src="./public/screenshots/student-dashboard.jpg" alt="Student Dashboard" width="280" /> | <img src="./public/screenshots/warden-dashboard.jpg" alt="Warden Dashboard" width="280" /> | <img src="./public/screenshots/admin-dashboard.jpg" alt="Admin Dashboard" width="280" /> |

---

## Campus & Room Interior Previews

| Illuminated Campus Night View | Main Residential Wing |
| :---: | :---: |
| <img src="./public/campus_night.png" alt="Campus Night View" width="420" /> | <img src="./public/hostel_front.png" alt="Hostel Front View" width="420" /> |

| Volleyball Court & Courtyard | Aerial Campus Overview |
| :---: | :---: |
| <img src="./public/hostel_court.png" alt="Volleyball Court" width="420" /> | <img src="./public/campus_aerial.png" alt="Aerial Campus View" width="420" /> |

| 1st & 2nd Year (3-Bed) | 3rd Year (2-Bed) | 4th Year (1-Bed) |
| :---: | :---: | :---: |
| <img src="./public/tirpleRoom.png" alt="Triple Room" width="280" /> | <img src="./public/doubleRoom.png" alt="Double Room" width="280" /> | <img src="./public/singleRoom.png" alt="Single Room" width="280" /> |

---

## Features

### 1. Public Campus Portal (`/`)
- **Interactive Room Tier Showcase:** Switch between **1st & 2nd Year (3-Bed)**, **3rd Year (2-Bed)**, and **4th Year (1-Bed)** rooms with real room interior previews and click-to-zoom lightbox.
- **Mess & Weekly Rotating Menu:** 4-meal daily schedule (Breakfast, Lunch, Evening Snacks, Dinner) and an interactive Monday–Sunday menu explorer.
- **Campus Facilities & Rules:** 9 essential hostel amenities, safety/curfew guidelines, zoomable campus gallery, filterable notice board (`ALL`, `FRESH`, `URGENT`, `UPDATE`), FAQ accordion, and quick support query form.

### 2. Role-Based Authentication Portal (`/auth`)
- Unified split-screen login portal supporting **Student**, **Warden**, and **Admin** roles.
- **Student Self-Registration** with academic year selection, college merit rank, and live eligible room tier preview.
- Password visibility toggle and quick staff demo auto-fill buttons.
- JWT token management via Axios interceptors (`Authorization: Bearer <token>`).

### 3. Student Dashboard (`/student`)
- **Live Allocated Room Card:** Displays allotted Room Number, Block, Floor, assigned Bed Number (`Bed #1` / `#2` / `#3`), and the exact matching room interior photo (`singleRoom.png`, `doubleRoom.png`, or `tirpleRoom.png`).
- **Real Roommates Directory:** Fetches co-residents assigned to the same room from the backend database.
- **Maintenance & Room Requests:** Submit electrical, Wi-Fi, plumbing, furniture, or room swap requests and track live resolution status.
- **Mess & Quality Feedback:** View daily dining timings and submit star ratings/reviews directly to the Warden.
- **Digital Gate Pass:** Apply for home leave/night-out passes and track approval status.
- **Digital Resident ID Pass:** Verified resident pass with registration details, room allocation, and merit rank.

### 4. Warden Command Desk (`/warden`)
- **KPI Summary Strip:** Live bed occupancy percentage, pending gate passes, open maintenance tickets, and average mess rating.
- **Wing & Room Occupancy Inspector:** Visual occupancy progress bars and resident list per room.
- **Gate Pass Approval Queue:** Filter and Approve/Reject student leave requests with guardian contact details.
- **Maintenance Ticket Desk:** Filter (`ALL`, `PENDING`, `RESOLVED`) and resolve student tickets.
- **Night Curfew Roll-Call:** Searchable resident directory to mark daily presence (`PRESENT`, `LEAVE`, `ABSENT`).
- **Mess Supervision:** View live student food quality ratings and reviews.

### 5. Admin Control Center (`/admin`)
- Manage hostel rooms, blocks, and bed capacities.
- Trigger the **Rank-Based Merit Allotment Engine** with one click.
- Manage users (create Warden accounts, activate/deactivate accounts), publish notices, and oversee complaints.

---

## Tech Stack

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **HTTP Client:** Axios (with JWT Interceptor)

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **Spring Boot Backend** running on `http://localhost:8085`
- **MySQL (`hostel-db`)** running via XAMPP / MySQL Server

### Installation & Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd D:\project\hostel-frontend
