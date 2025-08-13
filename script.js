// Tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(targetTab + '-tab').classList.add('active');
        });
    });

    // File upload functionality
    setupFileUpload();
});

// File upload setup
function setupFileUpload() {
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const fileGenerateBtn = document.getElementById('file-generate-btn');

    if (!uploadArea || !fileInput) return;

    // Click to upload
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    // Drag and drop functionality
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    });
}

// Handle file selection
function handleFileSelect(file) {
    const uploadArea = document.getElementById('upload-area');
    const fileGenerateBtn = document.getElementById('file-generate-btn');
    
    // Validate file type
    const allowedTypes = ['.pdf', '.docx', '.txt', '.pptx'];
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    
    if (!allowedTypes.includes(fileExtension)) {
        alert('Please select a valid file type: PDF, DOCX, TXT, or PPTX');
        return;
    }

    // Update upload area to show selected file
    uploadArea.innerHTML = `
        <div class="upload-content">
            <i class="fas fa-file-check"></i>
            <h3>File Selected</h3>
            <p>${file.name}</p>
            <span class="file-types">Ready to generate MCQs</span>
        </div>
    `;
    
    // Enable generate button
    fileGenerateBtn.disabled = false;
    
    // Store file for later use
    uploadArea.dataset.selectedFile = file;
}

// Set topic from suggestion chips
function setTopic(topic) {
    const topicInput = document.getElementById('topic-input');
    if (topicInput) {
        topicInput.value = topic;
        topicInput.focus();
    }
}

// Generate MCQs from topic
function generateFromTopic() {
    const topicInput = document.getElementById('topic-input');
    const topic = topicInput.value.trim();
    
    if (!topic) {
        alert('Please enter a topic');
        return;
    }
    
    showLoading();
    
    // Simulate AI processing
    setTimeout(() => {
        hideLoading();
        generateSampleMCQs(topic);
    }, 3000);
}

// Generate MCQs from file
function generateFromFile() {
    const uploadArea = document.getElementById('upload-area');
    const file = uploadArea.dataset.selectedFile;
    
    if (!file) {
        alert('Please select a file first');
        return;
    }
    
    showLoading();
    
    // Read file content and generate MCQs
    readFileContent(file).then(content => {
        setTimeout(() => {
            hideLoading();
            generateMCQsFromContent(content, file.name);
        }, 2000);
    }).catch(error => {
        hideLoading();
        alert('Error reading file: ' + error.message);
    });
}

// Read file content
function readFileContent(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            let content = '';
            
            if (file.name.toLowerCase().endsWith('.txt')) {
                // For text files, read directly
                content = e.target.result;
            } else if (file.name.toLowerCase().endsWith('.pdf')) {
                // For PDFs, we'll extract text (basic implementation)
                // In a real app, you'd use a PDF parsing library
                content = 'PDF content extracted: ' + e.target.result.substring(0, 1000) + '...';
            } else if (file.name.toLowerCase().endsWith('.docx') || file.name.toLowerCase().endsWith('.pptx')) {
                // For Office files, we'll extract text (basic implementation)
                // In a real app, you'd use a library like mammoth.js for DOCX
                content = 'Office document content extracted: ' + e.target.result.substring(0, 1000) + '...';
            }
            
            resolve(content);
        };
        
        reader.onerror = function() {
            reject(new Error('Failed to read file'));
        };
        
        try {
            if (file.name.toLowerCase().endsWith('.txt')) {
                reader.readAsText(file);
            } else {
                // For binary files, read as array buffer
                reader.readAsArrayBuffer(file);
            }
        } catch (error) {
            reject(new Error('Error reading file: ' + error.message));
        }
    });
}

// Generate MCQs from actual file content
function generateMCQsFromContent(content, fileName) {
    const resultsSection = document.getElementById('results-section');
    const mcqsContainer = document.getElementById('mcqs-container');
    
    if (!resultsSection || !mcqsContainer) return;
    
    // Analyze content and generate relevant MCQs
    const contentMCQs = analyzeContentAndGenerateMCQs(content, fileName);
    
    // Display MCQs with content analysis info
    const contentPreview = content.length > 200 ? content.substring(0, 200) + '...' : content;
    
    mcqsContainer.innerHTML = `
        <div class="content-analysis-info">
            <h4>📄 Content Analysis Summary</h4>
            <p><strong>File:</strong> ${fileName}</p>
            <p><strong>Content Preview:</strong> ${contentPreview}</p>
            <p><strong>Key Concepts Found:</strong> ${extractKeyConcepts(content.split(/\s+/).filter(word => word.length > 4), content.split(/[.!?]+/).filter(sentence => sentence.trim().length > 20)).slice(0, 5).join(', ')}</p>
        </div>
        ${contentMCQs.map((mcq, index) => `
            <div class="mcq-item">
                <div class="mcq-question">
                    ${index + 1}. ${mcq.question}
                </div>
                <div class="mcq-options">
                    ${mcq.options.map((option, optIndex) => `
                        <div class="mcq-option ${optIndex === mcq.correctAnswer ? 'correct' : ''}">
                            <div class="option-label">${String.fromCharCode(65 + optIndex)}</div>
                            <div class="option-text">${option}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('')}
    `;
    
    resultsSection.style.display = 'block';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Analyze content and generate relevant MCQs
function analyzeContentAndGenerateMCQs(content, fileName) {
    // Clean and analyze the content
    const cleanContent = content.replace(/[^\w\s.,!?-]/g, ' ').toLowerCase();
    const words = cleanContent.split(/\s+/).filter(word => word.length > 3);
    const sentences = content.split(/[.!?]+/).filter(sentence => sentence.trim().length > 20);
    
    // Extract key concepts and topics
    const keyConcepts = extractKeyConcepts(words, sentences);
    const mainTopic = determineMainTopic(keyConcepts, fileName);
    
    // Generate MCQs based on content analysis
    const contentMCQs = generateContentBasedMCQs(content, keyConcepts, mainTopic);
    
    return contentMCQs;
}

// Extract key concepts from content
function extractKeyConcepts(words, sentences) {
    // Simple frequency analysis to find important terms
    const wordFreq = {};
    words.forEach(word => {
        if (word.length > 4) { // Only consider words longer than 4 characters
            wordFreq[word] = (wordFreq[word] || 0) + 1;
        }
    });
    
    // Get top concepts by frequency
    const sortedWords = Object.entries(wordFreq)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 10)
        .map(([word]) => word);
    
    return sortedWords;
}

// Determine main topic from content
function determineMainTopic(keyConcepts, fileName) {
    // Analyze key concepts to determine the main topic
    const conceptString = keyConcepts.join(' ').toLowerCase();
    
    if (conceptString.includes('machine') || conceptString.includes('learning') || conceptString.includes('algorithm')) {
        return 'Machine Learning';
    } else if (conceptString.includes('history') || conceptString.includes('historical') || conceptString.includes('war')) {
        return 'History';
    } else if (conceptString.includes('physics') || conceptString.includes('quantum') || conceptString.includes('energy')) {
        return 'Physics';
    } else if (conceptString.includes('literature') || conceptString.includes('writing') || conceptString.includes('story')) {
        return 'Literature';
    } else if (conceptString.includes('business') || conceptString.includes('management') || conceptString.includes('strategy')) {
        return 'Business';
    } else if (conceptString.includes('science') || conceptString.includes('research') || conceptString.includes('experiment')) {
        return 'Science';
    } else {
        return 'General Knowledge';
    }
}

// Generate MCQs based on actual content
function generateContentBasedMCQs(content, keyConcepts, mainTopic) {
    const mcqs = [];
    
    // Generate MCQs based on key concepts found in content
    keyConcepts.slice(0, 5).forEach((concept, index) => {
        mcqs.push({
            question: `Based on the document content, what is the significance of "${concept}"?`,
            options: [
                `It's a primary concept discussed in the document`,
                `It's mentioned but not important`,
                `It's only used as an example`,
                `It's not relevant to the main topic`
            ],
            correctAnswer: 0
        });
    });
    
    // Generate MCQs about document structure and content
    mcqs.push({
        question: `What type of document is this based on the content analysis?`,
        options: [
            `A technical document about ${mainTopic}`,
            `A general overview document`,
            `A fictional story`,
            `A personal diary entry`
        ],
        correctAnswer: 0
    });
    
    mcqs.push({
        question: `Based on the content, this document appears to be:`,
        options: [
            `Educational or informative`,
            `Entertainment focused`,
            `Personal correspondence`,
            `Fictional narrative`
        ],
        correctAnswer: 0
    });
    
    // Generate MCQs about specific content details
    const sentences = content.split(/[.!?]+/).filter(sentence => sentence.trim().length > 20);
    if (sentences.length > 0) {
        const sampleSentence = sentences[0].substring(0, 100) + '...';
        mcqs.push({
            question: `What does the following statement from the document suggest: "${sampleSentence}"`,
            options: [
                `The document contains detailed explanations`,
                `The document is very brief`,
                `The document is written in simple language`,
                `The document lacks structure`
            ],
            correctAnswer: 0
        });
    }
    
    // Generate MCQs about document purpose
    mcqs.push({
        question: `The main purpose of this document appears to be:`,
        options: [
            `To inform and educate about ${mainTopic}`,
            `To entertain readers`,
            `To sell a product`,
            `To express personal opinions`
        ],
        correctAnswer: 0
    });
    
    // Generate MCQs about content complexity
    mcqs.push({
        question: `The complexity level of this document content is:`,
        options: [
            `Moderate to advanced`,
            `Very basic`,
            `Extremely complex`,
            `Inconsistent throughout`
        ],
        correctAnswer: 0
    });
    
    // Generate MCQs about key themes
    mcqs.push({
        question: `Which of the following themes is most prominent in this document?`,
        options: [
            `${mainTopic} concepts and principles`,
            `Personal experiences`,
            `Historical events`,
            `Fictional storytelling`
        ],
        correctAnswer: 0
    });
    
    // Generate MCQs about document audience
    mcqs.push({
        question: `Based on the content analysis, this document is most suitable for:`,
        options: [
            `Students and professionals interested in ${mainTopic}`,
            `General public readers`,
            `Children`,
            `Entertainment seekers`
        ],
        correctAnswer: 0
    });
    
    // Ensure we have exactly 10 MCQs
    return mcqs.slice(0, 10);
}

// Show loading section
function showLoading() {
    const loadingSection = document.getElementById('loading-section');
    const topicTab = document.getElementById('topic-tab');
    const fileTab = document.getElementById('file-tab');
    
    if (loadingSection) {
        loadingSection.style.display = 'block';
        if (topicTab) topicTab.style.display = 'none';
        if (fileTab) fileTab.style.display = 'none';
    }
}

// Hide loading section
function hideLoading() {
    const loadingSection = document.getElementById('loading-section');
    if (loadingSection) {
        loadingSection.style.display = 'none';
    }
}

// Generate sample MCQs (replace with actual AI integration)
function generateSampleMCQs(topic) {
    const resultsSection = document.getElementById('results-section');
    const mcqsContainer = document.getElementById('mcqs-container');
    
    if (!resultsSection || !mcqsContainer) return;
    
    // Sample MCQs based on topic
    const sampleMCQs = generateTopicBasedMCQs(topic);
    
    // Display MCQs
    mcqsContainer.innerHTML = sampleMCQs.map((mcq, index) => `
        <div class="mcq-item">
            <div class="mcq-question">
                ${index + 1}. ${mcq.question}
            </div>
            <div class="mcq-options">
                ${mcq.options.map((option, optIndex) => `
                    <div class="mcq-option ${optIndex === mcq.correctAnswer ? 'correct' : ''}">
                        <div class="option-label">${String.fromCharCode(65 + optIndex)}</div>
                        <div class="option-text">${option}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
    
    resultsSection.style.display = 'block';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Generate topic-based sample MCQs
function generateTopicBasedMCQs(topic) {
    const topicLower = topic.toLowerCase();
    
    // Default MCQs for any topic
    const defaultMCQs = [
        {
            question: `What is the primary focus of ${topic}?`,
            options: [
                `Understanding core concepts and principles`,
                `Memorizing facts and figures`,
                `Following strict procedures`,
                `Avoiding complex problems`
            ],
            correctAnswer: 0
        },
        {
            question: `Which of the following best describes the importance of ${topic}?`,
            options: [
                `It has no practical applications`,
                `It's only useful in academic settings`,
                `It provides fundamental knowledge for various fields`,
                `It's outdated and irrelevant`
            ],
            correctAnswer: 2
        },
        {
            question: `The study of ${topic} primarily involves:`,
            options: [
                `Random guessing and assumptions`,
                `Systematic analysis and critical thinking`,
                `Avoiding difficult questions`,
                `Following others' opinions`
            ],
            correctAnswer: 1
        },
        {
            question: `Which approach is most effective for learning ${topic}?`,
            options: [
                `Cramming the night before`,
                `Regular practice and understanding`,
                `Avoiding challenging problems`,
                `Relying solely on memorization`
            ],
            correctAnswer: 1
        },
        {
            question: `The field of ${topic} is best characterized as:`,
            options: [
                `Static and unchanging`,
                `Dynamic and evolving`,
                `Completely theoretical`,
                `Only practical`
            ],
            correctAnswer: 1
        },
        {
            question: `When studying ${topic}, it's important to:`,
            options: [
                `Skip difficult concepts`,
                `Focus only on easy topics`,
                `Build a strong foundation step by step`,
                `Avoid asking questions`
            ],
            correctAnswer: 2
        },
        {
            question: `The applications of ${topic} include:`,
            options: [
                `Only academic research`,
                `Various real-world scenarios`,
                `Limited practical use`,
                `No practical applications`
            ],
            correctAnswer: 1
        },
        {
            question: `Understanding ${topic} helps in:`,
            options: [
                `Making informed decisions`,
                `Avoiding all problems`,
                `Following others blindly`,
                `Ignoring complexity`
            ],
            correctAnswer: 0
        },
        {
            question: `The complexity of ${topic} can be managed by:`,
            options: [
                `Avoiding it completely`,
                `Breaking it into smaller parts`,
                `Memorizing everything`,
                `Rushing through concepts`
            ],
            correctAnswer: 1
        },
        {
            question: `Success in ${topic} requires:`,
            options: [
                `Natural talent only`,
                `Consistent effort and practice`,
                `Avoiding challenges`,
                `Following others exactly`
            ],
            correctAnswer: 1
        }
    ];
    
    // Add topic-specific MCQs if available
    if (topicLower.includes('machine learning') || topicLower.includes('ai') || topicLower.includes('artificial intelligence')) {
        return generateMachineLearningMCQs();
    } else if (topicLower.includes('history') || topicLower.includes('historical')) {
        return generateHistoryMCQs();
    } else if (topicLower.includes('physics') || topicLower.includes('quantum')) {
        return generatePhysicsMCQs();
    } else if (topicLower.includes('literature') || topicLower.includes('writing')) {
        return generateLiteratureMCQs();
    }
    
    return defaultMCQs;
}

// Generate Machine Learning specific MCQs
function generateMachineLearningMCQs() {
    return [
        {
            question: "What is supervised learning in machine learning?",
            options: [
                "Learning without any guidance or labels",
                "Learning with labeled training data",
                "Learning through trial and error",
                "Learning from unlabeled data"
            ],
            correctAnswer: 1
        },
        {
            question: "Which algorithm is commonly used for classification problems?",
            options: [
                "Linear Regression",
                "K-Means Clustering",
                "Support Vector Machine",
                "Principal Component Analysis"
            ],
            correctAnswer: 2
        },
        {
            question: "What is overfitting in machine learning?",
            options: [
                "When a model performs well on training data but poorly on new data",
                "When a model is too simple",
                "When a model has too few parameters",
                "When a model is under-trained"
            ],
            correctAnswer: 0
        },
        {
            question: "Which of the following is a type of neural network?",
            options: [
                "Random Forest",
                "Convolutional Neural Network",
                "K-Nearest Neighbors",
                "Decision Tree"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the purpose of cross-validation?",
            options: [
                "To increase model complexity",
                "To reduce training time",
                "To assess model performance on unseen data",
                "To decrease model accuracy"
            ],
            correctAnswer: 2
        },
        {
            question: "Which metric is best for imbalanced classification problems?",
            options: [
                "Accuracy",
                "Precision",
                "F1-Score",
                "Mean Squared Error"
            ],
            correctAnswer: 2
        },
        {
            question: "What is feature engineering?",
            options: [
                "Creating new features from existing data",
                "Removing all features",
                "Using only original features",
                "Ignoring feature importance"
            ],
            correctAnswer: 0
        },
        {
            question: "Which algorithm is unsupervised?",
            options: [
                "Logistic Regression",
                "K-Means Clustering",
                "Random Forest",
                "Support Vector Machine"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the bias-variance tradeoff?",
            options: [
                "Choosing between speed and accuracy",
                "Balancing model complexity and generalization",
                "Selecting the best algorithm",
                "Optimizing hyperparameters"
            ],
            correctAnswer: 1
        },
        {
            question: "Which technique helps prevent overfitting?",
            options: [
                "Increasing model complexity",
                "Regularization",
                "Using more training data only",
                "Decreasing validation set size"
            ],
            correctAnswer: 1
        }
    ];
}

// Generate History specific MCQs
function generateHistoryMCQs() {
    return [
        {
            question: "When did World War II end?",
            options: [
                "1943",
                "1944",
                "1945",
                "1946"
            ],
            correctAnswer: 2
        },
        {
            question: "Who was the first President of the United States?",
            options: [
                "Thomas Jefferson",
                "John Adams",
                "George Washington",
                "Benjamin Franklin"
            ],
            correctAnswer: 2
        },
        {
            question: "Which empire was ruled by the Aztecs?",
            options: [
                "Roman Empire",
                "Mesoamerican Empire",
                "Ottoman Empire",
                "British Empire"
            ],
            correctAnswer: 1
        },
        {
            question: "The Industrial Revolution began in which country?",
            options: [
                "France",
                "Germany",
                "United States",
                "Great Britain"
            ],
            correctAnswer: 3
        },
        {
            question: "Which ancient wonder was located in Alexandria?",
            options: [
                "Colossus of Rhodes",
                "Lighthouse of Alexandria",
                "Hanging Gardens",
                "Pyramids of Giza"
            ],
            correctAnswer: 1
        },
        {
            question: "The French Revolution began in which year?",
            options: [
                "1776",
                "1789",
                "1799",
                "1804"
            ],
            correctAnswer: 1
        },
        {
            question: "Who was the first Emperor of Rome?",
            options: [
                "Julius Caesar",
                "Augustus",
                "Nero",
                "Constantine"
            ],
            correctAnswer: 1
        },
        {
            question: "The Silk Road connected which regions?",
            options: [
                "Europe and Africa",
                "Asia and Europe",
                "North and South America",
                "Australia and Asia"
            ],
            correctAnswer: 1
        },
        {
            question: "Which civilization built Machu Picchu?",
            options: [
                "Maya",
                "Aztec",
                "Inca",
                "Olmec"
            ],
            correctAnswer: 2
        },
        {
            question: "The Magna Carta was signed in which year?",
            options: [
                "1066",
                "1215",
                "1492",
                "1607"
            ],
            correctAnswer: 1
        }
    ];
}

// Generate Physics specific MCQs
function generatePhysicsMCQs() {
    return [
        {
            question: "What is the SI unit of force?",
            options: [
                "Joule",
                "Newton",
                "Watt",
                "Pascal"
            ],
            correctAnswer: 1
        },
        {
            question: "Which law states that every action has an equal and opposite reaction?",
            options: [
                "Newton's First Law",
                "Newton's Second Law",
                "Newton's Third Law",
                "Newton's Law of Gravitation"
            ],
            correctAnswer: 2
        },
        {
            question: "What is the speed of light in vacuum?",
            options: [
                "299,792 km/s",
                "199,792 km/s",
                "399,792 km/s",
                "499,792 km/s"
            ],
            correctAnswer: 0
        },
        {
            question: "Which particle has no charge?",
            options: [
                "Proton",
                "Electron",
                "Neutron",
                "Positron"
            ],
            correctAnswer: 2
        },
        {
            question: "What is the principle of conservation of energy?",
            options: [
                "Energy can be created",
                "Energy can be destroyed",
                "Energy cannot be created or destroyed",
                "Energy always increases"
            ],
            correctAnswer: 2
        },
        {
            question: "Which wave can travel through vacuum?",
            options: [
                "Sound wave",
                "Water wave",
                "Electromagnetic wave",
                "Seismic wave"
            ],
            correctAnswer: 2
        },
        {
            question: "What is the unit of electric current?",
            options: [
                "Volt",
                "Ampere",
                "Ohm",
                "Watt"
            ],
            correctAnswer: 1
        },
        {
            question: "Which phenomenon causes the sky to appear blue?",
            options: [
                "Reflection",
                "Refraction",
                "Scattering",
                "Diffraction"
            ],
            correctAnswer: 2
        },
        {
            question: "What is the formula for kinetic energy?",
            options: [
                "KE = mgh",
                "KE = ½mv²",
                "KE = mv",
                "KE = mg"
            ],
            correctAnswer: 1
        },
        {
            question: "Which force is responsible for holding atoms together?",
            options: [
                "Gravitational force",
                "Electromagnetic force",
                "Strong nuclear force",
                "Weak nuclear force"
            ],
            correctAnswer: 2
        }
    ];
}

// Generate Literature specific MCQs
function generateLiteratureMCQs() {
    return [
        {
            question: "Who wrote 'Romeo and Juliet'?",
            options: [
                "Charles Dickens",
                "William Shakespeare",
                "Jane Austen",
                "Mark Twain"
            ],
            correctAnswer: 1
        },
        {
            question: "What is a sonnet?",
            options: [
                "A 14-line poem",
                "A short story",
                "A novel",
                "A play"
            ],
            correctAnswer: 0
        },
        {
            question: "Which literary device compares two things using 'like' or 'as'?",
            options: [
                "Metaphor",
                "Simile",
                "Personification",
                "Alliteration"
            ],
            correctAnswer: 1
        },
        {
            question: "Who wrote 'Pride and Prejudice'?",
            options: [
                "Emily Brontë",
                "Charlotte Brontë",
                "Jane Austen",
                "Mary Shelley"
            ],
            correctAnswer: 2
        },
        {
            question: "What is the main character in a story called?",
            options: [
                "Antagonist",
                "Protagonist",
                "Narrator",
                "Author"
            ],
            correctAnswer: 1
        },
        {
            question: "Which genre focuses on mystery and suspense?",
            options: [
                "Romance",
                "Thriller",
                "Comedy",
                "Tragedy"
            ],
            correctAnswer: 1
        },
        {
            question: "What is foreshadowing in literature?",
            options: [
                "The ending of the story",
                "Hints about future events",
                "Character descriptions",
                "Setting details"
            ],
            correctAnswer: 1
        },
        {
            question: "Who wrote 'The Great Gatsby'?",
            options: [
                "Ernest Hemingway",
                "F. Scott Fitzgerald",
                "John Steinbeck",
                "William Faulkner"
            ],
            correctAnswer: 1
        },
        {
            question: "What is a metaphor?",
            options: [
                "A direct comparison without 'like' or 'as'",
                "A comparison using 'like' or 'as'",
                "Giving human qualities to objects",
                "Repeating consonant sounds"
            ],
            correctAnswer: 0
        },
        {
            question: "Which literary period followed the Renaissance?",
            options: [
                "Medieval",
                "Enlightenment",
                "Romantic",
                "Modern"
            ],
            correctAnswer: 1
        }
    ];
}

// Download MCQs functionality
function downloadMCQs() {
    const mcqsContainer = document.getElementById('mcqs-container');
    if (!mcqsContainer) return;
    
    let content = 'AI MCQs Generator - Generated Questions\n\n';
    
    const mcqItems = mcqsContainer.querySelectorAll('.mcq-item');
    mcqItems.forEach((item, index) => {
        const question = item.querySelector('.mcq-question').textContent;
        const options = item.querySelectorAll('.mcq-option');
        
        content += `${question}\n`;
        options.forEach((option, optIndex) => {
            const label = option.querySelector('.option-label').textContent;
            const text = option.querySelector('.option-text').textContent;
            const isCorrect = option.classList.contains('correct');
            content += `${label}. ${text}${isCorrect ? ' (Correct)' : ''}\n`;
        });
        content += '\n';
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'generated_mcqs.txt';
    a.click();
    URL.revokeObjectURL(url);
}

// Regenerate MCQs functionality
function regenerateMCQs() {
    const topicInput = document.getElementById('topic-input');
    const topic = topicInput ? topicInput.value.trim() : '';
    
    if (topic) {
        generateFromTopic();
    } else {
        // If no topic, show file tab
        const fileTab = document.querySelector('[data-tab="file"]');
        if (fileTab) {
            fileTab.click();
        }
    }
}
