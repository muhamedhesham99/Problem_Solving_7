import { createCappedLogs, createLog, joinBooksWithLogs } from "./log.service.js";

export const cappedLogController = async (req, res, next) => {
  try {
    const result = await createCappedLogs();
    res.status(201).json({ ok: 1 });
  } catch (error) {
    next(error);
  }
};
export const insertLogController = async (req, res, next) => {
  try {
    const { book_id, action } = req.body;
    if (typeof book_id !== "string" || !book_id.trim()) {
      return res.status(400).json({
        message: "book's id must be string and not empty",
      });
    }
    const result = await createLog({ book_id, action });
    res
      .status(201)
      .json({
        acknowledged: result.acknowledged,
        insertedId: result.insertedId,
      });
  } catch (error) {
    next(error);
  }
};

export const joinBooksWithLogsController = async (req, res, next) => {
  try {
    const books = await joinBooksWithLogs();

    return res.status(200).json({
      message: "Books joined with logs successfully",
      count: books.length,
      books
    });
  } catch (error) {
    next(error);
  }
};