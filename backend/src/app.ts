import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { errorHandler } from './middlewares/errorHandler';
import { notFound } from './middlewares/notFound';
import { apiRouter } from './routes';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use('/api', apiRouter);
app.use(notFound);
app.use(errorHandler);

export { app };
