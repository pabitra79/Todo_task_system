import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());  

app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

// Use swagger.json as configuration for swagger-jsdoc
const swaggerOptions = require('./swagger.json');
const swaggerDocs = swaggerJSDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

import {connectionDb} from "./app/config/dbConfig"
connectionDb()
import  {connectRedis} from "./app/config/redisConfig"
connectRedis()

import { authRouter } from "./app/router/auth.router";
app.use("/api",authRouter)
import {userRouter} from "./app/router/user.router";
app.use("/api",userRouter)
import { Taskrouter } from "./app/router/task.router";
app.use("/api",Taskrouter)
import { labelrouter } from "./app/router/label.router";
app.use("/api",labelrouter)
import { Categoryrouter } from "./app/router/category.routes";
app.use("/api",Categoryrouter);
import { Reminderrouter } from "./app/router/reminder.router";
app.use("/api",Reminderrouter)
import { Reportrouter } from "./app/router/report.router";
app.use("/api",Reportrouter)


app.listen(5002, () => {
  console.log("Server port is 5002");
  console.log("Swagger docs at http://localhost:5002/api-docs");
});