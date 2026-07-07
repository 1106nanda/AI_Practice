import { Router } from 'express';
import { getPosts, getPost, createPost } from '../controllers/post.controller';
import { authenticate, requireAdmin } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import Joi from 'joi';

const router = Router();

const createPostSchema = Joi.object({
  title: Joi.string().required(),
  slug: Joi.string().required(),
  content: Joi.string().required(),
  published: Joi.boolean().optional()
});

router.get('/', getPosts);
router.get('/:id', getPost);
router.post('/', authenticate, requireAdmin, validate(createPostSchema), createPost);

export default router;
