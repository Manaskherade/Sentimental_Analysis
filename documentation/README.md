# Sentiment Analysis & Fact Checker

An advanced AI-powered tool that performs sentiment analysis and fact-checking on text content. This application uses state-of-the-art transformer models (BERT, DistilBERT) combined with heuristic analysis to detect emotional tone and assess content truthfulness.

## 📚 Documentation

**Quick Links:**
- 🚀 [Quick Start Guide](documentation/QUICKSTART.md) - Get started in minutes
- 📖 [Multi-Modal Guide](documentation/MULTI_MODAL_GUIDE.md) - Use text, images, videos, and URLs
- 🔧 [Troubleshooting](documentation/TROUBLESHOOTING.md) - Fix common issues
- 📋 [All Documentation](documentation/) - Complete documentation index

## Features

- **Sentiment Analysis**: Detects positive, negative, or neutral sentiment using transformer models
- **Fact Checking**: Analyzes text patterns and credibility indicators to assess truthfulness
- **Multi-Modal Input**: Analyze text, images (OCR), YouTube videos, and web pages
- **Modern Web Interface**: Beautiful React-based UI with real-time analysis
- **REST API**: Easy-to-use API endpoints for integration
- **Batch Processing**: Analyze multiple texts at once
- **Confidence Scores**: Get detailed confidence metrics for all predictions

## Tech Stack

### Backend
- **Python 3.8+**
- **Flask**: Web framework
- **Transformers (Hugging Face)**: Pre-trained models for NLP
- **PyTorch**: Deep learning framework
- **TextBlob**: Natural language processing
- **NLTK**: Text processing utilities

### Frontend
- **React 18**: Modern UI framework
- **TailwindCSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icons
- **Axios**: HTTP client

## Installation

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- pip (Python package manager)
- npm or yarn

### Backend Setup

1. **Clone the repository** (if not already done):
   ```bash
   git clone <your-repo-url>
   cd Sentimental_Analysis
   ```

2. **Create a virtual environment**:
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment**:
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Create environment file**:
   ```bash
   copy .env.example .env
   ```

6. **Download required models** (first run will download automatically):
   ```bash
   python -c "from models.sentiment_analyzer import SentimentAnalyzer; SentimentAnalyzer()"
   ```

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create environment file** (optional):
   ```bash
   # Create .env file in frontend directory
   echo REACT_APP_API_URL=http://localhost:5000 > .env
   ```

## Usage

### Running the Application

#### Start Backend Server

From the root directory:
```bash
# Activate virtual environment first
venv\Scripts\activate

# Run Flask server
python app.py
```

The API will be available at `http://localhost:5000`

#### Start Frontend Development Server

In a new terminal, from the frontend directory:
```bash
cd frontend
npm start
```

The web interface will open at `http://localhost:3000`

### API Endpoints

#### Health Check
```bash
GET /api/health
```

#### Analyze Single Text
```bash
POST /api/analyze
Content-Type: application/json

{
  "text": "Your text to analyze here"
}
```

**Response:**
```json
{
  "text": "Your text to analyze here",
  "sentiment": {
    "label": "positive",
    "score": 0.85,
    "confidence": 0.92,
    "details": {...}
  },
  "factCheck": {
    "label": "likely_true",
    "confidence": 0.78,
    "reasoning": "Combined heuristic and ML analysis",
    "indicators": [...]
  },
  "overall": {
    "sentiment_label": "positive",
    "sentiment_score": 0.85,
    "truthfulness": "likely_true",
    "confidence": 0.78
  }
}
```

#### Batch Analysis
```bash
POST /api/batch-analyze
Content-Type: application/json

{
  "texts": ["Text 1", "Text 2", "Text 3"]
}
```

### Using the Web Interface

1. Open `http://localhost:3000` in your browser
2. Enter or paste text in the input area
3. Click "Analyze" button
4. View comprehensive results including:
   - Sentiment classification (positive/negative/neutral)
   - Truthfulness assessment (likely true/false/uncertain)
   - Confidence scores and detailed breakdowns
   - Key indicators and analysis methods

## How It Works

### Sentiment Analysis
1. **Transformer Model**: Uses DistilBERT fine-tuned on SST-2 dataset for accurate sentiment classification
2. **TextBlob Analysis**: Provides polarity and subjectivity scores as complementary metrics
3. **Combined Scoring**: Weights both approaches (70% transformer, 30% TextBlob) for robust results

### Fact Checking
1. **Heuristic Analysis**: Detects patterns associated with misinformation:
   - Clickbait language
   - Excessive punctuation/capitalization
   - Suspicious phrases
   - Credibility indicators (research, studies, citations)

2. **ML Model** (optional): Uses NLI models for semantic analysis
3. **Combined Assessment**: Provides confidence-weighted predictions

## Project Structure

```
Sentimental_Analysis/
├── app.py                      # Flask application
├── requirements.txt            # Python dependencies
├── .env.example               # Environment variables template
├── models/
│   ├── __init__.py
│   ├── sentiment_analyzer.py  # Sentiment analysis model
│   └── fact_checker.py        # Fact checking model
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js             # Main React component
│       ├── index.js
│       └── index.css          # Tailwind styles
└── README.md
```

## Examples

### Example 1: Positive Sentiment + Credible
```
Input: "According to a recent study published in Nature, regular exercise improves mental health and cognitive function."

Sentiment: Positive (0.87)
Truthfulness: Likely True (0.82)
```

### Example 2: Negative Sentiment + Suspicious
```
Input: "SHOCKING!!! You won't believe what scientists don't want you to know about this miracle cure!!!"

Sentiment: Negative (0.65)
Truthfulness: Likely False (0.91)
```

### Example 3: Neutral + Uncertain
```
Input: "The meeting is scheduled for tomorrow at 3 PM."

Sentiment: Neutral (0.52)
Truthfulness: Uncertain (0.50)
```

## Limitations

- **Fact checking is not definitive**: The tool provides likelihood assessments, not absolute truth verification
- **Context matters**: Sarcasm, irony, and cultural context may affect accuracy
- **Model bias**: Pre-trained models may have inherent biases from training data
- **Language support**: Currently optimized for English text
- **Internet required**: First run downloads models (~500MB)

## Future Enhancements

- [ ] Multi-language support
- [ ] Real-time fact verification against knowledge bases
- [ ] Browser extension
- [ ] API rate limiting and authentication
- [ ] User feedback loop for model improvement
- [ ] Export results to PDF/CSV
- [ ] Historical analysis tracking

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Acknowledgments

- Hugging Face Transformers library
- DistilBERT model by Hugging Face
- TextBlob by Steven Loria
- React and TailwindCSS communities

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Note**: This tool is designed to assist in content analysis but should not be the sole basis for determining truth or making important decisions. Always verify information through multiple reliable sources.