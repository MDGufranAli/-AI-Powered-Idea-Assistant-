import express, { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { z } from 'zod';
import { generateContentIdea } from '../services/openaiService';
import Idea from '../models/ideaModel';

const router = express.Router();

// Validation schema for idea request
const ideaRequestSchema = z.object({
  topic: z.string().min(1, 'Topic is required').max(100),
  niche: z.string().min(1, 'Niche is required').max(50),
});

/**
 * @route   POST /api/ideas
 * @desc    Generate a content idea
 * @access  Public
 */
router.post('/', asyncHandler(async (req: Request, res: Response) => {
  // Validate request
  try {
    const validatedData = ideaRequestSchema.parse(req.body);
    
    // Generate idea using OpenAI
    const ideaData = await generateContentIdea(
      validatedData.topic, 
      validatedData.niche
    );
    
    // Save idea to database (optional, can be enabled for history)
    const idea = new Idea(ideaData);
    await idea.save();
    
    // Send response
    res.status(201).json(ideaData);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ message: error.errors[0].message });
      return;
    }
    throw error;
  }
}));

/**
 * @route   GET /api/ideas
 * @desc    Get all saved ideas
 * @access  Public
 */
router.get('/', asyncHandler(async (req: Request, res: Response) => {
  const ideas = await Idea.find({}).sort({ createdAt: -1 });
  res.json(ideas);
}));

export default router;
