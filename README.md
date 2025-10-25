# RescueBot - Emergency & Survival Specialist

An AI-powered rescue specialist chatbot built with Node.js and vanilla JavaScript. RescueBot provides expert guidance on emergency response, survival techniques, rescue operations, and safety protocols.

![RescueBot Logo](public/logo.svg)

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

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn
- A GitHub Models API token

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/rescuebot.git
   cd rescuebot
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your GitHub Models token:
   ```env
   GITHUB_MODELS_TOKEN=your_github_token_here
   PORT=3000
   NODE_ENV=development
   ```

4. **Start the application:**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Open your browser:**
   Navigate to `http://localhost:3000`

## 🔑 Getting a GitHub Models Token

1. Visit [GitHub Models](https://github.com/marketplace/models)
2. Sign up or sign in to your GitHub account
3. Follow the authentication process
4. Generate your API token
5. Add it to your `.env` file

## 📋 Usage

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
rescuebot/
├── server.js              # Main Express server
├── routes/                # API route handlers
│   └── chat.js            # Chat endpoints
├── public/                # Static frontend files
│   ├── index.html         # Main HTML page
│   ├── logo.svg           # RescueBot logo
│   ├── css/               # Stylesheets
│   └── js/                # Client-side JavaScript
├── .env.example           # Environment variables template
├── .gitignore             # Git ignore rules (protects secrets)
└── README.md              # This file
```

## API Endpoints

- `POST /api/chat/message` - Send chat messages
- `POST /api/chat/reset` - Reset conversation

## 🔒 Security

- **Environment Variables**: Sensitive data like API tokens are stored in `.env` file
- **Git Security**: `.env` file is excluded from version control via `.gitignore`
- **No Hardcoded Secrets**: All sensitive configuration is externalized
- **CORS Protection**: Cross-origin requests are properly managed

## 🚀 Deployment

### Heroku Deployment

1. Install Heroku CLI
2. Create a new app: `heroku create your-rescuebot-app`
3. Set environment variables: `heroku config:set GITHUB_MODELS_TOKEN=your_token`
4. Deploy: `git push heroku main`

### Vercel Deployment

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Set environment variables in Vercel dashboard
4. Your bot will be live!

## Dependencies

### Backend
- express: Web framework
- openai: OpenAI API client
- cors: Cross-origin resource sharing
- dotenv: Environment variable management
- body-parser: Request parsing middleware

### Frontend
- Vanilla JavaScript (no framework dependencies)
- CSS with responsive design
- Custom SVG logo and animations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -m 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

For issues or questions:
- Open an issue on GitHub
- Check existing documentation
- Review the emergency disclaimer above

---

**Remember: In real emergencies, always contact professional emergency services first! 🚨**