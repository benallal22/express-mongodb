import express from "express";
import { verifyToken, isAdmin } from '../middleware/auth.js';

import {
    getAllBooks,
    getBookById,
    addBook,
    deleteBook,
    updateBook
} from "../controllers/book_controller.js";

const router = express.Router();

// GET tous les livres (3am) et POST ajouter un livre (token)
router.route("/")
    .get(getAllBooks)
    .post(verifyToken, addBook);

// GET par ID (3am), PUT modifier (token), DELETE supprimer (token + admin)
router.route("/:id")
    .get(getBookById)
    .put(verifyToken, updateBook)
    .delete(verifyToken, isAdmin, deleteBook);

export default router;