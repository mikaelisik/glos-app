# Language Quiz App

A simple, mobile-friendly language quiz app for kids. Teachers create quizzes with English-Swedish word pairs, and students get a shareable link with all the quiz data encoded in the URL. **No database, no file uploads, no storage needed!**

## Features

### For Teachers
- Enter up to 20 English-Swedish word pairs
- Choose quiz direction: English → Swedish, Swedish → English, or Random
- Get an instant shareable link with quiz data encoded in the URL
- No GitHub uploads or JSON files needed

### For Students  
- Click the quiz link from teacher
- Type translations and get instant feedback
- See correct answers when wrong
- Track score (correct/wrong/progress)
- Get final results with percentage
- Mobile-friendly, works on any device

## How It Works

The quiz data is **encoded directly in the URL** using base64. This means:
- ✅ No database needed
- ✅ No JSON files to upload
- ✅ Works completely static on GitHub Pages
- ✅ Just share the link!

Example link:
```
https://yoursite.github.io/quiz.html?q=eyJ0IjoiV2VlayA3IiwiZCI6ImVuLXN2Iiwi...
```

The `q` parameter contains all the words, translations, and quiz settings compressed into base64.

## Setup (GitHub Pages)

### 1. Create a GitHub Repository
```bash
# Create a new repository on GitHub (e.g., "language-quiz")
# Clone it locally
git clone https://github.com/YOUR-USERNAME/language-quiz.git
cd language-quiz
```

### 2. Add the App Files
Copy these files to your repository:
```
language-quiz/
├── index.html          # Teacher page
├── quiz.html           # Student quiz page
├── styles.css          # Styling
├── teacher.js          # Teacher functionality
└── quiz.js             # Student quiz functionality
```

### 3. Push to GitHub
```bash
git add .
git commit -m "Add language quiz app"
git push
```

### 4. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **main** branch
4. Click **Save**
5. Your site will be live at: `https://YOUR-USERNAME.github.io/language-quiz/`

## How to Use

### For Teachers

1. **Open the teacher page**
   - Go to `https://YOUR-USERNAME.github.io/language-quiz/`

2. **Create your quiz**
   - Enter a quiz title (optional)
   - Choose English → Swedish, Swedish → English, or Random
   - Fill in word pairs (up to 20)
   - Add more pairs with the "+ Add Word Pair" button

3. **Generate the link**
   - Click "Generate Quiz Link"
   - Copy the link shown
   - Share it with students via email, Teams, Google Classroom, etc.

That's it! No files to download or upload.

### For Students

1. **Click the quiz link** from your teacher

2. **Take the quiz**
   - Read the word shown
   - Type the translation
   - Press Enter or click "Check Answer"

3. **Learn from feedback**
   - ✓ Green = Correct!
   - ✗ Red = Shows the right answer

4. **See your results**
   - Final score shows at the end
   - Click "Try Again" to practice more

## Technical Details

- **Pure HTML/CSS/JavaScript** - No frameworks, no build process
- **Base64 URL encoding** - Quiz data compressed in the URL
- **Mobile-first design** - Touch-friendly, responsive
- **Static hosting** - Works on GitHub Pages, Netlify, Vercel, etc.
- **No storage** - Everything in the URL, nothing saved server-side

### Data Structure

The URL parameter uses a compact JSON structure:
```javascript
{
  "t": "Quiz Title",              // title (optional)
  "d": "en-sv",                   // direction: en-sv, sv-en, or both
  "w": [                          // words array
    ["Hello", "Hej"],
    ["Thank you", "Tack"]
  ]
}
```

This is converted to JSON → base64 → URL parameter.

### Maximum Link Length

- Most browsers support URLs up to 2,000 characters
- 20 word pairs with short words ≈ 500-1000 characters
- The app shows the link length after generation
- Tip: Shorter words = shorter links!

## Customization

### Change Colors
Edit `styles.css`:
- Line 9: Background gradient
- Line 146: Button colors
- Line 291: Quiz card colors

### Change Word Limit
Edit `teacher.js`, line 17:
```javascript
if (wordCount >= 20) {  // Change 20 to any number
```

### Change Default Number of Input Fields
Edit `teacher.js`, line 5:
```javascript
for (let i = 0; i < 5; i++) {  // Change 5 to any number
```

## Browser Support

- Chrome, Firefox, Safari, Edge (latest versions)
- iOS Safari 12+
- Android Chrome 70+

## Troubleshooting

**Problem: Link is very long**
- Use shorter words when possible
- Reduce the number of word pairs
- Skip the quiz title to save characters

**Problem: "Quiz Not Found" error**
- The link might be corrupted (missing characters)
- Try generating a new link
- Make sure the entire URL was copied

**Problem: Quiz accepts wrong answers**
- Answers are normalized (case-insensitive, extra spaces removed)
- Check for typos in the original word pairs

## License

Free to use and modify for educational purposes.
