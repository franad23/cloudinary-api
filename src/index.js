import Express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/connectDB.js';
import cors from 'cors';
import { routes } from './routes/routes.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

const app = Express();

app.use(cors());

app.use('/api', routes)

connectDB();
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})