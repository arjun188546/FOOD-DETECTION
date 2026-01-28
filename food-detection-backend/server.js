const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const crypto = require('crypto');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Database setup
let db;
(async () => {
    db = await open({
        filename: './food_data.db',
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS food_cache (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            image_hash TEXT UNIQUE,
            food_name TEXT,
            data JSON,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_food_name ON food_cache(food_name);
    `);
    console.log('SQLite Database initialized');
})();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/analyze-food', async (req, res) => {
    try {
        const { imageBase64 } = req.body;

        if (!imageBase64) {
            return res.status(400).json({ error: 'No image data provided' });
        }

        // 1. Generate hash for the image to check for exact duplicates
        const imageHash = crypto.createHash('sha256').update(imageBase64).digest('hex');

        // 2. Check if exact image already exists in cache
        const existingImage = await db.get('SELECT data FROM food_cache WHERE image_hash = ?', [imageHash]);
        if (existingImage) {
            console.log('Returning exact image match from cache');
            return res.json(JSON.parse(existingImage.data));
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        const prompt = `You are a food expert with knowledge of cuisines from around the world. Analyze this food image and identify the SPECIFIC dish name, not just generic descriptions.

IMPORTANT INSTRUCTIONS:
- Identify the EXACT dish name if possible (e.g., "Chicken Alfaham", "Chicken Biryani", "Butter Chicken") instead of generic names (e.g., "grilled chicken", "rice dish")
- Consider regional and cultural food variations (Indian, Middle Eastern, Chinese, Japanese, Italian, Mexican, etc.)
- If you can identify the cuisine type or preparation style, include it in the name
- Look for distinctive characteristics like marinades, cooking methods, garnishes, and presentation style

Provide detailed information in JSON format with this structure:
{
  "foodName": "SPECIFIC dish name",
  "cuisine": "cuisine type",
  "confidence": "high/medium/low",
  "calories": "estimated calories",
  "nutritionalInfo": {
    "protein": "grams",
    "carbs": "grams",
    "fat": "grams",
    "fiber": "grams",
    "servingSize": "serving size description"
  },
  "ingredients": ["list", "of", "ingredients"],
  "description": "brief description"
}

If this is not a food item, return a JSON explaining it is not food.
Provide only the JSON object, no additional text.`;

        // 3. Call Gemini
        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    data: imageBase64,
                    mimeType: 'image/jpeg',
                },
            },
        ]);

        const response = await result.response;
        const text = response.text();

        // Clean and parse JSON
        const cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        const foodData = JSON.parse(cleanText);

        const foodName = foodData.foodName;

        // 4. Check if record for this food name already exists (per user request)
        const existingFood = await db.get('SELECT data FROM food_cache WHERE food_name = ?', [foodName]);

        if (existingFood && foodName !== 'Not a food item') {
            console.log(`Returning cached data for food name: ${foodName}`);
            // Save this image hash too for future exact matches
            await db.run(
                'INSERT OR IGNORE INTO food_cache (image_hash, food_name, data) VALUES (?, ?, ?)',
                [imageHash, foodName, existingFood.data]
            );
            return res.json(JSON.parse(existingFood.data));
        }

        // 5. If new, save to database
        if (foodName !== 'Not a food item') {
            await db.run(
                'INSERT INTO food_cache (image_hash, food_name, data) VALUES (?, ?, ?)',
                [imageHash, foodName, JSON.stringify(foodData)]
            );
        }

        res.json(foodData);
    } catch (error) {
        console.error('Backend Error:', error);
        res.status(500).json({ error: 'Internal Server Error', message: error.message });
    }
});

app.listen(port, () => {
    console.log(`Secure Backend listening at http://localhost:${port}`);
});
