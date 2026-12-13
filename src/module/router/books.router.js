import { Router } from "express";
import {
  aggregateSeprateGenresController,
  createBooksBatchController,
  createBooksDocumentController,
  deleteBooksBeforeYearController,
  filterBooksAfterYearController,
  filterBooksAggregateController,
  findBookByTitleController,
  findBooksBygenreController,
  findBooksByYearsController,
  findBooksExcludeGenresController,
  findBooksIntYearController,
  skipFirstTwoBooksController,
  updateBookYearController,
} from "../books/book.controller.js";

import { joinBooksWithLogsController } from "../logs/log.controller.js";

const router = Router();

// books router
router.post("/", createBooksDocumentController);
router.post("/batch", createBooksBatchController);
router.patch("/:title", updateBookYearController);
router.get("/title", findBookByTitleController);
router.get("/year", findBooksByYearsController);
router.get("/genre", findBooksBygenreController);
router.get("/skip-limit", skipFirstTwoBooksController);
router.get("/year-integer", findBooksIntYearController);
router.get("/exclude-genres", findBooksExcludeGenresController);
router.delete("/before-year", deleteBooksBeforeYearController);
router.get("/aggregate1", filterBooksAfterYearController);
router.get("/aggregate2", filterBooksAggregateController);
router.get("/aggregate3", aggregateSeprateGenresController);
router.get("/aggregate4", joinBooksWithLogsController);

export default router;
