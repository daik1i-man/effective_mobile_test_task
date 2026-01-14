import 'dotenv/config';
import { errorHandler } from '../common/middleware/error.handler';
import { router } from '../presentation/routes';
import express, { Express } from 'express';
import * as badyParser from 'body-parser';

export const PORT = process.env.PORT || 3000;

const app: Express = express();
app.use(badyParser.json());
app.use('/api/v1', router);
app.use(errorHandler);
app.use(express.json());

export default app;