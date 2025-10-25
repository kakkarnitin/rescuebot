# RescueBot - Emergency & Survival Specialist

An AI-powered rescue specialist chatbot built with Node.js and vanilla JavaScript. RescueBot provides expert guidance on emergency response, survival techniques, rescue operations, and safety protocols.

## 🚨 Features

- **Emergency Response**: Search and rescue operations, crisis management
- **Survival Skills**: Wilderness survival, shelter building, water purification
- **First Aid**: Medical emergency procedures and treatment guidance
- **Safety Protocols**: Risk assessment, hazard identification, PPE guidance
- **Rescue Techniques**: Rope rescue, water rescue, technical equipment usage
- Real-time conversation with emergency-focused responses
- Clean, responsive interface with emergency-themed design

## ⚠️ Important Disclaimer

**RescueBot is for educational and informational purposes only. In actual life-threatening emergencies, always call 911 or your local emergency services immediately. This bot should not replace professional medical advice or emergency response services.**

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set your GitHub Models token:
   ```
   GITHUB_MODELS_TOKEN=your_github_token_here
   ```

3. **Run the application:**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

4. **Access the application:**
   Open your browser and navigate to `http://localhost:3000`

## Configuration

### GitHub Models Token

You need a GitHub Models token to use the AI features. You can get one by:

1. Going to GitHub Models
2. Following the authentication process  
3. Getting your API token

### Environment Variables

- `GITHUB_MODELS_TOKEN`: Your GitHub Models API token
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment mode (development/production)

## Usage

### Emergency & Rescue Consultation

- Ask about emergency response procedures
- Get guidance on survival techniques and wilderness skills
- Learn about first aid and medical emergency procedures
- Understand safety protocols for various situations
- Get advice on rescue equipment and techniques
- Use the "New Chat" button to start fresh consultations

**Example Topics:**
- "What should I do if someone is having a heart attack?"
- "How to build an emergency shelter in cold weather?"
- "Steps for water rescue procedures"
- "How to signal for help in the wilderness?"

## Project Structure

```
ChatApp-NodeJS/
├── server.js              # Main Express server
├── routes/                # API route handlers
│   └── chat.js            # Chat endpoints
├── public/                # Static frontend files
│   ├── index.html         # Main HTML page
│   ├── css/               # Stylesheets
│   └── js/                # Client-side JavaScript
└── README.md              # This file
```

## API Endpoints

- `POST /api/chat/message` - Send chat messages
- `POST /api/chat/reset` - Reset conversation

## Dependencies

### Backend
- express: Web framework
- openai: OpenAI API client
- cors: Cross-origin resource sharing
- dotenv: Environment variable management

### Frontend
- Vanilla JavaScript (no framework dependencies)
- CSS with responsive design

## License

This project maintains the same license as the original version.