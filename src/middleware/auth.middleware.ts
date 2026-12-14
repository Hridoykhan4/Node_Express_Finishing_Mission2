import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from 'jsonwebtoken'
import config from "../config/index.js";
const auth = (...roles: string[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try{
            const token = req.headers.authorization;
            if(!token) {
                return res.status(500).json({message: "You are not allowed"})
            }
            const decoded = jwt.verify(token, config.SECRET_KEY as string) as JwtPayload;

            req.user = decoded;


            if(roles.length && !roles.includes(decoded.role as string)) {
                return res.status(500).json({
                    error: "Unauthorized!!!"
                })
            }
            next()
        }
        catch(err) {
            console.log(err);
        }
    }
}