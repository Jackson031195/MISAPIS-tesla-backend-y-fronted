import { Router } from 'express';
import tesla from './tesla.routes.js';

const indexRoutes = Router();

indexRoutes.use('/tesla', tesla);

export default indexRoutes;

