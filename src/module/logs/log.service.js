import { getDB } from "../../config/db.js";

export const createCappedLogs = async () => {
  const db = getDB();

  const exists = await db.listCollections({ name: "logs" }).hasNext();

  if (exists) {
    throw new Error("Logs collection already exists");
  }

  await db.createCollection("logs", {
    capped: true,
    size: 1024 * 1024,
  });

  return {
    message: "Capped logs collection created successfully",
  };
};

export const createLog = async (data) => {
  const db = getDB();
  return await db.collection("logs").insertOne(data);
};

export const joinBooksWithLogs = async () => {
  const db = getDB();

  const result = await db
    .collection("logs")
    .aggregate([
      {
        $addFields: {
          bookObjectId: {
            $toObjectId: "$book_id",
          },
        },
      },
      {
        $lookup: {
          from: "books",
          localField: "bookObjectId",
          foreignField: "_id",
          as: "book_details",
        },
      },
      {
        $project: {
          _id: 0,
          book_id: 0,
          bookObjectId: 0,
          "book_details._id": 0,
          "book_details.genres": 0,
        },
      },
    ])
    .toArray();

  return result;
};
