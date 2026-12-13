import "dotenv/config";
import { connectDB } from "./config/db.js";
import { bookCollection } from "./module/books/book.module.js";
import app from "./app.js";
import { port } from "./constant/index.js";

const startServer = async () => {
  try {
    await connectDB();
    await bookCollection();
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
