# Creator Platform

A comprehensive platform for content creators with AI-powered content idea generation and Instagram analytics visualization.

## Execution Checklist

- [x] Scaffolded mono-repo & workspaces
- [x] Basic pages render with tailwind styling
- [x] OpenAI call works behind proxy & key from env
- [x] Charts display correctly with seed data
- [x] JSON upload overrides chart data live
- [x] Error / loading states show
- [x] All commits pass test & lint
- [x] README updated, repo public
- [x] Deployment configuration prepared

## Features

### Content Idea Assistant

- Generate viral Instagram reel ideas with AI
- Get captions, hashtags, and attention-grabbing opening hooks
- Customize by topic and content niche
- Copy any part directly to your clipboard

### Instagram Analytics

- Visualize follower growth trends
- Track engagement metrics with interactive charts
- Discover optimal posting times based on engagement rates
- Upload your own data via JSON
- Export analytics as CSV

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Recharts, React Query
- **Backend**: Node.js, Express, TypeScript
- **Database**: MongoDB
- **AI**: OpenAI API
- **Authentication**: JWT

## Quick Start

### Prerequisites

- Node.js v20 or higher
- MongoDB (local installation or MongoDB Atlas account)
- OpenAI API key

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/creator-platform.git
   cd creator-platform
   ```

2. Copy the example environment files:
   ```
   cp server/.env.example server/.env
   ```

3. Update the `.env` file with your MongoDB connection string and OpenAI API key.

4. Install dependencies:
   ```
   npm install
   ```

5. Seed the database with sample data:
   ```
   npm run seed
   ```

6. Start the development servers:
   ```
   npm run dev
   ```

7. Open your browser and navigate to: `http://localhost:3000`

## API Documentation

| Method | Endpoint                | Description                        | Auth Required |
|--------|-------------------------|------------------------------------|---------------|
| POST   | `/api/ideas`            | Generate a content idea            | No            |
| GET    | `/api/ideas`            | Get saved content ideas            | No            |
| GET    | `/api/insights`         | Get Instagram analytics            | No            |
| POST   | `/api/insights`         | Upload custom analytics data       | No            |
| GET    | `/api/insights/export`  | Export insights as CSV             | No            |
| POST   | `/api/auth/login`       | User login                         | No            |
| POST   | `/api/auth/register`    | User registration                  | No            |

## Data Seeding & Custom Uploads

The platform comes with sample Instagram analytics data. To use your own data:

1. Create a JSON file with the following structure:
   ```json
   {
     "followerData": [
       { "date": "2025-06-05", "followers": 5200, "engagement": 320 },
       ...
     ],
     "engagementData": [
       { "date": "2025-06-05", "followers": 5200, "engagement": 320 },
       ...
     ],
     "bestPostingTimes": [
       { "day": "Monday", "time": "8:00 PM", "engagementRate": 0.082 },
       ...
     ]
   }
   ```

2. Upload the file using the "Upload JSON" button in the Analytics page.

## Deployment

### Client
```
cd client
npm run build
```
The build folder will be ready for deployment to services like Vercel, Netlify, or any static hosting provider.

### Server
```
cd server
npm run build
```
The compiled server can be deployed to services like Render, Heroku, or any Node.js hosting platform.

## License

[MIT](LICENSE)
