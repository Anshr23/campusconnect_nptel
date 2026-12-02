# CampusConnect – Event & Club Management Web Application

> **ES-453 Industrial Training Practical Implementation**  
> **Course:** Project Management: Planning, Execution, Evaluation and Control (NPTEL / SWAYAM – IIT Kharagpur)  
> **Instructor:** Prof. Sanjib Chowdhury, VGSoM, IIT Kharagpur  
> **Author:** Ansh Rai (Roll No: 161154802723, Section: AIML-2C)  
> **Faculty Counsellor:** Dr. Neetu Garg, Department of Computer Science & Engineering, MAIT (GGSIPU)

---

## 🌟 Overview

**CampusConnect** is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application designed to solve college event coordination challenges. In typical college environments, event information is scattered across unorganized WhatsApp groups and posters, registrations are tracked in disconnected spreadsheets, and faculty coordinators lack a single audit view of campus activities.

CampusConnect provides an end-to-end digital lifecycle:
1. **Club Admins** propose events with venue bookings and seat capacities.
2. **Faculty Coordinators** review, approve, or reject event proposals with feedback.
3. **Students** discover approved events, register online with real-time seat limits, receive verified admission passes with scannable QR codes, and manage their tickets.
4. **Organizers** check in attendees at venue gates using digital ticket passes.
5. **Real-time Analytics** give the administration high-level insights into participation, club activity, and seat occupancy rates.

---

## 🚀 Quick Start (Run in 1 Step)

The project includes an automatic dual-mode database engine. If MongoDB is running locally, it connects automatically; if not, it automatically engages its built-in persistence engine—**so the project runs instantly without any manual database setup!**

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Python 3**: (optional, for project management numerical scripts)

### Run with the Startup Script:
```bash
cd CampusConnect
./run.sh
```

### Or Run via Standard npm Commands:
```bash
# 1. From root of CampusConnect:
npm start

# The application is live at:
# 👉 http://localhost:5050
```

---

## 👥 Default Demo User Credentials

The application is pre-seeded with all four personas discussed in the training report. You can use the **"Demo Role Switcher"** in the top navigation bar or log in with these credentials:

| Role | Name | Email | Password | Primary Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **Student** | Ansh Rai | `ansh.student@mait.ac.in` | `password123` | Browse events, register, view digital passes with QR, cancel seats |
| **Club Admin** | ACM Club Lead | `acm.admin@mait.ac.in` | `password123` | Propose events, view attendee rosters, gate check-in |
| **Club Admin** | Robotics Lead | `robotics.admin@mait.ac.in` | `password123` | Manage society events, monitor capacity |
| **Faculty Coordinator** | Dr. Neetu Garg | `neetu.faculty@mait.ac.in` | `password123` | Approve/reject events, view campus participation analytics, audit email logs |

---

## 🧪 Automated System & API Testing

Corresponds to **Activity J (System Testing & QA)** from the WBS:

```bash
cd CampusConnect/backend
npm test
```

This automated suite runs 12 comprehensive end-to-end tests:
- ✅ Server health check
- ✅ Student, Club Admin, and Faculty JWT authentication
- ✅ Event listing and category filtering
- ✅ Event proposal workflow (`pending_approval`)
- ✅ Faculty approval pipeline (`approved`)
- ✅ Online registration with capacity limit enforcement
- ✅ Rejection of duplicate registrations
- ✅ Registration cancellation and automatic seat release
- ✅ System participation analytics calculations
- ✅ In-app notification delivery

---

## 📊 Quantitative Project Management Scripts

In accordance with **Chapter 3 & Chapter 4** of the Training Report, the repository includes standalone Python scripts verifying all numerical methods taught in the NPTEL curriculum:

### 1. PERT & CPM Network Scheduling
Calculates expected durations ($t_e = (a + 4m + b)/6$), variances, forward/backward passes, total float, and normal CDF deadline probabilities:
```bash
python3 pm_analysis/pert_cpm.py
```
* **Critical Path:** $A \rightarrow B \rightarrow C \rightarrow E \rightarrow F \rightarrow I \rightarrow J \rightarrow L$ (35 working days)
* **Standard Deviation ($\sigma$):** $1.247$ days
* **Probability of completion within 36 days ($T=36$):** **78.9%**

### 2. Time–Cost Trade-Off (Activity Crashing)
Simulates step-by-step crashing against indirect overhead of ₹1,500/day:
```bash
python3 pm_analysis/crashing.py
```
* **Optimal Project Duration:** **34 working days**
* **Minimum Total Cost:** **₹1,18,200**
* **Manager Decision:** Crash Activity A by 1 day (cost slope ₹800 < daily indirect cost ₹1,500).

### 3. Earned Value Management (EVM) Status at Week 5
Evaluates cost and schedule health at Day 25:
```bash
python3 pm_analysis/evm_analysis.py
```
* **Planned Value (PV):** ₹51,200
* **Earned Value (EV):** ₹47,680
* **Actual Cost (AC):** ₹50,541
* **Schedule Variance (SV):** -₹3,520 ($SPI = 0.93$)
* **Cost Variance (CV):** -₹2,861 ($CPI = 0.94$)
* **Estimate at Completion (EAC):** ₹70,384

---

## 🏛️ System Architecture & Deliverables (WBS Mapping)

```
CampusConnect/
├── backend/
│   ├── src/
│   │   ├── config/db.js               # Auto-switching MongoDB / JSON persistence
│   │   ├── controllers/               # Auth, Event, Registration, Analytics, Notification
│   │   ├── middleware/auth.js         # JWT & role-based access control
│   │   ├── models/                    # DataStore & Mongoose unified schemas
│   │   ├── routes/                    # REST API routes
│   │   ├── utils/                     # Seed generator & transactional email service
│   │   └── server.js                  # Production server & static asset host (Port 5050)
│   ├── tests/                         # Automated system test suite
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/                # Navbar, Footer, EventCard, TicketModal, NotificationBell
│   │   ├── context/AuthContext.jsx    # Session & fast role switcher
│   │   ├── pages/                     # Home, Events, Details, Student, Club, Faculty, PM Hub
│   │   ├── services/api.js            # Fetch API wrapper
│   │   └── index.css                  # Modern responsive design system
│   ├── vite.config.js
│   └── package.json
├── pm_analysis/                       # Quantitative NPTEL analysis scripts
│   ├── pert_cpm.py
│   ├── crashing.py
│   └── evm_analysis.py
├── run.sh                             # One-click execution script
├── Dockerfile                         # Production multi-stage container
└── docker-compose.yml                 # Orchestration with MongoDB
```

---

## 🐳 Docker Deployment

For containerized cloud deployment (Activity K):
```bash
docker-compose up --build
```
Access the application at `http://localhost:5050`.

