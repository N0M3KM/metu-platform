import { Router } from 'express';
import { protect } from '../middlewares/auth.middleware';
import { createStore, getStore, getStores } from '../controllers/store.controller';
import multer from 'multer';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', protect, getStores);
router.post('/setup', protect, upload.fields([
    { name: 'store_profile', maxCount: 1 },
    { name: 'store_cover', maxCount: 1 }
]), createStore);
router.get('/:storeId/verify', protect, getStore);

export default router;