import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import authRouter from './routes/auth';
import shipmentsRouter from './routes/shipments';
import inventoryRouter from './routes/inventory';
import ordersRouter from './routes/orders';
import analyticsRouter from './routes/analytics';
import impactRouter from './routes/impact';
import simulationRouter from './routes/simulation';
import alertsRouter from './routes/alerts';
import warehousesRouter from './routes/warehouses';
import transportersRouter from './routes/transporters';

import { simulationEngine } from './engines/simulationEngine';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);

const io = new SocketIOServer(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
  },
});

app.use(cors());
app.use(express.json());

// Initialize Real-time Simulation Engine with Socket.IO
simulationEngine.initSocket(io);

// Socket.IO Client Connection handling
io.on('connection', (socket) => {
  console.log(`🔌 Socket Client Connected: ${socket.id}`);
  socket.on('disconnect', () => {
    console.log(`🔌 Socket Client Disconnected: ${socket.id}`);
  });
});

// REST API Routes
app.use('/api/auth', authRouter);
app.use('/api/shipments', shipmentsRouter);
app.use('/api/inventory', inventoryRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/impact', impactRouter);
app.use('/api/simulation', simulationRouter);
app.use('/api/alerts', alertsRouter);
app.use('/api/warehouses', warehousesRouter);
app.use('/api/transporters', transportersRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), service: 'MyLogistics SCVP Core API' });
});

// Serve frontend dist if available in production
const distPath = path.join(__dirname, '../../dist');
app.use(express.static(distPath));

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 MyLogistics SCVP Backend running on http://localhost:${PORT}`);
});

export { app, server };
