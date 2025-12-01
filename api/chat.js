// Server Proxy Vercel: api/chat.js
// Pastikan file ini berada di folder 'api/' di proyek Vercel Anda.

const fetch = require('node-fetch'); // Atau gunakan fetch native jika environment Node mendukung
const OPENAI_API_KEY = process.env.OPENAI_API_KEY; 
const OPENAI_ENDPOINT = 'https://api.openai.com/v1/chat/completions';

export default async function handler(req, res) {
    
    // PENTING: Header CORS untuk mengatasi "Failed to fetch" dan Preflight Error
    res.setHeader('Access-Control-Allow-Origin', '*'); 
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    // FIX: Tambahkan Authorization ke header yang diizinkan
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    // Tangani Preflight (OPTIONS)
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }
    
    // Periksa Kunci API Vercel
    if (!OPENAI_API_KEY) {
        return res.status(500).json({ error: 'Server config error: API Key is missing. Check Vercel Environment Variables.' });
    }

    try {
        const { messages, model = "gpt-3.5-turbo" } = req.body; 
        
        // Pastikan request body tidak kosong (opsional)
        if (!messages) {
             return res.status(400).json({ error: 'Request body must contain messages array.' });
        }

        // Panggil API OpenAI
        const openaiResponse = await fetch(OPENAI_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // Kunci rahasia di sini
                'Authorization': `Bearer ${OPENAI_API_KEY}`, 
            },
            body: JSON.stringify({ model: model, messages: messages }),
        });

        if (!openaiResponse.ok) {
            const errorData = await openaiResponse.json();
            // Meneruskan error OpenAI ke frontend
            return res.status(openaiResponse.status).json({ error: 'OpenAI API failed', details: errorData });
        }

        const data = await openaiResponse.json();
        // Mengirim respons sukses ke frontend
        res.status(200).json(data);

    } catch (error) {
        console.error('Unhandled Proxy Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}