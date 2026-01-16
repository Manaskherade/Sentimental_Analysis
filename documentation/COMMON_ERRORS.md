# Common Errors and Solutions

## ❌ "Failed to analyze content. Please try again."

### Root Cause
This error occurs when the **frontend cannot connect to the backend API**.

### Most Common Reasons:

#### 1. **Frontend is NOT Running** ⭐ MOST COMMON
**Symptom:** Error appears immediately when clicking "Analyze"

**Check:**
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000
```

**Solution:**
```bash
# Start the frontend
cd d:\Sentimental_Analysis\frontend
npm start
```

**Expected:** Browser opens at http://localhost:3000

---

#### 2. **Backend is NOT Running**
**Symptom:** Error appears after clicking "Analyze", network error in console

**Check:**
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# Or test the API directly
curl http://localhost:5000/api/health
```

**Solution:**
```bash
# Start the backend
cd d:\Sentimental_Analysis
venv\Scripts\activate
python app.py
```

**Expected:** Should see "Running on http://127.0.0.1:5000"

---

#### 3. **CORS Issues**
**Symptom:** Browser console shows "CORS policy" error

**Check:** Open browser DevTools (F12) → Console tab

**Solution:**
- Make sure `flask-cors` is installed: `pip show flask-cors`
- Restart the backend server
- Clear browser cache (Ctrl+Shift+Delete)

---

#### 4. **Wrong API URL**
**Symptom:** Network error, "ERR_CONNECTION_REFUSED"

**Check:** In `frontend/src/App.js`, line 20:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
```

**Solution:**
- Make sure it points to `http://localhost:5000`
- No trailing slash
- Backend must be running on port 5000

---

## 🔍 Step-by-Step Diagnosis

### Step 1: Check Backend Status
```bash
# Open browser and go to:
http://localhost:5000/api/health

# Expected response:
{"status": "healthy", "message": "Sentiment Analysis API is running"}
```

**If this fails:** Backend is not running → Start it with `python app.py`

### Step 2: Check Frontend Status
```bash
# Open browser and go to:
http://localhost:3000

# Expected: You should see the Sentiment Analysis interface
```

**If this fails:** Frontend is not running → Start it with `npm start` in frontend folder

### Step 3: Test API from Command Line
```bash
venv\Scripts\activate
python -c "import requests; r = requests.post('http://localhost:5000/api/analyze', json={'type': 'text', 'text': 'test'}); print(r.status_code, r.json())"
```

**Expected:** Status 200 with sentiment and fact-check results

**If this works but frontend doesn't:** CORS or frontend connection issue

### Step 4: Check Browser Console
1. Open the frontend (http://localhost:3000)
2. Press F12 to open DevTools
3. Go to Console tab
4. Try to analyze something
5. Look for error messages

**Common errors:**
- `net::ERR_CONNECTION_REFUSED` → Backend not running
- `CORS policy` → CORS issue, restart backend
- `Failed to fetch` → Network issue or wrong URL

---

## 🛠️ Complete Reset Procedure

If nothing works, do a complete reset:

```bash
# 1. Stop all servers (Ctrl+C in all terminals)

# 2. Backend reset
cd d:\Sentimental_Analysis
venv\Scripts\activate
pip install --upgrade -r requirements.txt
python app.py

# 3. Frontend reset (NEW TERMINAL)
cd d:\Sentimental_Analysis\frontend
npm install
npm start

# 4. Clear browser cache
# Press Ctrl+Shift+Delete → Clear cached images and files

# 5. Test
# Open http://localhost:3000
# Try analyzing: "This is a test"
```

---

## 📊 Quick Checklist

Before reporting an error, verify:

- [ ] Backend is running on port 5000
- [ ] Frontend is running on port 3000
- [ ] http://localhost:5000/api/health returns healthy status
- [ ] http://localhost:3000 shows the interface
- [ ] Virtual environment is activated (you see `(venv)` in terminal)
- [ ] No firewall blocking localhost connections
- [ ] Browser console (F12) shows no errors
- [ ] Using a modern browser (Chrome, Firefox, Edge)

---

## 🎯 Specific Error Messages

### "Please enter some text to analyze"
**Cause:** Text field is empty
**Solution:** Enter some text before clicking Analyze

### "Please enter a [type] URL"
**Cause:** URL field is empty for image/video/web page
**Solution:** Enter a valid URL

### "No text found in image"
**Cause:** Image doesn't contain readable text or OCR failed
**Solution:** 
- Use a clearer image
- Install Tesseract OCR for better results
- Try a different image

### "No transcript available for this video"
**Cause:** YouTube video doesn't have captions
**Solution:**
- Verify video has captions (CC button on YouTube)
- Try a different video
- Use full YouTube URL format

### "Failed to fetch URL"
**Cause:** Website is blocking access or URL is invalid
**Solution:**
- Verify URL is publicly accessible
- Try a different website
- Check internet connection

---

## 🔧 Advanced Debugging

### Enable Verbose Logging

**Backend:** Already enabled in `app.py` - check terminal output

**Frontend:** Check browser console (F12 → Console tab)

### Test Individual Components

**Test Sentiment Analyzer:**
```python
from models.sentiment_analyzer import SentimentAnalyzer
analyzer = SentimentAnalyzer()
result = analyzer.analyze("This is great!")
print(result)
```

**Test API Endpoint:**
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d "{\"type\": \"text\", \"text\": \"This is a test\"}"
```

**Test Frontend Connection:**
Open `test_frontend.html` in browser (created in root directory)

---

## 💡 Prevention Tips

1. **Always start backend BEFORE frontend**
2. **Keep both terminals open** to see errors
3. **Don't close terminals** while using the app
4. **Check terminal output** for error messages
5. **Use the diagnostic tool:** `python diagnose.py`

---

## 🆘 Still Not Working?

1. **Run diagnostic tool:**
   ```bash
   venv\Scripts\activate
   python -c "import requests; print(requests.get('http://localhost:5000/api/health').json())"
   ```

2. **Check both servers are running:**
   - Backend terminal should show Flask messages
   - Frontend terminal should show "Compiled successfully!"

3. **Try the test HTML file:**
   - Open `test_frontend.html` in browser
   - Click "Test Analysis"
   - If this works, issue is in React app

4. **Restart everything:**
   - Close all terminals
   - Start backend first
   - Then start frontend
   - Clear browser cache
   - Try again

---

## ✅ Success Indicators

You know it's working when:
- ✅ Backend terminal shows "Running on http://127.0.0.1:5000"
- ✅ Frontend terminal shows "Compiled successfully!"
- ✅ http://localhost:5000/api/health returns healthy
- ✅ http://localhost:3000 shows the interface
- ✅ Clicking "Analyze" shows results (not error)

---

**Remember:** The error "Failed to analyze content" is almost always because one of the servers is not running!
