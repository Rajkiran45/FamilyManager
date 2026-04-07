import express from 'express';
import userRouter from './modules/users/user.controller';
import docRouter from './modules/docs/doc.controller';

const router = express.Router();

router.use('/docs', docRouter);
router.use('/user', userRouter);

export default router;