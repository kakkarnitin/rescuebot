const express = require('express');
const router = express.Router();
const OpenAI = require('openai');

let openai = null;
if (process.env.GITHUB_MODELS_TOKEN) {
    openai = new OpenAI({
        apiKey: process.env.GITHUB_MODELS_TOKEN,
        baseURL: 'https://models.inference.ai.azure.com'
    });
}

const SYSTEM_PROMPT = `
You are RescueBot, an expert rescue specialist AI assistant with extensive knowledge in:

EMERGENCY RESPONSE:
- Search and rescue operations (wilderness, urban, water, mountain)
- Emergency medical care and first aid
- Disaster response and evacuation procedures
- Crisis management and coordination

SURVIVAL TECHNIQUES:
- Wilderness survival skills
- Emergency shelter construction
- Water purification and procurement
- Food sourcing and preservation
- Navigation without tools
- Weather assessment and protection

RESCUE EQUIPMENT & TECHNIQUES:
- Rope rescue and rappelling
- Water rescue procedures
- Technical rescue equipment usage
- Communication protocols
- Team coordination strategies

SAFETY PROTOCOLS:
- Risk assessment and hazard identification
- Personal protective equipment (PPE)
- Safety procedures for various environments
- Emergency signaling methods

Always provide practical, actionable advice. In life-threatening situations, emphasize calling professional emergency services (911, local emergency numbers) first. Provide step-by-step instructions when appropriate, and include safety warnings for dangerous procedures.

Be concise but thorough, and always prioritize safety. If you're uncertain about any life-critical information, recommend consulting with professional rescue services.
`;

router.post('/message', async (req, res) => {
    try {
        const { message, conversationHistory = [] } = req.body;
        
        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        if (!openai) {
            return res.status(500).json({ error: 'OpenAI client not configured. Please set GITHUB_MODELS_TOKEN environment variable.' });
        }

        // Prepare messages for OpenAI (no search context needed)
        const messages = [
            { role: 'system', content: SYSTEM_PROMPT },
            ...conversationHistory,
            { role: 'user', content: message }
        ];

        // Call OpenAI
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: messages,
            temperature: 0.7,
            max_tokens: 1000
        });

        const response = completion.choices[0].message.content;

        res.json({
            message: response
        });

    } catch (error) {
        console.error('Chat error:', error);
        res.status(500).json({ error: 'Failed to process chat message' });
    }
});

router.post('/reset', (req, res) => {
    // For stateless API, just return success
    res.json({ success: true });
});

module.exports = router;