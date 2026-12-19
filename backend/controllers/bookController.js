import Book from "../models/Book.js";
import mongoose from "mongoose";

function normalizeTags(tags) {
  if (!Array.isArray(tags)) {
    return [];
  }

  return [
    ...new Set(
      tags
        .map((tag) => (typeof tag === "string" ? tag.trim() : ""))
        .filter(Boolean)
    ),
  ];
}

export async function createBook(request, response) {
  try {
    const title = request.body.title?.trim();
    const author = request.body.author?.trim();

    if (!title || !author) {
      return response.status(400).json({
        message: "Title and author are required",
      });
    }

    const book = await Book.create({
      title,
      author,
      tags: normalizeTags(request.body.tags),
      status: request.body.status || "Want to Read",
      owner: request.userId,
    });

    return response.status(201).json(book);
  } catch (error) {
    if (error?.name === "ValidationError") {
      return response.status(400).json({
        message: Object.values(error.errors)[0]?.message || "Invalid book",
      });
    }

    console.error("Create book failed:", error);
    return response.status(500).json({ message: "Unable to create book" });
  }
}

export async function getBooks(request, response) {
  try {
    const filter = { owner: request.userId };
    const allowedStatuses = ["Want to Read", "Reading", "Completed"];

    if (request.query.status) {
      if (!allowedStatuses.includes(request.query.status)) {
        return response.status(400).json({ message: "Invalid reading status" });
      }
      filter.status = request.query.status;
    }

    if (request.query.tag) {
      filter.tags = request.query.tag;
    }

    if (request.query.search) {
      const escapedSearch = String(request.query.search)
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      if (escapedSearch) {
        const searchPattern = new RegExp(escapedSearch, "i");
        filter.$or = [{ title: searchPattern }, { author: searchPattern }];
      }
    }

    const books = await Book.find(filter).sort({
      createdAt: -1,
    });

    return response.status(200).json(books);
  } catch (error) {
    console.error("Get books failed:", error);
    return response.status(500).json({ message: "Unable to get books" });
  }
}

export async function getDashboard(request, response) {
  try {
    const summary = await Book.aggregate([
      { $match: { owner: new mongoose.Types.ObjectId(request.userId) } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          wantToRead: {
            $sum: { $cond: [{ $eq: ["$status", "Want to Read"] }, 1, 0] },
          },
          reading: {
            $sum: { $cond: [{ $eq: ["$status", "Reading"] }, 1, 0] },
          },
          completed: {
            $sum: { $cond: [{ $eq: ["$status", "Completed"] }, 1, 0] },
          },
        },
      },
    ]);

    const counts = summary[0] || {
      total: 0,
      wantToRead: 0,
      reading: 0,
      completed: 0,
    };

    return response.status(200).json({
      total: counts.total,
      wantToRead: counts.wantToRead,
      reading: counts.reading,
      completed: counts.completed,
    });
  } catch (error) {
    console.error("Get dashboard failed:", error);
    return response.status(500).json({ message: "Unable to get dashboard" });
  }
}

export async function updateBook(request, response) {
  try {
    const updates = {};

    if (request.body.title !== undefined) {
      updates.title = request.body.title.trim();
    }

    if (request.body.author !== undefined) {
      updates.author = request.body.author.trim();
    }

    if (request.body.tags !== undefined) {
      updates.tags = normalizeTags(request.body.tags);
    }

    if (request.body.status !== undefined) {
      updates.status = request.body.status;
    }

    if (Object.keys(updates).length === 0) {
      return response.status(400).json({ message: "No fields to update" });
    }

    const book = await Book.findOneAndUpdate(
      { _id: request.params.id, owner: request.userId },
      updates,
      { new: true, runValidators: true }
    );

    if (!book) {
      return response.status(404).json({ message: "Book not found" });
    }

    return response.status(200).json(book);
  } catch (error) {
    if (error?.name === "ValidationError") {
      return response.status(400).json({
        message: Object.values(error.errors)[0]?.message || "Invalid book",
      });
    }

    if (error?.name === "CastError") {
      return response.status(400).json({ message: "Invalid book ID" });
    }

    console.error("Update book failed:", error);
    return response.status(500).json({ message: "Unable to update book" });
  }
}

export async function deleteBook(request, response) {
  try {
    const book = await Book.findOneAndDelete({
      _id: request.params.id,
      owner: request.userId,
    });

    if (!book) {
      return response.status(404).json({ message: "Book not found" });
    }

    return response.status(200).json({ message: "Book deleted" });
  } catch (error) {
    if (error?.name === "CastError") {
      return response.status(400).json({ message: "Invalid book ID" });
    }

    console.error("Delete book failed:", error);
    return response.status(500).json({ message: "Unable to delete book" });
  }
}
