import express from 'express';
import cors from 'cors';

import router from './routes/task_route.js';
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/task', router);

export default app;
