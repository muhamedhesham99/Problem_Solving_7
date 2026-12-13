import {
  aggregateSeprateGenres,
  createBook,
  createBookDocument,
  createIndexBooksColl,
  deleteBooksBeforeYear,
  filterBooksAfterYear,
  filterBooksAggregate,
  findBookByTitle,
  findBooksByGenre,
  findBooksByYears,
  findBooksExcludeGenres,
  findBooksIntYear,
  insertManyBooks,
  skipFirstTwoBooks,
  updateBookYearByName,
} from "./book.service.js";

export const createBookController = async (req, res, next) => {
  try {
    const { title } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Title is required and cannot be empty",
      });
    }

    const result = await createBook(title);

    return res.status(201).json({
      ok: 1,
    });
  } catch (error) {
    next(error);
  }
};

export const createBookIndexsController = async (req, res, next) => {
  try {
    const result = await createIndexBooksColl();
    res.status(201).json({
      message: "Index created successfully",
      indexName: result,
    });
  } catch (error) {
    next(error);
  }
};

export const createBooksDocumentController = async (req, res, next) => {
  try {
    let body = req.body;
    const { title, author } = body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Title is required and cannot be empty",
      });
    }
    if (typeof author !== "string" || !author.trim()) {
      return res.status(400).json({
        message: "Author is required and cannot be empty",
      });
    }
    const result = await createBookDocument(body);

    return res.status(201).json({
      acknowledged: result.acknowledged,
      insertedId: result.insertedId,
    });
  } catch (error) {
    next(error);
  }
};

export const createBooksBatchController = async (req, res, next) => {
  try {
    const books = req.body;

    if (!Array.isArray(books) || books.length < 3) {
      return res.status(400).json({
        message: "At least 3 books are required",
      });
    }

    for (const book of books) {
      if (
        typeof book.title !== "string" ||
        !book.title.trim() ||
        typeof book.author !== "string" ||
        !book.author.trim()
      ) {
        return res.status(400).json({
          message: "Every book must have a valid title and author",
        });
      }
    }

    const result = await insertManyBooks(books);

    return res.status(201).json({
      acknowledged: result.acknowledged,
      insertedCount: result.insertedCount,
      insertedIds: result.insertedIds,
    });
  } catch (error) {
    next(error);
  }
};

export const updateBookYearController = async (req, res, next) => {
  try {
    const { title } = req.params;
    const { year } = req.body;

    if (typeof year !== "number" || !Number.isInteger(year)) {
      return res.status(400).json({
        message: "Year must be a valid integer",
      });
    }

    const result = await updateBookYearByName(title, year);

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    return res.status(200).json({
      acknowledged: result.acknowledged,
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    next(error);
  }
};

export const findBookByTitleController = async (req, res, next) => {
  try {
    const { title } = req.query;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Title query parameter must be string and can't be empty",
      });
    }

    const book = await findBookByTitle(title);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    return res.status(200).json({
      message: "Book found successfully",
      book,
    });
  } catch (error) {
    next(error);
  }
};

export const findBooksByYearsController = async (req, res, next) => {
  try {
    const from = Number(req.query.from);
    const to = Number(req.query.to);

    if (!Number.isInteger(from) || !Number.isInteger(to) || from > to) {
      return res.status(400).json({
        message: "Invalid year range",
      });
    }

    const books = await findBooksByYears({ from, to });

    return res.status(200).json({
      count: books.length,
      books,
    });
  } catch (error) {
    next(error);
  }
};

export const findBooksBygenreController = async (req, res, next) => {
  try {
    const { genre } = req.query;

    if (typeof genre !== "string" || !genre.trim()) {
      return res.status(400).json({
        message: "Genre is required",
      });
    }

    const books = await findBooksByGenre(genre.trim());

    return res.status(200).json({
      count: books.length,
      books,
    });
  } catch (error) {
    next(error);
  }
};

export const skipFirstTwoBooksController = async (req, res, next) => {
  try {
    const books = await skipFirstTwoBooks();

    return res.status(200).json({
      count: books.length,
      books,
    });
  } catch (error) {
    next(error);
  }
};
export const findBooksIntYearController = async (req, res, next) => {
  try {
    const books = await findBooksIntYear();

    return res.status(200).json({
      count: books.length,
      books,
    });
  } catch (error) {
    next(error);
  }
};
export const findBooksExcludeGenresController = async (req, res, next) => {
  try {
    const data = req.query;
    const books = await findBooksExcludeGenres(data);

    return res.status(200).json({
      message: `Books excluding ${data.genres}`,
      count: books.length,
      books,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBooksBeforeYearController = async (req, res, next) => {
  try {
    const { year } = req.query;

    const result = await deleteBooksBeforeYear(year);

    return res.status(200).json({
      message: `Books published before ${year} deleted successfully`,
      acknowledged: result.acknowledged,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    next(error);
  }
};

export const filterBooksAfterYearController = async (req, res, next) => {
  try {
    const { year } = req.query;
    const books = await filterBooksAfterYear(year);

    return res.status(200).json({
      message: `Books published after ${year} sorted by year descending`,
      count: books.length,
      books,
    });
  } catch (error) {
    next(error);
  }
};

export const filterBooksAggregateController = async (req, res, next) => {
  try {
    const { year } = req.query;
    const books = await filterBooksAggregate(year);

    return res.status(200).json({
      message: `Books published after ${year} sorted by year descending`,
      count: books.length,
      books,
    });
  } catch (error) {
    next(error);
  }
};

export const aggregateSeprateGenresController = async (req, res, next) => {
  try {
    const books = await aggregateSeprateGenres();

    return res.status(200).json({
      count: books.length,
      books,
    });
  } catch (error) {
    next(error);
  }
};

