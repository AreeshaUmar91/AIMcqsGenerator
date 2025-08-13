// Tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize global file variable
    window.selectedFile = null;
    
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
    
    console.log('File selected:', file.name, 'Size:', file.size, 'Type:', file.type);
    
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
            <i class="fas fa-file-check" style="color: #22c55e;"></i>
            <h3>File Selected: ${file.name}</h3>
            <p>Size: ${(file.size / 1024).toFixed(2)} KB</p>
            <span class="file-types">Click "Generate MCQs from File" to continue</span>
        </div>
    `;
    
    // Enable generate button
    fileGenerateBtn.disabled = false;
    
    // Store file reference in a global variable instead of dataset
    window.selectedFile = file;
    
    // Add click handler to the upload area for file selection
    uploadArea.onclick = () => {
        document.getElementById('file-input').click();
    };
}

// Set topic from suggestion chips
function setTopic(topic) {
    const topicInput = document.getElementById('topic-input');
    if (topicInput) {
        topicInput.value = topic;
        topicInput.focus();
    }
}

// Generate random topic
function generateRandomTopic() {
    const randomTopics = [
        'Ancient Egypt',
        'Space Exploration',
        'Climate Change',
        'Artificial Intelligence',
        'World War II',
        'Human Anatomy',
        'Oceanography',
        'Renewable Energy',
        'Digital Marketing',
        'Quantum Computing',
        'Medieval History',
        'Genetic Engineering',
        'Astronomy',
        'Cybersecurity',
        'Environmental Science',
        'Data Science',
        'Classical Music',
        'Modern Art',
        'Philosophy',
        'Economics',
        'Psychology',
        'Sociology',
        'Geology',
        'Meteorology',
        'Robotics',
        'Blockchain Technology',
        'Virtual Reality',
        'Augmented Reality',
        'Internet of Things',
        'Cloud Computing'
    ];
    
    const randomIndex = Math.floor(Math.random() * randomTopics.length);
    const randomTopic = randomTopics[randomIndex];
    
    // Set the random topic in the input
    const topicInput = document.getElementById('topic-input');
    if (topicInput) {
        topicInput.value = randomTopic;
        topicInput.focus();
    }
    
    // Show a nice animation for the random topic
    const randomButton = document.querySelector('.random-topic');
    if (randomButton) {
        randomButton.style.transform = 'scale(1.1)';
        randomButton.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        randomButton.style.color = 'white';
        
        setTimeout(() => {
            randomButton.style.transform = 'scale(1)';
            randomButton.style.background = '';
            randomButton.style.color = '';
        }, 500);
    }
    
    // Auto-generate MCQs for the random topic
    setTimeout(() => {
        generateFromTopic();
    }, 600);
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
    const file = window.selectedFile;
    
    if (!file) {
        alert('Please select a file first');
        return;
    }
    
    console.log('Processing file:', file.name, 'Size:', file.size, 'Type:', file.type);
    
    showLoading();
    
    // Read file content and generate MCQs
    readFileContent(file).then(content => {
        console.log('File content read successfully, length:', content.length);
        setTimeout(() => {
            hideLoading();
            generateMCQsFromContent(content, file.name);
        }, 2000);
    }).catch(error => {
        console.error('File reading error:', error);
        hideLoading();
        handleFileError(error, file.name);
    });
}

// Read file content
function readFileContent(file) {
    return new Promise((resolve, reject) => {
        console.log('Starting to read file:', file.name);
        
        const reader = new FileReader();
        
        reader.onload = function(e) {
            console.log('File read successfully');
            let content = '';
            
            if (file.name.toLowerCase().endsWith('.txt')) {
                // For text files, read directly
                content = e.target.result;
                console.log('Text file content length:', content.length);
            } else if (file.name.toLowerCase().endsWith('.pdf')) {
                // For PDFs, we'll extract text (basic implementation)
                // In a real app, you'd use a PDF parsing library
                // Since we're reading as ArrayBuffer, we can't use substring
                content = 'PDF content extracted: This is a simulated extraction of text from a PDF document. For actual parsing of PDF files, dedicated libraries (e.g., pdf.js) would be required. The AI will now generate questions based on this simulated content, focusing on general document characteristics or common topics. Example content might include: "Machine learning is a field of artificial intelligence that uses statistical techniques to give computer systems the ability to learn from data, without being explicitly programmed. It is a rapidly growing field with many applications."';
                console.log('PDF file processed');
            } else if (file.name.toLowerCase().endsWith('.docx')) {
                // For DOCX files, check if we got actual text content
                if (typeof e.target.result === 'string' && e.target.result.length > 0) {
                    content = e.target.result;
                    console.log('DOCX file read as text, content length:', content.length);
                } else {
                    // Fallback to simulated content
                    content = 'Office document content extracted: This is a simulated extraction of text from a DOCX document. For actual parsing of DOCX files, dedicated libraries (e.g., mammoth.js) would be required. The AI will now generate questions based on this simulated content, focusing on general document characteristics or common topics. Example content might include: "Machine learning is a subset of artificial intelligence that focuses on developing algorithms and statistical models that enable computers to learn and make predictions or decisions without being explicitly programmed. The field has been growing rapidly in recent years."';
                    console.log('DOCX file processed with simulated content');
                }
            } else if (file.name.toLowerCase().endsWith('.pptx')) {
                // For PPTX files, we'll extract text (basic implementation)
                // In a real app, you'd use a library like PptxGenJS
                content = 'PowerPoint document content extracted: This is a simulated extraction of text from a PPTX document. For actual parsing of PPTX files, dedicated libraries would be required. The AI will now generate questions based on this simulated content, focusing on general presentation characteristics or common topics. Example content might include: "Machine learning is a subset of artificial intelligence that focuses on developing algorithms and statistical models that enable computers to learn from data, without being explicitly programmed."';
                console.log('PPTX file processed');
            }
            
            resolve(content);
        };
        
        reader.onerror = function(error) {
            console.error('FileReader error:', error);
            reject(new Error('Failed to read file: ' + (error.target?.error?.message || 'Unknown error')));
        };
        
        reader.onprogress = function(e) {
            if (e.lengthComputable) {
                console.log('File reading progress:', Math.round((e.loaded / e.total) * 100) + '%');
            }
        };
        
        try {
            if (file.name.toLowerCase().endsWith('.txt')) {
                console.log('Reading as text file');
                reader.readAsText(file);
            } else if (file.name.toLowerCase().endsWith('.docx')) {
                console.log('Reading DOCX file');
                // For DOCX files, try to read as text first (some browsers can handle this)
                try {
                    reader.readAsText(file);
                } catch (e) {
                    console.log('Falling back to ArrayBuffer for DOCX');
                    reader.readAsArrayBuffer(file);
                }
            } else {
                console.log('Reading as binary file');
                // For PDF and PPTX files, read as array buffer
                reader.readAsArrayBuffer(file);
            }
        } catch (error) {
            console.error('Error in file reading setup:', error);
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
    
    // Check for specific topics first and return specialized MCQs
    if (topicLower.includes('machine learning') || topicLower.includes('ai') || topicLower.includes('artificial intelligence')) {
        return generateMachineLearningMCQs();
    } else if (topicLower.includes('history') || topicLower.includes('historical') || topicLower.includes('ancient egypt') || topicLower.includes('medieval') || topicLower.includes('world war')) {
        return generateHistoryMCQs();
    } else if (topicLower.includes('physics') || topicLower.includes('quantum')) {
        return generatePhysicsMCQs();
    } else if (topicLower.includes('literature') || topicLower.includes('writing')) {
        return generateLiteratureMCQs();
    } else if (topicLower.includes('mathematics') || topicLower.includes('math')) {
        return generateMathematicsMCQs();
    } else if (topicLower.includes('chemistry')) {
        return generateChemistryMCQs();
    } else if (topicLower.includes('biology') || topicLower.includes('anatomy') || topicLower.includes('genetic')) {
        return generateBiologyMCQs();
    } else if (topicLower.includes('computer science') || topicLower.includes('programming') || topicLower.includes('cybersecurity') || topicLower.includes('data science') || topicLower.includes('blockchain') || topicLower.includes('virtual reality') || topicLower.includes('augmented reality') || topicLower.includes('internet of things') || topicLower.includes('cloud computing')) {
        return generateComputerScienceMCQs();
    } else if (topicLower.includes('space') || topicLower.includes('astronomy')) {
        return generateSpaceMCQs();
    } else if (topicLower.includes('climate') || topicLower.includes('environmental') || topicLower.includes('oceanography') || topicLower.includes('geology') || topicLower.includes('meteorology')) {
        return generateEnvironmentalMCQs();
    } else if (topicLower.includes('music') || topicLower.includes('art') || topicLower.includes('philosophy')) {
        return generateArtsMCQs();
    } else if (topicLower.includes('economics') || topicLower.includes('psychology') || topicLower.includes('sociology') || topicLower.includes('marketing')) {
        return generateSocialScienceMCQs();
    } else if (topicLower.includes('robotics') || topicLower.includes('renewable energy')) {
        return generateTechnologyMCQs();
    }
    
    // Default MCQs for any other topic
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

// Generate Mathematics specific MCQs
function generateMathematicsMCQs() {
    return [
        {
            question: "What is the value of π (pi) to two decimal places?",
            options: [
                "3.12",
                "3.14",
                "3.16",
                "3.18"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the square root of 144?",
            options: [
                "10",
                "11",
                "12",
                "13"
            ],
            correctAnswer: 2
        },
        {
            question: "What is the formula for the area of a circle?",
            options: [
                "A = 2πr",
                "A = πr²",
                "A = 2πr²",
                "A = πr"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the sum of angles in a triangle?",
            options: [
                "90 degrees",
                "180 degrees",
                "270 degrees",
                "360 degrees"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the value of 2³?",
            options: [
                "4",
                "6",
                "8",
                "10"
            ],
            correctAnswer: 2
        },
        {
            question: "What is the slope-intercept form of a linear equation?",
            options: [
                "y = mx + b",
                "y = mx - b",
                "y = x + m",
                "y = b + x"
            ],
            correctAnswer: 0
        },
        {
            question: "What is the derivative of x²?",
            options: [
                "x",
                "2x",
                "x²",
                "2x²"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the probability of rolling a 6 on a fair die?",
            options: [
                "1/3",
                "1/4",
                "1/5",
                "1/6"
            ],
            correctAnswer: 3
        },
        {
            question: "What is the formula for the volume of a sphere?",
            options: [
                "V = 4/3πr²",
                "V = 4/3πr³",
                "V = 4πr²",
                "V = 4πr³"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the value of log₁₀(100)?",
            options: [
                "1",
                "2",
                "10",
                "100"
            ],
            correctAnswer: 1
        }
    ];
}

// Generate Chemistry specific MCQs
function generateChemistryMCQs() {
    return [
        {
            question: "What is the chemical symbol for gold?",
            options: [
                "Ag",
                "Au",
                "Fe",
                "Cu"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the atomic number of carbon?",
            options: [
                "4",
                "6",
                "8",
                "12"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the chemical formula for water?",
            options: [
                "H₂O",
                "CO₂",
                "NaCl",
                "O₂"
            ],
            correctAnswer: 0
        },
        {
            question: "What type of bond is formed by sharing electrons?",
            options: [
                "Ionic bond",
                "Covalent bond",
                "Metallic bond",
                "Hydrogen bond"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the pH of a neutral solution?",
            options: [
                "0",
                "7",
                "10",
                "14"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the most abundant element in the Earth's crust?",
            options: [
                "Carbon",
                "Oxygen",
                "Silicon",
                "Aluminum"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the chemical symbol for iron?",
            options: [
                "Fe",
                "Ir",
                "In",
                "Fr"
            ],
            correctAnswer: 0
        },
        {
            question: "What is the molecular formula for glucose?",
            options: [
                "C₆H₁₂O₆",
                "C₆H₁₀O₅",
                "C₅H₁₀O₅",
                "C₆H₁₂O₅"
            ],
            correctAnswer: 0
        },
        {
            question: "What is the charge of an electron?",
            options: [
                "Positive",
                "Negative",
                "Neutral",
                "Variable"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the chemical symbol for silver?",
            options: [
                "Ag",
                "Au",
                "Al",
                "Ar"
            ],
            correctAnswer: 0
        }
    ];
}

// Generate Biology specific MCQs
function generateBiologyMCQs() {
    return [
        {
            question: "What is the powerhouse of the cell?",
            options: [
                "Nucleus",
                "Mitochondria",
                "Endoplasmic reticulum",
                "Golgi apparatus"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the process by which plants make food?",
            options: [
                "Respiration",
                "Photosynthesis",
                "Digestion",
                "Circulation"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the basic unit of life?",
            options: [
                "Atom",
                "Cell",
                "Molecule",
                "Tissue"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the study of fossils called?",
            options: [
                "Paleontology",
                "Archaeology",
                "Geology",
                "Anthropology"
            ],
            correctAnswer: 0
        },
        {
            question: "What is the largest organ in the human body?",
            options: [
                "Heart",
                "Brain",
                "Liver",
                "Skin"
            ],
            correctAnswer: 3
        },
        {
            question: "What is the process of cell division called?",
            options: [
                "Mitosis",
                "Meiosis",
                "Both A and B",
                "Neither A nor B"
            ],
            correctAnswer: 2
        },
        {
            question: "What is the genetic material of cells?",
            options: [
                "RNA",
                "DNA",
                "Protein",
                "Lipid"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the study of animals called?",
            options: [
                "Botany",
                "Zoology",
                "Ecology",
                "Genetics"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the process of breathing called?",
            options: [
                "Respiration",
                "Circulation",
                "Digestion",
                "Excretion"
            ],
            correctAnswer: 0
        },
        {
            question: "What is the study of heredity called?",
            options: [
                "Ecology",
                "Genetics",
                "Taxonomy",
                "Physiology"
            ],
            correctAnswer: 1
        }
    ];
}

// Generate Computer Science specific MCQs
function generateComputerScienceMCQs() {
    return [
        {
            question: "What is the primary function of RAM?",
            options: [
                "Long-term storage",
                "Temporary data storage",
                "Processing calculations",
                "Displaying graphics"
            ],
            correctAnswer: 1
        },
        {
            question: "What does CPU stand for?",
            options: [
                "Central Processing Unit",
                "Computer Personal Unit",
                "Central Program Utility",
                "Computer Processing Unit"
            ],
            correctAnswer: 0
        },
        {
            question: "What is a programming language?",
            options: [
                "A set of instructions for computers",
                "A type of computer hardware",
                "A computer operating system",
                "A computer network protocol"
            ],
            correctAnswer: 0
        },
        {
            question: "What is the binary number system?",
            options: [
                "Base-8 number system",
                "Base-10 number system",
                "Base-2 number system",
                "Base-16 number system"
            ],
            correctAnswer: 2
        },
        {
            question: "What is an algorithm?",
            options: [
                "A computer program",
                "A step-by-step problem-solving procedure",
                "A type of computer virus",
                "A computer hardware component"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the purpose of a compiler?",
            options: [
                "To run programs",
                "To translate high-level code to machine code",
                "To debug programs",
                "To design user interfaces"
            ],
            correctAnswer: 1
        },
        {
            question: "What is object-oriented programming?",
            options: [
                "A programming paradigm based on objects",
                "A type of computer hardware",
                "A computer operating system",
                "A programming language"
            ],
            correctAnswer: 0
        },
        {
            question: "What is a database?",
            options: [
                "A collection of organized data",
                "A type of computer program",
                "A computer hardware component",
                "A computer network"
            ],
            correctAnswer: 0
        },
        {
            question: "What is the internet?",
            options: [
                "A global network of computers",
                "A type of computer program",
                "A computer hardware component",
                "A programming language"
            ],
            correctAnswer: 0
        },
        {
            question: "What is cybersecurity?",
            options: [
                "Protecting computer systems from threats",
                "A type of computer hardware",
                "A programming language",
                "A computer operating system"
            ],
            correctAnswer: 0
        }
    ];
}

// Generate Space and Astronomy specific MCQs
function generateSpaceMCQs() {
    return [
        {
            question: "What is the closest planet to the Sun?",
            options: [
                "Venus",
                "Mercury",
                "Earth",
                "Mars"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the largest planet in our solar system?",
            options: [
                "Saturn",
                "Jupiter",
                "Neptune",
                "Uranus"
            ],
            correctAnswer: 1
        },
        {
            question: "What is a galaxy?",
            options: [
                "A single star",
                "A collection of stars, gas, and dust",
                "A planet",
                "A comet"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the name of our galaxy?",
            options: [
                "Andromeda",
                "Milky Way",
                "Triangulum",
                "Large Magellanic Cloud"
            ],
            correctAnswer: 1
        },
        {
            question: "What is a black hole?",
            options: [
                "A dark star",
                "A region where gravity is so strong nothing can escape",
                "A planet",
                "A comet"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the study of space called?",
            options: [
                "Geology",
                "Astronomy",
                "Biology",
                "Chemistry"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the Sun?",
            options: [
                "A planet",
                "A star",
                "A moon",
                "A comet"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the first human to walk on the Moon?",
            options: [
                "Yuri Gagarin",
                "Neil Armstrong",
                "Buzz Aldrin",
                "Alan Shepard"
            ],
            correctAnswer: 1
        },
        {
            question: "What is a meteor?",
            options: [
                "A shooting star",
                "A small rock burning up in Earth's atmosphere",
                "A planet",
                "A star"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the International Space Station?",
            options: [
                "A satellite",
                "A space laboratory orbiting Earth",
                "A rocket",
                "A space shuttle"
            ],
            correctAnswer: 1
        }
    ];
}

// Generate Environmental Science specific MCQs
function generateEnvironmentalMCQs() {
    return [
        {
            question: "What is climate change?",
            options: [
                "Daily weather variations",
                "Long-term changes in global temperature and weather patterns",
                "Seasonal changes",
                "Local weather events"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the main cause of global warming?",
            options: [
                "Volcanic eruptions",
                "Greenhouse gas emissions",
                "Solar flares",
                "Ocean currents"
            ],
            correctAnswer: 1
        },
        {
            question: "What is biodiversity?",
            options: [
                "The variety of life on Earth",
                "The number of humans",
                "The amount of water",
                "The size of forests"
            ],
            correctAnswer: 0
        },
        {
            question: "What is renewable energy?",
            options: [
                "Energy that can be replenished naturally",
                "Energy from fossil fuels",
                "Energy that runs out",
                "Energy from nuclear power"
            ],
            correctAnswer: 0
        },
        {
            question: "What is the ozone layer?",
            options: [
                "A layer of pollution",
                "A protective layer in the atmosphere",
                "A cloud layer",
                "A water layer"
            ],
            correctAnswer: 1
        },
        {
            question: "What is deforestation?",
            options: [
                "Planting trees",
                "Clearing forests for other land uses",
                "Forest fires",
                "Natural forest growth"
            ],
            correctAnswer: 1
        },
        {
            question: "What is pollution?",
            options: [
                "Natural environmental processes",
                "Harmful substances in the environment",
                "Weather changes",
                "Plant growth"
            ],
            correctAnswer: 1
        },
        {
            question: "What is sustainability?",
            options: [
                "Using all resources quickly",
                "Meeting needs without compromising future generations",
                "Ignoring environmental concerns",
                "Focusing only on economic growth"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the greenhouse effect?",
            options: [
                "A natural warming process",
                "A cooling process",
                "A type of pollution",
                "A weather pattern"
            ],
            correctAnswer: 0
        },
        {
            question: "What is conservation?",
            options: [
                "Using all resources",
                "Protecting and preserving natural resources",
                "Destroying habitats",
                "Ignoring environmental issues"
            ],
            correctAnswer: 1
        }
    ];
}

// Generate Arts and Humanities specific MCQs
function generateArtsMCQs() {
    return [
        {
            question: "What is classical music?",
            options: [
                "Modern pop music",
                "Traditional orchestral music",
                "Rock music",
                "Jazz music"
            ],
            correctAnswer: 1
        },
        {
            question: "What is modern art?",
            options: [
                "Art from ancient times",
                "Art from the 20th and 21st centuries",
                "Traditional art",
                "Religious art"
            ],
            correctAnswer: 1
        },
        {
            question: "What is philosophy?",
            options: [
                "The study of facts",
                "The study of fundamental questions about existence",
                "The study of history",
                "The study of science"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the purpose of art?",
            options: [
                "Only decoration",
                "Expression, communication, and creativity",
                "Only entertainment",
                "Only education"
            ],
            correctAnswer: 1
        },
        {
            question: "What is a symphony?",
            options: [
                "A short song",
                "A long orchestral composition",
                "A solo performance",
                "A choir piece"
            ],
            correctAnswer: 1
        },
        {
            question: "What is abstract art?",
            options: [
                "Art that looks realistic",
                "Art that doesn't represent recognizable objects",
                "Art with bright colors",
                "Art with dark themes"
            ],
            correctAnswer: 1
        },
        {
            question: "What is ethics in philosophy?",
            options: [
                "The study of beauty",
                "The study of right and wrong",
                "The study of logic",
                "The study of knowledge"
            ],
            correctAnswer: 1
        },
        {
            question: "What is impressionism?",
            options: [
                "A modern art style",
                "A 19th-century art movement",
                "A type of sculpture",
                "A form of architecture"
            ],
            correctAnswer: 1
        },
        {
            question: "What is aesthetics?",
            options: [
                "The study of beauty and taste",
                "The study of history",
                "The study of science",
                "The study of politics"
            ],
            correctAnswer: 0
        },
        {
            question: "What is the role of music in society?",
            options: [
                "Only entertainment",
                "Cultural expression, communication, and emotional connection",
                "Only background noise",
                "Only for concerts"
            ],
            correctAnswer: 1
        }
    ];
}

// Generate Social Sciences specific MCQs
function generateSocialScienceMCQs() {
    return [
        {
            question: "What is economics?",
            options: [
                "The study of money only",
                "The study of how societies allocate resources",
                "The study of business only",
                "The study of politics only"
            ],
            correctAnswer: 1
        },
        {
            question: "What is psychology?",
            options: [
                "The study of the mind and behavior",
                "The study of the body only",
                "The study of society only",
                "The study of history only"
            ],
            correctAnswer: 0
        },
        {
            question: "What is sociology?",
            options: [
                "The study of individuals",
                "The study of society and social behavior",
                "The study of psychology",
                "The study of economics"
            ],
            correctAnswer: 1
        },
        {
            question: "What is digital marketing?",
            options: [
                "Traditional advertising",
                "Marketing using digital technologies",
                "Only social media",
                "Only email marketing"
            ],
            correctAnswer: 1
        },
        {
            question: "What is supply and demand?",
            options: [
                "A business concept",
                "A fundamental economic principle",
                "A marketing strategy",
                "A social theory"
            ],
            correctAnswer: 1
        },
        {
            question: "What is cognitive psychology?",
            options: [
                "The study of behavior only",
                "The study of mental processes",
                "The study of emotions only",
                "The study of society only"
            ],
            correctAnswer: 1
        },
        {
            question: "What is social inequality?",
            options: [
                "Equal opportunities for all",
                "Unequal distribution of resources and opportunities",
                "Social harmony",
                "Economic equality"
            ],
            correctAnswer: 1
        },
        {
            question: "What is market research?",
            options: [
                "Selling products",
                "Gathering information about markets and customers",
                "Advertising products",
                "Managing inventory"
            ],
            correctAnswer: 1
        },
        {
            question: "What is behavioral economics?",
            options: [
                "Traditional economics",
                "Economics that considers human psychology",
                "Business economics",
                "Social economics"
            ],
            correctAnswer: 1
        },
        {
            question: "What is social psychology?",
            options: [
                "The study of individual behavior",
                "The study of how people think about and influence each other",
                "The study of society only",
                "The study of economics only"
            ],
            correctAnswer: 1
        }
    ];
}

// Generate Technology specific MCQs
function generateTechnologyMCQs() {
    return [
        {
            question: "What is robotics?",
            options: [
                "The study of robots only",
                "The design and operation of robots",
                "The study of computers only",
                "The study of machines only"
            ],
            correctAnswer: 1
        },
        {
            question: "What is renewable energy?",
            options: [
                "Energy that runs out",
                "Energy that can be replenished naturally",
                "Energy from fossil fuels",
                "Energy from nuclear power"
            ],
            correctAnswer: 1
        },
        {
            question: "What is automation?",
            options: [
                "Manual work",
                "Using technology to perform tasks automatically",
                "Human labor",
                "Traditional methods"
            ],
            correctAnswer: 1
        },
        {
            question: "What is solar energy?",
            options: [
                "Energy from wind",
                "Energy from the sun",
                "Energy from water",
                "Energy from coal"
            ],
            correctAnswer: 1
        },
        {
            question: "What is wind energy?",
            options: [
                "Energy from the sun",
                "Energy from moving air",
                "Energy from water",
                "Energy from heat"
            ],
            correctAnswer: 1
        },
        {
            question: "What is a robot?",
            options: [
                "A computer",
                "A machine that can perform tasks automatically",
                "A human",
                "A tool"
            ],
            correctAnswer: 1
        },
        {
            question: "What is energy efficiency?",
            options: [
                "Using more energy",
                "Using less energy to accomplish the same task",
                "Wasting energy",
                "Storing energy"
            ],
            correctAnswer: 1
        },
        {
            question: "What is sustainable technology?",
            options: [
                "Technology that harms the environment",
                "Technology that minimizes environmental impact",
                "Technology that uses fossil fuels",
                "Technology that is expensive"
            ],
            correctAnswer: 1
        },
        {
            question: "What is smart technology?",
            options: [
                "Expensive technology",
                "Technology that can learn and adapt",
                "Simple technology",
                "Old technology"
            ],
            correctAnswer: 1
        },
        {
            question: "What is the future of technology?",
            options: [
                "Staying the same",
                "Continued innovation and advancement",
                "Going backwards",
                "Becoming simpler"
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

// Add error handling and retry functionality
function handleFileError(error, fileName) {
    console.error('File processing error:', error);
    
    const uploadArea = document.getElementById('upload-area');
    uploadArea.innerHTML = `
        <div class="upload-content">
            <i class="fas fa-exclamation-triangle" style="color: #f59e0b;"></i>
            <h3>Error Processing File</h3>
            <p>${fileName}</p>
            <p style="color: #ef4444; font-size: 14px;">${error.message}</p>
            <button class="retry-btn" onclick="resetUploadArea()">
                <i class="fas fa-redo"></i>
                Try Again
            </button>
        </div>
    `;
}

// Reset upload area
function resetUploadArea() {
    const uploadArea = document.getElementById('upload-area');
    const fileGenerateBtn = document.getElementById('file-generate-btn');
    
    uploadArea.innerHTML = `
        <div class="upload-content">
            <i class="fas fa-cloud-upload-alt"></i>
            <h3>Upload Your Document</h3>
            <p>Drag & drop files here or click to browse</p>
            <span class="file-types">Supported: PDF, DOCX, TXT, PPTX</span>
        </div>
    `;
    
    fileGenerateBtn.disabled = true;
    // Clear the global file reference
    window.selectedFile = null;
    
    // Re-add event listeners
    setupFileUpload();
}
