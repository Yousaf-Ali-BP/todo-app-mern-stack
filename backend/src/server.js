import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import todoRoutes from './routes/todoRoutes.js';
import connectDB from './config/db.js'
import path from 'path';
import {fileURLToPath} from 'url';

// __dirname fix for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars
dotenv.config({path: path.join(__dirname, '..', '.env')});

//Initialize App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

//Connect Database
connectDB()
    .then((response) => console.log(response))
    .catch(err => console.log(err));

//Mount routes
app.use('/api/todos', todoRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));