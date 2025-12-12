
import dotenv from 'dotenv';
import path from 'path';
import {fileURLToPath} from 'url';

// __dirname fix for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Load env vars
dotenv.config({path: path.join(__dirname, '..', '.env')});

import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './config/db.js'
import todoRoute from './routes/todoRoute.js';
import authRoute from './routes/authRoute.js';

import session from 'express-session';
import MongoStore from 'connect-mongo';
import passport from "passport";

import './config/passport.js'

//Initialize App
const app = express();

// Middleware
app.use(cors({
    origin:process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST","PUT",'DELETE'],
    allowedHeaders: ["Content-Type"],
}));
app.use(express.json());
app.use(morgan("dev"));

//Connect Database
connectDB()
    .then((response) => console.log(response))
    .catch(err => console.log(err));

//Session Middleware
app.use(session({
        name: 'sid',
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        store: MongoStore.create({
            mongoUrl: process.env.MONGO_URL,
            collectionName: 'sessions',
            ttl: 24 * 60 * 60
        }),
        cookie: {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        }
    })
)

//Passport init
app.use(passport.initialize());
app.use(passport.session());

//Mount routes
app.use('/api/todos', todoRoute);
app.use('/api/auth' , authRoute);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));