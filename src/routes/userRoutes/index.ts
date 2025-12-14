import { Router } from "express";
import { auth } from "../../middleware/auth";
import { Request,Response } from "express";

const router = Router();

router.post("/login", async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Missing credentials" });
    }

    // validate the user

    res.json({ message: "Login successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


router.post('/signup',(req:Request,res:Response)=>{
    try {
    const { username, name, password  } = req.body;

    if (!username || !name || !password) {
      return res.status(400).json({ message: "Missing credentials" });
    }

    // add the user info

    res.json({ message: "signUp successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
})

export {router};