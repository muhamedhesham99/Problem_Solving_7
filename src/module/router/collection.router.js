import { Router } from "express";
import {
  createBookController,
  createBookIndexsController,
} from "../books/book.controller.js";
import { createAuthorController } from "../authors/author.controller.js";
import { cappedLogController, insertLogController } from "../logs/log.controller.js";

const router = Router();

// book router
router.post("/books", createBookController);
router.post("/books/index", createBookIndexsController);

// author router
router.post("/authors", createAuthorController);

// logs router
router.post("/logs", insertLogController);
router.post("/logs/capped", cappedLogController);

export default router;
