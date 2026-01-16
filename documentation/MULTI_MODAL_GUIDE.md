# Multi-Modal Input Guide

Your Sentiment Analysis system now supports **multiple input types**! Analyze text from various sources including images, videos, and web pages.

## 🎯 Supported Input Types

### 1. **Text** (Direct Input)
- Type or paste text directly
- Best for: Reviews, social media posts, articles, comments
- **Example:**
  ```
  "This product is amazing! Highly recommend it to everyone."
  ```

### 2. **Image** (OCR - Optical Character Recognition)
- Extract text from images containing text
- Supports: Screenshots, memes, infographics, documents
- **Requirements:** Tesseract OCR (optional, for better accuracy)
- **Example URLs:**
  ```
  https://example.com/screenshot.png
  https://i.imgur.com/example.jpg
  ```

### 3. **Video** (Transcript Extraction)
- Extract transcripts from YouTube videos
- Analyzes spoken content automatically
- **Supported:** YouTube videos with captions/transcripts
- **Example URLs:**
  ```
  https://www.youtube.com/watch?v=dQw4w9WgXcQ
  https://youtu.be/dQw4w9WgXcQ
  ```

### 4. **Web Page** (Content Extraction)
- Extract main content from any web page
- Best for: News articles, blog posts, documentation
- **Example URLs:**
  ```
  https://www.bbc.com/news/article-example
  https://medium.com/@author/article-title
  ```

## 🚀 How to Use

### Using the Web Interface

1. **Open the application** at http://localhost:3000
2. **Select input type** using the tabs:
   - 📄 Text
   - 🖼️ Image
   - 🎥 Video
   - 🔗 Web Page
3. **Enter your content:**
   - For Text: Type or paste directly
   - For Image/Video/URL: Enter the URL
4. **Click "Analyze"**
5. **View results** with sentiment and truthfulness scores

### Using the API

#### Analyze Text
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "type": "text",
    "text": "Your text here"
  }'
```

#### Analyze Image
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "type": "image",
    "url": "https://example.com/image.jpg"
  }'
```

#### Analyze Video
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "type": "video",
    "url": "https://www.youtube.com/watch?v=VIDEO_ID"
  }'
```

#### Analyze Web Page
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "type": "url",
    "url": "https://example.com/article"
  }'
```

## 📊 Response Format

All input types return the same analysis structure:

```json
{
  "input_type": "image|video|url|text",
  "text": "Extracted or provided text...",
  "full_text_length": 1234,
  "sentiment": {
    "label": "positive|negative|neutral",
    "score": 0.85,
    "confidence": 0.92
  },
  "factCheck": {
    "label": "likely_true|likely_false|uncertain",
    "confidence": 0.78,
    "indicators": [...]
  },
  "extraction": {
    "success": true,
    "metadata": {
      "title": "Source title",
      "url": "Source URL",
      "platform": "YouTube"
    }
  }
}
```

## 🔧 Setup Requirements

### For Image Analysis (OCR)

**Windows:**
1. Download Tesseract OCR: https://github.com/UB-Mannheim/tesseract/wiki
2. Install to default location: `C:\Program Files\Tesseract-OCR\`
3. The system will automatically detect it

**Note:** The system will work without Tesseract but with reduced accuracy.

### For Video Analysis
- No additional setup required
- Works with YouTube videos that have captions/transcripts
- Automatically tries both manual and auto-generated captions

### For Web Page Analysis
- No additional setup required
- Works with most public web pages
- Extracts main article content automatically

## 💡 Use Cases

### 1. Social Media Monitoring
- Analyze sentiment in screenshots of social media posts
- Check truthfulness of viral images with text
- Monitor brand mentions across platforms

### 2. Video Content Analysis
- Analyze sentiment in YouTube video transcripts
- Fact-check educational content
- Monitor product review videos

### 3. News & Article Analysis
- Verify news article sentiment and credibility
- Compare coverage across different sources
- Track sentiment trends over time

### 4. Research & Documentation
- Extract and analyze text from research papers
- Process scanned documents
- Analyze presentation slides

## ⚠️ Limitations

### Image Analysis
- Requires clear, readable text in images
- Works best with high-resolution images
- May struggle with handwriting or stylized fonts
- Tesseract installation recommended for best results

### Video Analysis
- Only supports YouTube videos currently
- Requires video to have captions/transcripts
- Auto-generated captions may have transcription errors
- Long videos may take time to process

### Web Page Analysis
- Some websites may block automated access
- Dynamic content (JavaScript) may not be extracted
- Paywalled content cannot be accessed
- May include navigation/footer text

### General
- All analysis is AI-based and not 100% accurate
- Context and sarcasm may affect results
- Multiple languages not fully supported yet

## 🎓 Examples

### Example 1: Analyzing a Meme
```
Input Type: Image
URL: https://i.imgur.com/example-meme.jpg
Result: Extracts text from meme → Analyzes sentiment and truthfulness
```

### Example 2: YouTube Video Review
```
Input Type: Video
URL: https://www.youtube.com/watch?v=product-review
Result: Extracts transcript → Analyzes reviewer's sentiment
```

### Example 3: News Article
```
Input Type: Web Page
URL: https://news-site.com/breaking-news
Result: Extracts article text → Checks for bias and credibility
```

### Example 4: Screenshot Analysis
```
Input Type: Image
URL: https://example.com/twitter-screenshot.png
Result: Reads tweet text → Analyzes sentiment and verifies claims
```

## 🔍 Troubleshooting

### Image Analysis Issues
**Problem:** "No text found in image"
- **Solution:** Ensure image contains readable text
- Try a higher resolution image
- Check if Tesseract is installed

**Problem:** "Tesseract OCR not installed"
- **Solution:** Install Tesseract from the link above
- Or continue without it (reduced accuracy)

### Video Analysis Issues
**Problem:** "No transcript available"
- **Solution:** Video may not have captions
- Try a different video with captions enabled
- Check if video is publicly accessible

**Problem:** "Could not extract YouTube video ID"
- **Solution:** Verify the URL format
- Use the full YouTube URL, not shortened links

### Web Page Issues
**Problem:** "Failed to fetch URL"
- **Solution:** Check if URL is accessible
- Verify internet connection
- Some sites may block automated access

**Problem:** "No content found at URL"
- **Solution:** Page may be dynamic (JavaScript-heavy)
- Try a different article or blog post
- Ensure URL is correct and public

## 📝 Best Practices

1. **Use High-Quality Sources**
   - Clear images for OCR
   - Videos with good audio quality
   - Well-structured web pages

2. **Verify URLs**
   - Ensure URLs are publicly accessible
   - Use direct links to content
   - Avoid shortened URLs when possible

3. **Understand Limitations**
   - AI analysis is not perfect
   - Use results as guidance, not absolute truth
   - Cross-reference important findings

4. **Optimize Performance**
   - Long videos take more time
   - Large images may be slower
   - Consider text input for fastest results

## 🆕 What's New

- ✅ Multi-modal input support (Text, Image, Video, URL)
- ✅ OCR for image text extraction
- ✅ YouTube transcript extraction
- ✅ Web page content extraction
- ✅ Enhanced UI with input type tabs
- ✅ Source metadata display
- ✅ Improved error handling

## 🔮 Coming Soon

- [ ] Support for more video platforms (Vimeo, TikTok)
- [ ] Direct file upload for images
- [ ] Audio file analysis
- [ ] PDF document analysis
- [ ] Multi-language support
- [ ] Batch processing for multiple URLs

---

**Need Help?** Check the main README.md or open an issue on GitHub.
