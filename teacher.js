// Teacher page JavaScript - URL encoding version
let wordCount = 0;

// Initialize with 5 word entries
document.addEventListener('DOMContentLoaded', () => {
    for (let i = 0; i < 5; i++) {
        addWordEntry();
    }
    
    document.getElementById('addWordBtn').addEventListener('click', addWordEntry);
    document.getElementById('glossaryForm').addEventListener('submit', handleSubmit);
    document.getElementById('copyBtn')?.addEventListener('click', copyLink);
    document.getElementById('createAnotherBtn')?.addEventListener('click', resetForm);
});

function addWordEntry() {
    if (wordCount >= 20) {
        alert('Maximum 20 word pairs allowed for optimal link length.');
        return;
    }
    
    wordCount++;
    const container = document.getElementById('wordsContainer');
    
    const wordEntry = document.createElement('div');
    wordEntry.className = 'word-entry';
    wordEntry.innerHTML = `
        <h3>
            Word Pair ${wordCount}
            ${wordCount > 1 ? '<button type="button" class="remove-word-btn" onclick="removeWordEntry(this)">Remove</button>' : ''}
        </h3>
        <div class="form-group">
            <label>English:</label>
            <input type="text" class="english-input" placeholder="English word" required maxlength="50">
        </div>
        <div class="form-group">
            <label>Swedish:</label>
            <input type="text" class="swedish-input" placeholder="Swedish translation" required maxlength="50">
        </div>
    `;
    
    container.appendChild(wordEntry);
}

function removeWordEntry(button) {
    button.closest('.word-entry').remove();
    updateWordNumbers();
}

function updateWordNumbers() {
    const entries = document.querySelectorAll('.word-entry');
    wordCount = entries.length;
    entries.forEach((entry, index) => {
        const heading = entry.querySelector('h3');
        heading.innerHTML = `Word Pair ${index + 1}`;
        if (index > 0) {
            heading.innerHTML += '<button type="button" class="remove-word-btn" onclick="removeWordEntry(this)">Remove</button>';
        }
    });
}

function handleSubmit(e) {
    e.preventDefault();
    
    const title = document.getElementById('quizTitle').value.trim();
    const direction = document.getElementById('quizDirection').value;
    const englishInputs = document.querySelectorAll('.english-input');
    const swedishInputs = document.querySelectorAll('.swedish-input');
    
    const words = [];
    englishInputs.forEach((input, index) => {
        const en = input.value.trim();
        const sv = swedishInputs[index].value.trim();
        if (en && sv) {
            words.push([en, sv]);
        }
    });
    
    if (words.length === 0) {
        alert('Please add at least one word pair.');
        return;
    }
    
    // Create compact data structure
    const data = {
        t: title || '',           // title
        d: direction,             // direction (en-sv, sv-en, both)
        w: words                  // words array
    };
    
    // Convert to JSON and compress with base64
    const jsonStr = JSON.stringify(data);
    const encoded = btoa(unescape(encodeURIComponent(jsonStr)));
    
    // Generate share link
    const baseUrl = window.location.origin + window.location.pathname.replace('index.html', '');
    const shareUrl = `${baseUrl}quiz.html?q=${encoded}`;
    
    // Show results
    document.getElementById('glossaryForm').parentElement.style.display = 'none';
    document.getElementById('resultSection').style.display = 'block';
    document.getElementById('shareLink').value = shareUrl;
    document.getElementById('linkLength').textContent = shareUrl.length;
}

function copyLink() {
    const linkInput = document.getElementById('shareLink');
    linkInput.select();
    linkInput.setSelectionRange(0, 99999);
    
    navigator.clipboard.writeText(linkInput.value).then(() => {
        const btn = document.getElementById('copyBtn');
        const originalText = btn.textContent;
        btn.textContent = '✓ Copied!';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    });
}

function resetForm() {
    document.getElementById('resultSection').style.display = 'none';
    document.getElementById('glossaryForm').parentElement.style.display = 'block';
    document.getElementById('glossaryForm').reset();
    
    // Reset word entries
    document.getElementById('wordsContainer').innerHTML = '';
    wordCount = 0;
    for (let i = 0; i < 5; i++) {
        addWordEntry();
    }
}
