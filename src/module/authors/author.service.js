import { getDB } from "../../config/db.js";

export const createAuthor = async (data) => {
  const db = getDB();
  const result = await db.collection("authors").insertOne(data);
  return result;
};
