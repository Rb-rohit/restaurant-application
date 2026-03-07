🚀 Reservation System (Full Stack Web Application)

A Full Stack Reservation System that allows users to submit reservation requests through a modern web interface.
The application includes a React frontend and a Node.js backend API that processes and stores reservation data in a database.

📌 Features

📄 Reservation form for booking requests

🔔 Real-time notifications using toast messages

🔗 API integration between frontend and backend

📱 Responsive user interface

❌ Custom 404 page for invalid routes

✅ Success page after reservation submission

🛡 Backend error handling middleware

🛠 Tech Stack
Frontend

React

Vite

React Router

Axios

React Hot Toast

React Icons

Backend

Node.js

Express.js

MongoDB

Mongoose

Utilities

dotenv

CORS

📂 Project Structure
reservation-system
│
├── backend
│   ├── config
│   ├── database
│   │   └── dbConnection.js
│   ├── routes
│   │   └── reservationRoute.js
│   ├── error
│   │   └── error.js
│   ├── app.js
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   │   ├── Home.jsx
│   │   │   ├── Success.jsx
│   │   │   └── NotFound.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│
└── README.md

📊 Application Architecture
User
 ↓
React Frontend
 ↓
Express Backend API
 ↓
MongoDB Database
📚 What I Learned

Building full-stack web applications

Connecting React frontend with backend APIs

Implementing React routing

Managing backend middleware and error handling

Handling form submission and user feedback

🔮 Future Improvements

Admin dashboard for managing reservations

Email notification for reservation confirmation

Authentication system

Reservation status tracking

👨‍💻 Author

Rohit Bodalkar

GitHub: https://github.com/Rb-rohit
