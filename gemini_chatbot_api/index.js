import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';


//====Tambahan ========================
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_Key});

const GEMINI_MODEL = 'gemini-2.5-flash';

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/api/chat', async (req, res) => {
    const { messages } = req.body;
    try {
        if(!Array.isArray(messages)) {
            return res.status(400).json({ error: 'Messages must be an array!' });
        }

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: messages
        });
        res.status(200).json({ result: response.text ?? '' });
    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({ error: error.message });
    }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
