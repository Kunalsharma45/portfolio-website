import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory storage for messages
let messages = [];

// Routes

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required',
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address',
    });
  }

  // Store message
  const newMessage = {
    id: messages.length + 1,
    name,
    email,
    subject,
    message,
    timestamp: new Date().toISOString(),
  };

  messages.push(newMessage);

  // Log to console (in production, you'd send emails)
  console.log('New message received:', newMessage);

  res.json({
    success: true,
    message: 'Message received! I\'ll get back to you soon.',
    data: newMessage,
  });
});

// Get all messages (admin only - for demo)
app.get('/api/messages', (req, res) => {
  res.json({
    success: true,
    count: messages.length,
    messages,
  });
});

// Clear messages (admin only - for demo)
app.delete('/api/messages', (req, res) => {
  messages = [];
  res.json({
    success: true,
    message: 'All messages cleared',
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  Portfolio Backend Server Running      ║
║  Port: ${PORT}                            ║
║  Environment: ${process.env.NODE_ENV || 'development'}          ║
╚════════════════════════════════════════╝
  `);
});
