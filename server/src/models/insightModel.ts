import mongoose, { Document } from 'mongoose';
import { InsightData, BestPostingTime, InsightsResponse } from 'shared';

// Define the mongoose document types
interface InsightDataDocument extends InsightData, Document {}
interface BestPostingTimeDocument extends BestPostingTime, Document {}

// Define the schemas
const insightDataSchema = new mongoose.Schema<InsightDataDocument>({
  date: {
    type: String,
    required: true,
  },
  followers: {
    type: Number,
    required: true,
  },
  engagement: {
    type: Number,
    required: true,
  },
});

const bestPostingTimeSchema = new mongoose.Schema<BestPostingTimeDocument>({
  day: {
    type: String,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  engagementRate: {
    type: Number,
    required: true,
  },
});

// Define the main insights schema
const insightsSchema = new mongoose.Schema({
  followerData: {
    type: [insightDataSchema],
    required: true,
    default: [],
  },
  engagementData: {
    type: [insightDataSchema],
    required: true,
    default: [],
  },
  bestPostingTimes: {
    type: [bestPostingTimeSchema],
    required: true,
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
});

// Create and export the model
const Insight = mongoose.model<InsightsResponse & Document>('Insight', insightsSchema);
export default Insight;
