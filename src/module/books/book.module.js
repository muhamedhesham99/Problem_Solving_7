import { getDB } from "../../config/db.js";

export const bookCollection = async () => {
  const db = getDB();
  const validator = {
    $jsonSchema: {
      bsonType: "object",
      required: ["title"],
      properties: {
        title: {
          bsonType: "string",
          minLength: 1,
          pattern: ".*\\S.*",
          description: "Title is required and cannot be empty",
        },
      },
    },
  };
  const exists = await db.listCollections({ name: "books" }).hasNext();
  if (!exists) {
    await db.createCollection("books", {
      validator,
      validationLevel: "strict",
      validationAction: "error",
    });
    console.log("Books collection created successfully");
  } else {
    await db.command({
      collMod: "books",
      validator,
      validationLevel: "strict",
      validationAction: "error",
    });
    console.log("Books collection already exists, validator updated");
  }
};
