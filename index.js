import express from 'express';
import mongoose from 'mongoose';
import 'dotenv/config';
import { UserModel } from './db.js';

const server = express();
const PORT = process.env.PORT || 3000;

server.use(express.json());

function authMiddleware(req, res, next) {
  console.log('You are legit');
  next();
}

server.post('/signup', async (req, res) => {
  const name = req.body.name;
  const password = req.body.password;
  const email = req.body.email;

  await UserModel.create({
    email,
    password,
    name,
  });

  res.json({
    message: 'You have successfully signed up!',
  });
});

server.post('/signin', (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  res.json({ username, password });
});

server.post('/todos', authMiddleware, (req, res) => {
  res.json({ message: 'Todo route reached' });
});

server.get('/todos', authMiddleware, (req, res) => {
  res.json({ message: 'Todos fetched' });
});

server.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});

mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => {
    console.log('MongoDB Connected');
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err);
  });