import { Router } from 'express';
import { getDashboardStats } from '../controllers/studentController';

const router = Router();

router.get('/', getDashboardStats);

export default router;
