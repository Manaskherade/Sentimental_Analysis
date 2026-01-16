# Troubleshooting Guide

Common issues and solutions for the Sentiment Analysis system.

## ❌ "Failed to analyze content. Please try again."

This is a generic error message. Here are the most common causes and solutions:

### 1. Backend Server Not Running

**Symptom:** Error appears immediately when clicking "Analyze"

**Solution:**
```bash
# Start the backend server
cd d:\Sentimental_Analysis
venv\Scripts\activate
python app.py
```

**Verify:** Open http://localhost:5000/api/health in your browser. You should see:
```json
{"status": "healthy", "message": "Sentiment Analysis API is running"}
```

### 2. CORS Issues (Frontend Can't Connect)

**Symptom:** Error in browser console: "CORS policy" or "Network Error"

**Solution:**
- Make sure backend is running on port 5000
- Make sure frontend is running on port 3000
- Check if `flask-cors` is installed: `pip show flask-cors`

### 3. Missing Dependencies

**Symptom:** Backend crashes or shows import errors

**Solution:**
```bash
venv\Scripts\activate
pip install -r requirements.txt
```

**Verify all dependencies:**
```bash
python -c "from models.sentiment_analyzer import SentimentAnalyzer; from models.fact_checker import FactChecker; from models.image_analyzer import ImageAnalyzer; from models.video_analyzer import VideoAnalyzer; from models.url_analyzer import URLAnalyzer; print('All imports OK')"
```

### 4. Image Analysis Specific Errors

**Error:** "Tesseract OCR not installed"

**Solution (Optional - for better accuracy):**
1. Download Tesseract: https://github.com/UB-Mannheim/tesseract/wiki
2. Install to: `C:\Program Files\Tesseract-OCR\`
3. Restart the backend server

**Note:** Image analysis will still work without Tesseract, just with reduced accuracy.

**Error:** "No text found in image"

**Possible causes:**
- Image doesn't contain readable text
- Image resolution is too low
- Text is too stylized or handwritten

**Solution:**
- Use high-resolution images
- Ensure text is clear and readable
- Try a different image

### 5. Video Analysis Specific Errors

**Error:** "No transcript available for this video"

**Causes:**
- Video doesn't have captions enabled
- Video is private or restricted
- Video is not a YouTube video

**Solution:**
- Verify the video has captions (look for CC button on YouTube)
- Try a different video with captions
- Use the full YouTube URL format: `https://www.youtube.com/watch?v=VIDEO_ID`

**Error:** "Could not extract YouTube video ID"

**Solution:**
- Use the full YouTube URL, not shortened links
- Format: `https://www.youtube.com/watch?v=VIDEO_ID`
- Not: `youtu.be/VIDEO_ID` (though this should work)

### 6. Web Page Analysis Specific Errors

**Error:** "Failed to fetch URL"

**Causes:**
- URL is not accessible
- Website blocks automated access
- Network/firewall issues
- Invalid URL format

**Solution:**
- Verify URL is publicly accessible in your browser
- Check your internet connection
- Try a different website
- Use complete URL with `https://`

**Error:** "No content found at URL"

**Causes:**
- Page is JavaScript-heavy (dynamic content)
- Page structure is unusual
- Paywall or login required

**Solution:**
- Try a different article or blog post
- Use news sites or blogs (they work best)
- Avoid pages that require login

### 7. Text Too Long

**Symptom:** Analysis takes very long or times out

**Solution:**
- Transformer models have a 512 token limit
- Very long text is automatically truncated
- For best results, keep text under 2000 words

### 8. Empty Response

**Symptom:** Analysis completes but shows no results

**Check:**
1. Browser console for JavaScript errors (F12)
2. Network tab to see API response
3. Backend terminal for error messages

**Solution:**
```bash
# Restart both servers
# Backend
venv\Scripts\activate
python app.py

# Frontend (new terminal)
cd frontend
npm start
```

## 🔍 Debugging Steps

### Step 1: Check Backend Health

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{"status": "healthy", "message": "Sentiment Analysis API is running"}
```

### Step 2: Test Simple Text Analysis

```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d "{\"type\": \"text\", \"text\": \"This is a test\"}"
```

Should return sentiment and fact-check results.

### Step 3: Check Browser Console

1. Open browser DevTools (F12)
2. Go to Console tab
3. Try analyzing content
4. Look for error messages

### Step 4: Check Backend Logs

Look at the terminal where you ran `python app.py`. Errors will be printed there with full stack traces.

### Step 5: Verify Dependencies

```bash
venv\Scripts\activate
pip list
```

Check that all these are installed:
- flask
- flask-cors
- transformers
- torch
- pillow
- opencv-python
- pytesseract
- beautifulsoup4
- youtube-transcript-api

## 🐛 Common Error Messages

### "Missing text field in request"
**Cause:** Frontend sent wrong data format
**Solution:** Make sure you selected the correct input type

### "Text cannot be empty"
**Cause:** No text was entered
**Solution:** Enter some text before clicking Analyze

### "Image URL is required"
**Cause:** No URL provided for image analysis
**Solution:** Enter a valid image URL

### "Invalid URL format"
**Cause:** URL is malformed
**Solution:** Use complete URL: `https://example.com/page`

### "Unsupported input type"
**Cause:** Invalid type parameter
**Solution:** Use: text, image, video, or url

## 🔧 Advanced Troubleshooting

### Clear Browser Cache

Sometimes old JavaScript is cached:
1. Press Ctrl+Shift+Delete
2. Clear cached images and files
3. Refresh the page (Ctrl+F5)

### Reinstall Dependencies

```bash
# Backend
venv\Scripts\activate
pip uninstall -r requirements.txt -y
pip install -r requirements.txt

# Frontend
cd frontend
rmdir /s node_modules
npm install
```

### Check Port Conflicts

**Backend (Port 5000):**
```bash
netstat -ano | findstr :5000
```

**Frontend (Port 3000):**
```bash
netstat -ano | findstr :3000
```

If ports are in use, kill the process or change ports in `.env` and `frontend/.env`

### Enable Verbose Logging

In `app.py`, the debug mode is already enabled. Check the terminal output for detailed error messages.

### Test Individual Components

**Test Sentiment Analyzer:**
```python
from models.sentiment_analyzer import SentimentAnalyzer
analyzer = SentimentAnalyzer()
result = analyzer.analyze("This is great!")
print(result)
```

**Test Fact Checker:**
```python
from models.fact_checker import FactChecker
checker = FactChecker()
result = checker.check("This is a test")
print(result)
```

**Test Image Analyzer:**
```python
from models.image_analyzer import ImageAnalyzer
analyzer = ImageAnalyzer()
result = analyzer.analyze_image("https://via.placeholder.com/500x200?text=Test")
print(result)
```

## 📞 Getting Help

If you're still experiencing issues:

1. **Check the error message** in the backend terminal
2. **Check browser console** (F12) for frontend errors
3. **Run the test script:** `python test_multimodal.py`
4. **Verify all dependencies** are installed
5. **Try the basic text analysis** first before other types

### Collect Debug Information

When reporting issues, include:
- Python version: `python --version`
- Node version: `node --version`
- Operating system
- Error message from backend terminal
- Error message from browser console
- Steps to reproduce

## ✅ Quick Fixes Checklist

- [ ] Backend server is running (`python app.py`)
- [ ] Frontend server is running (`npm start`)
- [ ] All dependencies installed (`pip install -r requirements.txt`)
- [ ] Virtual environment activated (`venv\Scripts\activate`)
- [ ] Ports 5000 and 3000 are available
- [ ] Internet connection is working (for URL/video analysis)
- [ ] Using correct input format for each type
- [ ] Browser cache cleared
- [ ] No firewall blocking localhost connections

## 🎯 Prevention Tips

1. **Always activate virtual environment** before running Python commands
2. **Keep dependencies updated** but test after updates
3. **Use the test scripts** to verify functionality
4. **Check backend logs** when something doesn't work
5. **Start with text analysis** before trying other input types

---

**Still having issues?** Check the main README.md or create an issue with debug information.
