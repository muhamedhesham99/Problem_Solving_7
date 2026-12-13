import { getDB } from "../../config/db.js";

export const createBook = async (title) => {
  const db = getDB();
  const result = await db
    .collection("books")
    .insertOne({ title: title.trim() });
  return result;
};

export const createIndexBooksColl = async () => {
  const db = getDB();
  const result = await db.collection("books").createIndex({ title: 1 });
  return result;
};

export const createBookDocument = async (data) => {
  const db = getDB();
  const result = await db.collection("books").insertOne(data);
  return result;
};

export const insertManyBooks = async (books) => {
  const db = getDB();

  return await db.collection("books").insertMany(books);
};

export const updateBookYearByName = async (title, year) => {
  const db = getDB();
  const result = await db.collection("books").updateOne(
    { title },
    {
      $set: {
        year,
      },
    },
  );
  return result;
};

export const findBookByTitle = async (title) => {
  const db = getDB();

  return await db.collection("books").findOne({
    title,
  });
};

export const findBooksByYears = async ({ from, to }) => {
  const db = getDB();
  const result = await db
    .collection("books")
    .find({
      year: {
        $gte: from,
        $lte: to,
      },
    })
    .toArray();

  return result;
};

export const findBooksByGenre = async (genre) => {
  const db = getDB();
  const result = await db
    .collection("books")
    .find({
      genres: {
        $regex: `^${genre}$`,
        $options: "i",
      },
    })
    .toArray();

  return result;
};

export const skipFirstTwoBooks = async () => {
  const db = getDB();
  const result = await db
    .collection("books")
    .find()
    .sort({ year: -1 })
    .skip(2)
    .toArray();

  return result;
};

export const findBooksIntYear = async () => {
  const db = getDB();
  const result = await db
    .collection("books")
    .find({
      year: {
        $type: "int",
      },
    })
    .toArray();

  return result;
};

export const findBooksExcludeGenres = async (data) => {
  const db = getDB();

  const result = await db
    .collection("books")
    .find({
      genres: {
        $nin: data.genres,
      },
    })
    .toArray();

  return result;
};

export const deleteBooksBeforeYear = async (year) => {
  const db = getDB();

  const result = await db.collection("books").deleteMany({
    year: {
      $lt: Number(year),
    },
  });

  return result;
};

export const filterBooksAfterYear = async (year) => {
  const db = getDB();

  const result = await db
    .collection("books")
    .aggregate([
      {
        $match: {
          year: {
            $gt: Number(year),
          },
        },
      },
      {
        $sort: {
          year: -1,
        },
      },
    ])
    .toArray();

  return result;
};

export const filterBooksAggregate = async (year) => {
  const db = getDB();

  const result = await db
    .collection("books")
    .aggregate([
      {
        $match: {
          year: {
            $gt: Number(year),
          },
        },
      },
      {
        $sort: {
          year: -1,
        },
      },
      {
        $project: {
          title: 1,
          author: 1,
          year: 1,
          _id: 0,
        },
      },
    ])
    .toArray();

  return result;
};
export const aggregateSeprateGenres = async (year) => {
  const db = getDB();

  const result = await db
    .collection("books")
    .aggregate([
      {
        $unwind: "$genres",
      },
      {
        $project: {
          title: 1,
          genres: 1,
          _id: 0,
        },
      },
    ])
    .toArray();

  return result;
};

