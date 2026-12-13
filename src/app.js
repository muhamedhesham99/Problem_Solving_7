import express from "express";
import collectionRouter from "./module/router/collection.router.js";
import bookRouter from "./module/router/books.router.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(express.json());
app.use("/collection", collectionRouter);
app.use("/books", bookRouter);
app.use((req, res, next) => {
  res.status(404).json({
    message: "Route Not Found",
  });
});
app.use(errorHandler);

export default app;
