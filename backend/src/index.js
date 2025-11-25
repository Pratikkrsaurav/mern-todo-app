import { connectDb } from "./config/database.js";
import app from "./app.js";
import dotenv from "dotenv";
dotenv.config();

connectDb()
.then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`server is running at http://localhost:${process.env.PORT}`);
    })
})
.catch((error) => {
console.error('Error connecting to the database:', error);
}
)