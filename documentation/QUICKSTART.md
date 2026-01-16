# Quick Start Guide

Get your Sentiment Analysis & Fact Checker up and running in minutes!

## Prerequisites

Make sure you have installed:
- **Python 3.8+** - [Download here](https://www.python.org/downloads/)
- **Node.js 16+** - [Download here](https://nodejs.org/)

## Setup (First Time Only)

### Option 1: Automated Setup (Windows)

Simply double-click `setup.bat` and wait for it to complete.

### Option 2: Manual Setup

1. **Backend Setup**:
   ```bash
   # Create virtual environment
   python -m venv venv
   
   # Activate it (Windows)
   venv\Scripts\activate
   
   # Install dependencies
   pip install -r requirements.txt
   
   # Create environment file
   copy .env.example .env
   ```

2. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   cd ..
   ```

## Running the Application

### Option 1: Using Batch Files (Windows)

1. Double-click `run_backend.bat` to start the API server
2. Double-click `run_frontend.bat` to start the web interface
3. Your browser will open automatically at `http://localhost:3000`

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
venv\Scripts\activate
python app.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## Testing the API

After starting the backend, run the test script:
```bash
venv\Scripts\activate
python test_api.py
```

## First Use

The first time you run the application, it will download the required AI models (~500MB). This is a one-time download and may take a few minutes depending on your internet connection.

## Usage

1. Open `http://localhost:3000` in your browser
2. Type or paste text into the input box
3. Click "Analyze"
4. View the results:
   - **Sentiment**: Positive, Negative, or Neutral
   - **Truthfulness**: Likely True, Likely False, or Uncertain
   - **Confidence Scores**: How confident the AI is in its predictions

## Example Texts to Try

### Positive & Credible
```
According to a recent study published in Nature, regular exercise significantly improves mental health and cognitive function in adults.
```

### Negative & Suspicious
```
SHOCKING!!! You won't believe what scientists don't want you to know about this miracle cure!!! Click here NOW!!!
```

### Neutral
```
The quarterly meeting is scheduled for next Tuesday at 3 PM in the main conference room.
```

## Troubleshooting

### Backend won't start
- Make sure Python 3.8+ is installed: `python --version`
- Check if port 5000 is available
- Activate virtual environment first

### Frontend won't start
- Make sure Node.js is installed: `node --version`
- Try deleting `frontend/node_modules` and running `npm install` again
- Check if port 3000 is available

### Models not downloading
- Check your internet connection
- Ensure you have at least 1GB of free disk space
- Try running: `python -c "from models.sentiment_analyzer import SentimentAnalyzer; SentimentAnalyzer()"`

### API connection error
- Make sure the backend is running on port 5000
- Check if `http://localhost:5000/api/health` returns a response

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Explore the API endpoints for integration
- Check out the code to understand how it works

## Need Help?

If you encounter any issues, please open an issue on GitHub with:
- Your operating system
- Python version (`python --version`)
- Node.js version (`node --version`)
- Error message or screenshot
