import express, { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import Insight from '../models/insightModel';

const router = express.Router();

/**
 * @route   GET /api/insights
 * @desc    Get Instagram insights data
 * @access  Public (could be protected in production)
 */
router.get('/', asyncHandler(async (req: Request, res: Response) => {
  // Check if we have data in the database
  let insights = await Insight.findOne({}).sort({ createdAt: -1 });
  
  // If no data is found, return mock data
  if (!insights) {
    // Sample mock data for Instagram insights
    const mockData = {
      followerData: [
        { date: '2025-06-05', followers: 5200, engagement: 320 },
        { date: '2025-06-06', followers: 5250, engagement: 345 },
        { date: '2025-06-07', followers: 5310, engagement: 410 },
        { date: '2025-06-08', followers: 5380, engagement: 380 },
        { date: '2025-06-09', followers: 5430, engagement: 425 },
        { date: '2025-06-10', followers: 5500, engagement: 470 },
        { date: '2025-06-11', followers: 5580, engagement: 510 }
      ],
      engagementData: [
        { date: '2025-06-05', followers: 5200, engagement: 320 },
        { date: '2025-06-06', followers: 5250, engagement: 345 },
        { date: '2025-06-07', followers: 5310, engagement: 410 },
        { date: '2025-06-08', followers: 5380, engagement: 380 },
        { date: '2025-06-09', followers: 5430, engagement: 425 },
        { date: '2025-06-10', followers: 5500, engagement: 470 },
        { date: '2025-06-11', followers: 5580, engagement: 510 }
      ],
      bestPostingTimes: [
        { day: 'Monday', time: '8:00 PM', engagementRate: 0.082 },
        { day: 'Wednesday', time: '1:00 PM', engagementRate: 0.079 },
        { day: 'Friday', time: '9:00 AM', engagementRate: 0.085 }
      ]
    };
    
    // Create a new document with the mock data
    insights = await Insight.create(mockData);
  }
  
  res.json(insights);
}));

/**
 * @route   POST /api/insights
 * @desc    Upload custom insights data (for JSON upload feature)
 * @access  Public (could be protected in production)
 */
router.post('/', asyncHandler(async (req: Request, res: Response) => {
  const { followerData, engagementData, bestPostingTimes } = req.body;
  
  // Basic validation
  if (!followerData || !engagementData || !bestPostingTimes) {
    res.status(400);
    throw new Error('Invalid data format');
  }
  
  // Create and save the insights
  const insight = new Insight({
    followerData,
    engagementData, 
    bestPostingTimes
  });
  
  const savedInsight = await insight.save();
  res.status(201).json(savedInsight);
}));

/**
 * @route   GET /api/insights/export
 * @desc    Export insights as CSV (bonus feature)
 * @access  Public (could be protected in production)
 */
router.get('/export', asyncHandler(async (req: Request, res: Response) => {
  const insights = await Insight.findOne({}).sort({ createdAt: -1 });
  
  if (!insights) {
    res.status(404);
    throw new Error('No insights data found');
  }
  
  // Generate CSV header
  let csv = 'date,followers,engagement\n';
  
  // Add follower data rows
  insights.followerData.forEach((day) => {
    csv += `${day.date},${day.followers},${day.engagement}\n`;
  });
  
  // Set headers for CSV download
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=instagram-insights.csv');
  
  res.send(csv);
}));

export default router;
