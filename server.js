import express from "express";
import helmet from "helmet";
import cors from "cors";
import dotenv from "dotenv";

import logger from "./middlewares/logger.js";
import authCheck from "./middlewares/authCheck.js";
import apiRoutes from "./routes/apiRoutes.js";

dotenv.config();

const app = express();
app.use(helmet());
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cors());

app.use(logger);
app.use("/api",authCheck);
app.use("/api",apiRoutes);

app.listen(PORT,()=>{

console.log("Server Running");

});