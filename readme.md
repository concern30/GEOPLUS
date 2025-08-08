# 📍 Real-Time Location Tracker

A simple **real-time location tracking** application named GEOPLUS built with **Node.js**, **Express**, **Socket.io**, and **Leaflet.js**.  
It allows multiple users to share and view each other’s live locations on an interactive map in real time.

---

## 🚀 Features
- 🌍 Live location updates using **HTML5 Geolocation API**.
- 🔄 Real-time communication via **Socket.io**.
- 🗺️ Interactive map powered by **Leaflet.js** and OpenStreetMap tiles.
- 👥 Multiple users can join and see each other’s movements instantly.
- ⚡ Lightweight and easy to deploy.

---

## 🛠 Tech Stack
- **Backend**: Node.js, Express, Socket.io
- **Frontend**: HTML, CSS, JavaScript, EJS (view engine)
- **Map Library**: Leaflet.js
- **Others**: OpenStreetMap API for tiles

---

## 📂 Project Structure
your-project/
├─ public/ # Static files (CSS, JS, images)
│ ├─ js/ # Client-side JavaScript
│ └─ css/ # Stylesheets
├─ views/ # EJS templates
│ └─ index.ejs
├─ server.js # Express + Socket.io backend
├─ package.json # Project metadata & dependencies
└─ README.md # Documentation


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/GEOPLUS.git
cd GEOPLUS

2️⃣ Install dependencies
npm install
3️⃣ Run the server

node server.js
The server will start on:

http://localhost:3000