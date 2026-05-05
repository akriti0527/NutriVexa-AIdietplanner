import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import foodRoutes from "./routes/foodRoutes.js";
import dietRoutes from "./routes/dietRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

//****   ROUTES       */
app.use('/api/auth', authRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/diet", dietRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get('/', (req, res) => {
  res.send('Authentication API running');
});

app.listen(5000, () => console.log('Server started on port 5000'));