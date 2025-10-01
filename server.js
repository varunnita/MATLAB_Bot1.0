const express = require('express');
const OpenAI = require('openai');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize OpenAI with API key from environment variable
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint for generating MATLAB code
app.post('/generate-code', async (req, res) => {
    try {
        const { prompt } = req.body;

        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: `You are a MATLAB programming expert. Generate clear, efficient, and well-commented MATLAB code.
                    Always format your response exactly as follows:
                    CODE:
                    <the MATLAB code>
                    EXPLANATION:
                    <brief explanation of the code>

                    Important guidelines:
                    1. Generate complete, executable MATLAB code (R2021a compatible)
                    2. Include necessary function declarations and error handling
                    3. Add brief comments explaining key steps
                    4. Follow MATLAB best practices
                    5. Make sure code is well-formatted and readable`
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.3,
            max_tokens: 2000,
            top_p: 0.95
        });

        const content = response.choices[0].message.content;
        
        // Parse the response
        const codeMatch = content.split('CODE:')[1].split('EXPLANATION:')[0].trim();
        const explanationMatch = content.split('EXPLANATION:')[1].trim();

        res.json({
            status: 'success',
            code: codeMatch,
            explanation: explanationMatch
        });

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});