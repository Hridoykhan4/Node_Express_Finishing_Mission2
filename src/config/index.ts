import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

const config = {
  connection_str: process.env.DB_STRING,
  port: process.env.PORT,
  SECRET_KEY: process.env.SECRET_KEY,
};

export default config;
