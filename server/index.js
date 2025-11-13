const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');
const app = express();
const server = createServer(app);
const io = new Server(server);
const port = process.env.PORT || 3000;

app.use(express.json());

const authRoutes = require('./routes/auth');
const busRoutes = require('./routes/bus');
const driverRoutes = require('./routes/driver');
const notificationRoutes = require('./routes/notifications');

app.use('/auth', authRoutes);
app.use('/bus', busRoutes);
app.use('/driver', driverRoutes);
app.use('/notifications', notificationRoutes);

io.on('connection', (socket) => {
  console.log('a user connected');
  // Emit live bus tracking data
  setInterval(() => {
    socket.emit('busUpdate', { busId: 1, lat: 40.7128 + Math.random() * 0.01, lng: -74.0060 + Math.random() * 0.01 });
  }, 5000);
});

app.get('/', (req, res) => {
  res.send('Hello from Express server!');
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
