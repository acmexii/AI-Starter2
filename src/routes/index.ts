import { Router } from 'express';
import albumRoutes from './albumRoutes';
import photoRoutes from './photoRoutes';

const router = Router();

router.use('/albums', albumRoutes);
router.use('/photos', photoRoutes);

export default router;
