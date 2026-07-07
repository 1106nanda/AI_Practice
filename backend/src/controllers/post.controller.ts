import { Request, Response } from 'express';
import prisma from '../prisma';

export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await prisma.post.findMany({ where: { published: true }, include: { author: { select: { email: true } } } });
    res.json({ success: true, data: posts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const getPost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const post = await prisma.post.findUnique({ where: { id: Number(id) }, include: { author: { select: { email: true } } } });
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }
    res.json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const createPost = async (req: any, res: Response) => {
  try {
    const { title, slug, content, published } = req.body;
    const authorId = req.user.id;
    const post = await prisma.post.create({
      data: { title, slug, content, published: published || false, authorId }
    });
    res.status(201).json({ success: true, message: 'Post created successfully', data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
