import app from "./app.js";
import initDB from "./config/db.js";
import config from "./config/index.js";

const mainServer = async() => {
    initDB()
    app.listen(config.port, () => {
        console.log(`Server is running on PORT: ${config.port}`);
    })
}
mainServer()