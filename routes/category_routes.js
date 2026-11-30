import express from "express";
import { verifyToken, isAdmin } from '../middleware/auth.js';
import { getAllCategories, addCategory } from '../controllers/category_controller.js';

const carouter = express.Router();

carouter.route("/")
    .get(getAllCategories)
    .post(verifyToken, isAdmin, addCategory);

export default carouter;