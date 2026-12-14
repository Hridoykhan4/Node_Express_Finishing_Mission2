import type { RequestHandler } from "express";
import fs from "fs";
import path from "path";

const logger: RequestHandler = (req, res, next) => {
  const logMessage = `[${new Date().toISOString()}] ${req.method} ${req.originalUrl}\n`;
  const filePath = path.join(process.cwd(), "emni.txt");
  fs.appendFile(filePath, logMessage, (err) => {
    console.error(err);
  });
  next()
};

export default logger


