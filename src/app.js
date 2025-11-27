import express from "express";
import logger from "./Middlewares/logger.js";
import errorHandler from "./Middlewares/errorHandler.js";
import handler404 from "./Middlewares/404handler.js";
import menuRouter from "./Routes/menuRoutes.js";
import orderRouter from "./Routes/orderRoutes.js";
import customerRouter from "./Routes/customerRoutes.js";
import authRouter from "./Routes/authRoutes.js";
const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Restaurant Ordering API" });
});
//mounting
app.use("/auth", authRouter);
app.use("/menu", menuRouter);
app.use("/customers", customerRouter);
app.use("/orders", orderRouter);

app.use(handler404);
app.use(errorHandler);

export default app;