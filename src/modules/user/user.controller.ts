import type { RequestHandler } from "express";
import { userService } from "./user.service.js";

const createUser: RequestHandler = async (req, res, next) => {
  try {
    const result = await userService.createUserInDB(req.body);
    res.status(201).json({
      success: false,
      message: "Data Inserted Successfully",
      data: result.rows[0],
    });
  } catch (err) {
    res.status(500).send("Error")
    next(err);
  }
};

// const getUser : RequestHandler = async (req, res) => {
//     const result 
// }

export const userController = {
    createUser
}