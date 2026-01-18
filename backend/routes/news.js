import express from 'express';
import { getNews, getArticle } from '../controllers/newsController.js';

const router = express.Router();

router.get('/', getNews);
router.get('/:id', getArticle);

export default router;