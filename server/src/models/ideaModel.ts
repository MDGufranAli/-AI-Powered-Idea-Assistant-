import mongoose, { Document } from 'mongoose';
import { IdeaResponse } from 'shared';

// Define the mongoose document type extending the shared interface
interface IdeaDocument extends IdeaResponse, Document {
  createdAt: Date;
}

// Define the schema
const ideaSchema = new mongoose.Schema<IdeaDocument>({
  reelIdea: {
    type: String,
    required: true,
  },
  caption: {
    type: String,
    required: true,
  },
  hashtags: {
    type: [String],
    required: true,
    validate: [
      (val: string[]) => val.length <= 30,
      'Hashtags cannot exceed 30 in count'
    ]
  },
  openingHook: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create and export the model
const Idea = mongoose.model<IdeaDocument>('Idea', ideaSchema);
export default Idea;
