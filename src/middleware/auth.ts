import { NextFunction, Request,Response } from "express";
import jwt,{JwtPayload} from "jsonwebtoken";

interface AuthRequest extends Request{
    userId?:String | JwtPayload;
}

export function auth(req:AuthRequest,res:Response,next:NextFunction){
    try {
        const token = req.headers.authorization || "";
        if(token == ""){
            res.status(123).json({
                message:"token required"
            });
        }
        else{
            const secret = process.env.JWT_SECRET || "";
            const result = jwt.verify(token,secret);
            req.userId = result;
            next();
        }
    } catch (error) {
        console.log("error at auth middleware");
        console.error(error);
    }
};