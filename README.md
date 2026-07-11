# 💬 Real-Time Chat Application

A full-stack real-time chat application built using **React**, **Node.js**, **Express**, **Socket.IO**, and **MongoDB Atlas**.

The application enables multiple users to exchange messages instantly through WebSockets while storing chat history in MongoDB. Messages remain available after refreshing the page, and every message displays a timestamp.

---

## 📦 Installation

Clone the repository:

```bash
git clone <your-github-repository-url>

cd chat-app
```

---

## 🚀 Features

- Real-time messaging powered by Socket.IO
- Send and receive messages instantly
- Instant message broadcasting to all connected users
- Automatic synchronization across multiple browser windows
- Persistent chat history stored in MongoDB Atlas
- Display message timestamps
- Clean and responsive user interface
- REST APIs for sending and retrieving messages

---

## 🛠 Tech Stack

### Frontend

- React
- Axios
- Socket.IO Client
- CSS

### Backend

- Node.js
- Express.js
- Socket.IO
- Mongoose
- MongoDB Atlas

---

## 📁 Project Structure

```text
chat-app/
│
├── back-end/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── sockets/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
├── front-end/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Backend Setup

```bash
cd back-end

npm install

npm run dev
```

Backend runs on:

```text
http://localhost:3001
```

---

## ⚙️ Frontend Setup

```bash
cd front-end

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 🔑 Environment Variables

Create a `.env` file inside the **back-end** folder.

```env
PORT=3001

MONGO_URI=your_mongodb_connection_string
```

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/messages` | Fetch chat history |
| POST | `/api/messages` | Send a new message |

### Sample Request Body

```json
{
  "username": "Amal",
  "message": "Hello World"
}
```

---

## 🔌 Socket.IO Events

| Event | Description |
|-------|-------------|
| `connection` | Triggered when a user connects |
| `disconnect` | Triggered when a user disconnects |
| `newMessage` | Broadcasts new messages to all connected clients |

---

## 💡 Design Decisions

- Used MongoDB Atlas to store chat messages persistently.
- Used Socket.IO for real-time communication between clients.
- Implemented REST APIs for fetching chat history and sending messages.
- Used React Hooks (`useState` and `useEffect`) for state management.
- Followed an MVC-style folder structure to keep the code organized and maintainable.

---

## 📌 Assumptions

- Users manually enter their username before sending messages.
- Authentication is not implemented.
- All users participate in a single shared chat room.

---

## ✅ Assignment Requirements

- [x] React frontend
- [x] Node.js + Express backend
- [x] REST APIs
- [x] Socket.IO real-time communication
- [x] Persistent chat history
- [x] MongoDB Atlas integration
- [x] Display message timestamps
- [x] Organized project structure
- [x] Error handling for APIs

---

## 🔮 Future Improvements

- User authentication
- Typing indicator
- Online/offline user status
- Message read and delivered status
- Private messaging
- Group chats
- Emoji support
- File and image sharing
- Deploy frontend and backend

---

## 👨‍💻 Author

**Amal Ashok Kumar**