import express from 'express';
import controller from '../controllers/test_controller.js';

const router = express.Router();
router.get('/', controller.gettask);
export default router;

