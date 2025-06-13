import OpenAI from 'openai';
import { IdeaResponse } from 'shared';

// Initialize the OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Generate a content idea for Instagram based on topic and niche
 */
export const generateContentIdea = async (topic: string, niche: string): Promise<IdeaResponse> => {
  try {
    // Create prompt for the model
    const systemPrompt = `You are a content strategist specialized in Instagram content creation for the ${niche} niche.
    Your task is to help content creators come up with viral Reels ideas.`;

    const userPrompt = `Suggest one trending Instagram reel idea for a creator in the ${niche} niche about ${topic}.
    Provide:
    1. A specific Reel idea (concept + execution advice)
    2. A caption that's engaging and authentic (under 100 characters) 
    3. Exactly 5 relevant hashtags (no more, no less)
    4. An opening hook line that will grab attention in the first 3 seconds

    Format your response as JSON with the following keys:
    {
      "reelIdea": "...",
      "caption": "...",
      "hashtags": ["...", "...", "...", "...", "..."],
      "openingHook": "..."
    }
    `;

    const chatCompletion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo-0125',
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
    });

    // Extract and parse the response
    const responseText = chatCompletion.choices[0]?.message?.content;
    if (!responseText) {
      throw new Error('Failed to generate content idea');
    }

    const responseData = JSON.parse(responseText) as IdeaResponse;
    
    // Validate response format
    if (!responseData.reelIdea || 
        !responseData.caption || 
        !Array.isArray(responseData.hashtags) || 
        responseData.hashtags.length !== 5 ||
        !responseData.openingHook) {
      throw new Error('Invalid response format from AI');
    }

    return responseData;
  } catch (error: any) {
    console.error('OpenAI API Error:', error);
    throw new Error(`Failed to generate content idea: ${error.message}`);
  }
};
