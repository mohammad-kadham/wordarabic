const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const WORDS_FILE = path.join(__dirname, 'all.json');

// Middleware
app.use(cors());
app.use(express.json());

// Read and filter words from JSON file
function getRandomFiveLetterWord() {
  try {
    const data = fs.readFileSync(WORDS_FILE, 'utf8');
    const allWords = JSON.parse(data);
    
    // if (!Array.isArray(allWords) || allWords.length === 0) {
    //   throw new Error('Words array is empty or invalid');
    // }
    
    // Filter only 5-letter words
    // const fiveLetterWords = allWords.filter(word => word.arabic.length === 5);
       const fiveLetterWords =[]
      allWords.forEach(element => {
        if(element.arabic.length === 5){
            fiveLetterWords.push(element.arabic);
        }
    });
    // if (fiveLetterWords.length === 0) {
    //   throw new Error('No 5-letter words found');
    // }
    console.log(fiveLetterWords);
    
    const randomIndex = Math.floor(Math.random() * fiveLetterWords.length);
    return fiveLetterWords[randomIndex];
  } catch (err) {
    console.error('Error reading words file:', err.message);
    return null;
  }
}

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Random 5-Letter Word API',
    endpoints: {
      randomWord: '/random-word'
    }
  });
});

app.get('/random-word', (req, res) => {
  const word = getRandomFiveLetterWord();
  
  if (word) {
    res.json({ word });
  } else {
    res.status(500).json({ 
      error: 'Failed to get random word. Make sure words.json exists and contains 5-letter words.' 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log(`Get random 5-letter word at http://localhost:${PORT}/random-word`);
});