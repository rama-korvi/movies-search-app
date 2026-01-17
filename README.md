
# 🎬 Movie Search App

A simple **full-stack movie search application** built using **Express.js**, **MongoDB**, and a **vanilla JavaScript frontend**.
This project intentionally focuses on **frontend performance analysis** by rendering large datasets without pagination to demonstrate real-world UI bottlenecks.

---

## 🚀 Features

* 🔍 Search movies by title
* ⚡ Fetch data via Express REST APIs
* 🗄️ MongoDB used as the data source
* 📊 Client-side table rendering
* ↕️ Column sorting (Title, Year)
* 🧪 Frontend performance profiling using Chrome DevTools
* 🧠 Demonstrates performance issues when rendering large datasets

---

## 🏗️ Tech Stack

### Frontend

* HTML
* CSS
* Vanilla JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Local)

---

## 📁 Project Structure

```
movies-search-app/
├── server.js          # Express server & API routes
├── db.js              # MongoDB connection logic
├── package.json
├── public/
│   ├── index.html     # UI
│   ├── index.css      # Styles
│   └── main.js        # Fetch, render, and sort logic
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/<your-username>/movies-search-app.git
cd movies-search-app
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start MongoDB

Make sure MongoDB is running locally:

```bash
mongod
```

### 4️⃣ Start the server

```bash
npm start
```

Server runs at:
👉 **[http://localhost:3000](http://localhost:3000)**

### 5️⃣ Open the app

Open your browser and visit:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🔌 API Endpoints

### 🔍 Search Movies

```
GET /movies/search?q=<movie-name>
```

**Example**

```
/movies/search?q=inception
```

---

## 🧠 Performance Learnings (Core Focus)

This project **intentionally avoids pagination** to observe frontend performance behavior with large datasets.

### Observed issues with large result sets (~4000+ rows):

* Long main-thread blocking tasks
* Expensive layout and repaint operations
* UI lag during sorting and repeated searches
* Reduced FPS during scrolling

### Tools Used

* Chrome DevTools → Performance tab
* DOM node count inspection
* Network payload analysis

👉 These findings clearly demonstrate **why pagination, backend sorting, and UI virtualization are essential in production-grade applications**.

---

## ❌ Current Limitations

* Pagination is not implemented
* Sorting is handled on the client side
* Large result sets may cause UI performance degradation
