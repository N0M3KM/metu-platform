import "dotenv/config"; 
import cors from 'cors';
import express, { Request, Response, NextFunction } from 'express';
import { toNodeHandler } from "better-auth/node";
import { auth } from './lib/auth'; 
import productRoutes from './routes/products.routes';
import authRoutes from './routes/auth.routes';
import storeRoutes from './routes/store.routes';

const app = express();

app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());

app.all("/api/auth/*splat", toNodeHandler(auth));
app.all("/api/auth/*", toNodeHandler(auth));

app.use('/api/products', productRoutes);
app.use('/api/store', storeRoutes);
app.use('/api/auth', authRoutes);

app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  next();
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('SERVER ERROR:', err);
  res.status(err.status || 500).json({ message: err.message || "Internal Server Error!" });
});
export default app;