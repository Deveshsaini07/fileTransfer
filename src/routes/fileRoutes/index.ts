import { Router } from "express";
import { auth } from "../../middleware/auth";

const router = Router();

router.use(auth);

router.get('/upload',()=>{

})

router.post('/dowload',()=>{

})

export {router};