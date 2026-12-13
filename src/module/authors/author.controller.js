import { createAuthor } from "./author.service.js";

export const createAuthorController = async (req, res, next) => {
  try {
    const { name, nationality } = req.body;
    if (!name || !nationality) {
      return res.status(400).json({
        message: "Name and nationality are required",
      });
    }
    const result = await createAuthor({ name, nationality });
    return res.status(201).json({
      acknowledged: result.acknowledged,
      insertedId: result.insertedId,
    });
  } catch (error) {
    next(error);
  }
};
