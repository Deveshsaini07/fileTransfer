import { Router } from "express";
import { router as userRouter } from './userRoutes';
import { router as fileRouter } from "./fileRoutes";

const router = Router();

router.use('/user',userRouter);
router.use('/file',fileRouter);

export default router;