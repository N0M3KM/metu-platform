import { Router } from 'express';
import { auth } from '../lib/auth';

const router = Router();

router.all("/api/auth/*", (req : any, res) => {
    return auth.handler(req);
});

export default router;