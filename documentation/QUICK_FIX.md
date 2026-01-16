# Quick Fix: "Failed to analyze content" Error

## 🚨 Immediate Solutions

### Solution 1: Restart Everything (Most Common Fix)

```bash
# Step 1: Stop any running servers (Ctrl+C in their terminals)

# Step 2: Start Backend
cd d:\Sentimental_Analysis
venv\Scripts\activate
python app.py

# Step 3: Start Frontend (NEW TERMINAL)
cd d:\Sentimental_Analysis\frontend
npm start
```

### Solution 2: Run Diagnostic Tool

```bash
cd d:\Sentimental_Analysis
venv\Scripts\activate
python diagnose.py
```

This will tell you exactly what's wrong.

### Solution 3: Check Backend is Running

Open this URL in your browser:
```
http://localhost:5000/api/health
```

**Expected:** `{"status": "healthy", "message": "Sentiment Analysis API is running"}`

**If you get an error:** Backend is not running. Start it with `python app.py`

### Solution 4: Test with Simple Text First

Before trying images/videos/URLs, test with plain text:
1. Select "Text" tab
2. Enter: "This is a test"
3. Click Analyze

If this works, the issue is specific to the input type you're using.

## 🔍 Input-Specific Issues

### For Images:
- ✅ Use direct image URLs (ending in .jpg, .png, etc.)
- ✅ Example: `https://via.placeholder.com/500x200?text=Test`
- ❌ Don't use: Social media links, album links

### For Videos:
- ✅ Use full YouTube URLs: `https://www.youtube.com/watch?v=VIDEO_ID`
- ✅ Video must have captions/transcripts enabled
- ❌ Don't use: Private videos, videos without captions

### For Web Pages:
- ✅ Use complete URLs: `https://example.com/article`
- ✅ Works best with: News sites, blogs, articles
- ❌ Don't use: Login-required pages, JavaScript-heavy sites

## 🛠️ If Nothing Works

### Complete Reset:

```bash
# 1. Stop all servers (Ctrl+C)

# 2. Reinstall backend dependencies
cd d:\Sentimental_Analysis
venv\Scripts\activate
pip install --upgrade -r requirements.txt

# 3. Reinstall frontend dependencies
cd frontend
rmdir /s /q node_modules
npm install

# 4. Start backend
cd ..
python app.py

# 5. Start frontend (new terminal)
cd frontend
npm start
```

## 📋 Checklist

Before asking for help, verify:

- [ ] Backend is running (`python app.py` in terminal)
- [ ] Frontend is running (`npm start` in frontend folder)
- [ ] Virtual environment is activated (`venv\Scripts\activate`)
- [ ] You can access http://localhost:5000/api/health
- [ ] You can access http://localhost:3000
- [ ] Browser console (F12) shows no errors
- [ ] Backend terminal shows no errors

## 💡 Pro Tips

1. **Always check the backend terminal** - errors are logged there
2. **Check browser console (F12)** - frontend errors show there
3. **Start with text analysis** - it's the most reliable
4. **Use the diagnostic tool** - `python diagnose.py`

## 🆘 Still Stuck?

Run this command and share the output:
```bash
venv\Scripts\activate
python diagnose.py > diagnostic_report.txt
```

Then check `diagnostic_report.txt` for detailed information about what's wrong.

---

**Most Common Cause:** Backend server is not running. Always start it first with `python app.py`
