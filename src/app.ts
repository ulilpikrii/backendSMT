import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { authRouter } from './routes/auth';
import { serviceRouter } from './routes/serviceRoutes';
import orderRoutes from './routes/orderRoutes';
import chatRoutes from './routes/chatRoutes';
import reviewRoutes from './routes/reviewRoutes';
import walletRoutes from './routes/walletRoutes';
import userRoutes from './routes/userRoutes';
import { adminRouter } from './routes/admin';
import aiRoutes from './routes/aiRoutes';
import { memoryUploads } from './data/dummyDb';

const app: Application = express();

// Konfigurasi CORS lengkap untuk Flutter Web & Mobile
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Sajikan file upload dari memori terlebih dahulu (hasil upload runtime di Vercel),
// lalu fallback ke folder uploads/ statis jika tersedia.
app.use('/uploads', (req: Request, res: Response, next: NextFunction) => {
  const cleanSubPath = decodeURIComponent(req.path || '').replace(/^\/+/, '');
  const fullKey = `/uploads/${cleanSubPath}`;

  const memFile = memoryUploads.get(fullKey);
  if (memFile) {
    res.setHeader('Content-Type', memFile.contentType);
    return res.send(memFile.buffer);
  }

  const uploadsRoot = path.join(process.cwd(), 'uploads');
  const diskPath = path.join(uploadsRoot, cleanSubPath);
  if (cleanSubPath && fs.existsSync(diskPath) && fs.statSync(diskPath).isFile()) {
    return res.sendFile(diskPath);
  }

  // Fallback jika file historis dari dump SQL tidak ada di folder uploads/
  const fallbackCandidates = [
    path.join(uploadsRoot, 'service-1794626316354.jpg'),
    path.join(uploadsRoot, 'avatars', 'avatar_1_1794903607685.jpg'),
  ];
  for (const candidate of fallbackCandidates) {
    if (fs.existsSync(candidate)) {
      return res.sendFile(candidate);
    }
  }

  next();
});

app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.get('/', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    mode: 'dummy-in-memory',
    message: 'API Jasa Mahasiswa aktif (Mode Dummy tanpa Database)!',
  });
});

// Pendaftaran Route
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);
app.use('/api/services', serviceRouter);
app.use('/api/orders', orderRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/wallets', walletRoutes);
app.use('/api/users', userRoutes);

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Global Error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

export default app;
