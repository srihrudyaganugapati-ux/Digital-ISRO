import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Set up data directories and files for local database persistence
const DATA_DIR = path.join(process.cwd(), 'data');
const TRIBUTES_FILE = path.join(DATA_DIR, 'tributes.json');
const LEADERBOARD_FILE = path.join(DATA_DIR, 'leaderboard.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial seed data for tributes
const initialTributes = [
  {
    id: 't1',
    name: 'Amit Sharma',
    message: 'Chandrayaan-3 South Pole landing is the proudest moment of our generation! Incredible achievement by ISRO scientists.',
    category: 'Chandrayaan-3',
    rating: 5,
    date: '2026-07-01'
  },
  {
    id: 't2',
    name: 'Dr. Radhakrishnan',
    message: 'ISRO continues to prove that budget is never a constraint when there is vision, discipline, and extraordinary dedication. Salute to all scientists.',
    category: 'General Tribute',
    rating: 5,
    date: '2026-07-03'
  },
  {
    id: 't3',
    name: 'Anjali Nair',
    message: 'Cant wait for Gaganyaan! Watching Indian astronauts launch on LVM3 will be an absolute dream come true. Keep flying high!',
    category: 'Gaganyaan',
    rating: 5,
    date: '2026-07-05'
  }
];

// Initial seed data for leaderboard
const initialLeaderboard = [
  { name: 'SpaceEnthusiast', score: 6, total: 6, date: '2026-07-02' },
  { name: 'SarabhaiFan', score: 5, total: 6, date: '2026-07-04' },
  { name: 'Gaganaut99', score: 5, total: 6, date: '2026-07-06' }
];

if (!fs.existsSync(TRIBUTES_FILE)) {
  fs.writeFileSync(TRIBUTES_FILE, JSON.stringify(initialTributes, null, 2));
}

if (!fs.existsSync(LEADERBOARD_FILE)) {
  fs.writeFileSync(LEADERBOARD_FILE, JSON.stringify(initialLeaderboard, null, 2));
}

// Helper to initialize Gemini client safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// --- API Endpoints ---

// 1. Live ISRO News via Gemini Search Grounding
app.get('/api/news', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    console.log('Gemini API key missing, returning cached/static fallback news.');
    return res.json(getFallbackNews());
  }

  try {
    const prompt = `Provide the 5 latest news updates and major announcements regarding ISRO (Indian Space Research Organisation) from 2026 or late 2025.
Return the output strictly as a JSON array of objects with these exact keys:
"id" (unique string), "title" (string), "date" (string, e.g., 'June 15, 2026'), "snippet" (string, 2-3 detailed sentences), "url" (string, credible news source link or official ISRO link).
Do not include any markdown or code blocks around the JSON array, just return the plain JSON string. Ensure it is valid JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        tools: [{ googleSearch: {} }],
      }
    });

    const text = response.text?.trim() || '[]';
    // Double check we can parse it, then send
    const newsArray = JSON.parse(text);
    res.json(newsArray);
  } catch (error) {
    console.error('Error fetching live ISRO news from Gemini:', error);
    res.json(getFallbackNews());
  }
});

// 2. Live ISRO Statistics via Gemini Grounding
app.get('/api/stats', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    return res.json(getFallbackStats());
  }

  try {
    const prompt = `Provide the latest cumulative official space statistics for ISRO (Indian Space Research Organisation) as of 2026.
Return a single JSON object with these exact keys:
"totalSatellites" (number, total satellites launched by ISRO including domestic and foreign),
"successfulMissions" (number, successful spacecraft/launch missions),
"activeSatellites" (number, current active Indian operational satellites),
"launchVehiclesCount" (number, distinct launch vehicle types developed),
"internationalCustomers" (number, total number of foreign customer satellites launched, usually 420+),
"totalLaunches" (number, total launch attempts from Sriharikota).
Do not include any markdown or wrapping, just plain JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        tools: [{ googleSearch: {} }],
      }
    });

    const text = response.text?.trim() || '{}';
    const statsObj = JSON.parse(text);
    res.json(statsObj);
  } catch (error) {
    console.error('Error fetching live stats:', error);
    res.json(getFallbackStats());
  }
});

// 3. User Tributes
app.get('/api/tributes', (req, res) => {
  try {
    const tributesData = fs.readFileSync(TRIBUTES_FILE, 'utf8');
    res.json(JSON.parse(tributesData));
  } catch (error) {
    res.status(500).json({ error: 'Failed to read tributes data' });
  }
});

app.post('/api/tributes', (req, res) => {
  const { name, message, category, rating } = req.body;
  if (!name || !message || !category) {
    return res.status(400).json({ error: 'Name, message and category are required' });
  }

  try {
    const tributesData = fs.readFileSync(TRIBUTES_FILE, 'utf8');
    const tributes = JSON.parse(tributesData);

    const newTribute = {
      id: `t_${Date.now()}`,
      name,
      message,
      category,
      rating: Number(rating) || 5,
      date: new Date().toISOString().split('T')[0]
    };

    tributes.unshift(newTribute);
    fs.writeFileSync(TRIBUTES_FILE, JSON.stringify(tributes, null, 2));
    res.status(201).json(newTribute);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save tribute' });
  }
});

// 4. Quiz Leaderboard
app.get('/api/quiz-leaderboard', (req, res) => {
  try {
    const leaderboardData = fs.readFileSync(LEADERBOARD_FILE, 'utf8');
    res.json(JSON.parse(leaderboardData));
  } catch (error) {
    res.status(500).json({ error: 'Failed to read leaderboard' });
  }
});

app.post('/api/quiz-leaderboard', (req, res) => {
  const { name, score, total } = req.body;
  if (!name || score === undefined || total === undefined) {
    return res.status(400).json({ error: 'Name, score and total questions are required' });
  }

  try {
    const leaderboardData = fs.readFileSync(LEADERBOARD_FILE, 'utf8');
    const leaderboard = JSON.parse(leaderboardData);

    const newEntry = {
      name,
      score: Number(score),
      total: Number(total),
      date: new Date().toISOString().split('T')[0]
    };

    leaderboard.push(newEntry);
    // Sort leaderboard by score desc, date desc
    leaderboard.sort((a: any, b: any) => b.score - a.score);
    // Slice to top 15
    const topLeaderboard = leaderboard.slice(0, 15);

    fs.writeFileSync(LEADERBOARD_FILE, JSON.stringify(topLeaderboard, null, 2));
    res.status(201).json(topLeaderboard);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save leaderboard score' });
  }
});

// Fallback functions
function getFallbackNews() {
  return [
    {
      id: 'f1',
      title: 'ISRO Gears Up for Upcoming Gaganyaan Humanoid Uncrewed Test Flight',
      date: 'June 18, 2026',
      snippet: 'ISRO official reports state that the robotic payload "Vyommitra" has passed critical environmental simulations. The uncrewed mission is targeted to launch later this year to test cabin pressure, life support, and landing retrieval systems.',
      url: 'https://www.isro.gov.in/'
    },
    {
      id: 'f2',
      title: 'Chandrayaan-4 Spacecraft Design and Soil Capture Arm Enter Simulation Phase',
      date: 'May 28, 2026',
      snippet: 'The sample retrieval robotic arms for the joint Chandrayaan-4 lunar project are undergoing intense physical simulations at URSC Bengaluru. The mission targets returning lunar polar core soil back to Earth safely.',
      url: 'https://www.isro.gov.in/'
    },
    {
      id: 'f3',
      title: 'Commercial Satellite Launches Reach New Heights with NSIL Collaborations',
      date: 'April 12, 2026',
      snippet: 'NewSpace India Limited (NSIL) has lined up 3 major heavy satellite commercial launches using the LVM3. Negotiations with global telecommunication companies confirm an expanding global demand for ISRO\'s highly cost-effective launch orbits.',
      url: 'https://www.isro.gov.in/'
    }
  ];
}

function getFallbackStats() {
  return {
    totalSatellites: 502,
    successfulMissions: 124,
    activeSatellites: 54,
    launchVehiclesCount: 6,
    internationalCustomers: 432,
    totalLaunches: 96
  };
}

// --- Vite Middleware Setup ---

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
