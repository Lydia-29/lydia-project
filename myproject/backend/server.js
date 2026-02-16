const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http'); 
const { Server } = require('socket.io'); 
const eventRoutes = require('./routes/eventRoutes');

const app = express();

// 1. Middleware
app.use(cors());
app.use(express.json());

// 2. Create HTTP Server
const server = http.createServer(app);

// 3. Initialize Socket.io
const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

// 4. Database Connection
mongoose.connect('mongodb://127.0.0.1:27017/placement_db')
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch(err => console.log("❌ MongoDB Connection Error:", err));

// 5. Real-time Communication Logic
io.on('connection', (socket) => {
    console.log('User Connected:', socket.id);

    socket.on('adminPublishEvent', (data) => {
        console.log('Broadcasting new event notification...');
        io.emit('notification', { 
            message: `New Opportunity: ${data.title}!` 
        });
    });

    socket.on('disconnect', () => {
        console.log('User Disconnected');
    });
});

// 6. Routes
app.use('/api/events', eventRoutes);

// 7. Start the Server
const PORT = 5000;
server.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});