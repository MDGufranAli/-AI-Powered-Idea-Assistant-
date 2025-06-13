import path from 'path';
import * as dotenv from 'dotenv-flow';
import mongoose from 'mongoose';
import { InsightsResponse } from 'shared';

// Load environment variables
dotenv.config({
  path: path.resolve(__dirname, '..', 'server'),
});

// Schema definitions (simplified versions of the main models)
const insightSchema = new mongoose.Schema({
  followerData: [
    {
      date: String,
      followers: Number,
      engagement: Number,
    },
  ],
  engagementData: [
    {
      date: String,
      followers: Number,
      engagement: Number,
    },
  ],
  bestPostingTimes: [
    {
      day: String,
      time: String,
      engagementRate: Number,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Initialize models
const Insight = mongoose.model('Insight', insightSchema);

// Sample data
const sampleInsights: InsightsResponse = {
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

async function seedDatabase() {
  try {
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI environment variable is not set');
    }
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');
    
    // Clear existing data
    console.log('Clearing existing data...');
    await Insight.deleteMany({});
    
    // Seed insights data
    console.log('Seeding insights data...');
    await Insight.create(sampleInsights);
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();
