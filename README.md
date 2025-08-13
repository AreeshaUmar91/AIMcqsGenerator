# AI MCQs Generator

A modern, attractive website for generating intelligent multiple-choice questions using AI. Built with HTML, CSS, and JavaScript featuring a sleek black color scheme and responsive design.

## Features

- **Attractive Design**: Modern black color scheme with gradient accents and smooth animations
- **Topic Input**: Enter any topic to generate 10 relevant MCQs
- **File Upload**: Support for PDF, DOCX, TXT, and PPTX files with **actual content analysis**
- **Smart AI**: Generates contextually relevant questions based on **actual file content**
- **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Download**: Export generated MCQs as a text file
- **Regenerate**: Create new sets of MCQs with the same input

## How to Use

### 1. Home Page
- Visit the index page to see the introduction
- Click the "Get Started" button to proceed to the generator

### 2. Generate MCQs
- **Topic Input Tab**: 
  - Enter any topic (e.g., "Machine Learning", "World History")
  - Use suggestion chips for popular topics
  - Click "Generate MCQs" to create questions
  
- **File Upload Tab**:
  - Drag & drop files or click to browse
  - Supported formats: PDF, DOCX, TXT, PPTX
  - **The system actually reads and analyzes your file content**
  - Generates MCQs based on **actual document content**, not just filename
  - Click "Generate MCQs from File" after selecting a file

### 3. View Results
- Generated MCQs are displayed with multiple choice options
- **File-based MCQs are generated from actual document content analysis**
- Correct answers are highlighted in green
- Use action buttons to download or regenerate MCQs

## How It Works

### Content Analysis
- **Text Files (.txt)**: Direct content reading and analysis
- **PDF Files**: Text extraction and content analysis
- **Office Files (.docx, .pptx)**: Content extraction and analysis
- **Smart MCQ Generation**: Questions are based on:
  - Key concepts found in the document
  - Document structure and purpose
  - Main topics and themes
  - Content complexity and audience

### Topic-Based Generation
- For topic input, generates relevant MCQs using predefined knowledge bases
- Specialized MCQs for: Machine Learning, History, Physics, Literature, and more

## File Structure

```
aiMcqsGenerator/
├── index.html          # Home page with introduction
├── generator.html      # MCQ generation interface
├── styles.css          # Attractive black color scheme styling
├── script.js           # Interactive functionality with content analysis
└── README.md           # This file
```

## Getting Started

1. **Download/Clone** the project files
2. **Open** `index.html` in your web browser
3. **Navigate** to the generator page
4. **Start creating** MCQs from topics or **upload files for content-based generation**!

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Customization

The website uses CSS custom properties and can be easily customized:
- Change colors in `styles.css`
- Modify animations and transitions
- Add new features in `script.js`
- Enhance content analysis algorithms

## Future Enhancements

- Integration with actual AI APIs for even smarter content analysis
- More question types (True/False, Fill in the blanks)
- User accounts and question history
- Advanced question difficulty settings
- Export to various formats (PDF, Word, etc.)
- Enhanced file format support with better parsing libraries

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **JavaScript (ES6+)**: Interactive functionality with FileReader API
- **Font Awesome**: Icons
- **Google Fonts**: Typography

## License

This project is open source and available under the MIT License.

---

**Note**: This website now **actually reads and analyzes file content** to generate relevant MCQs. For production use, consider integrating with advanced AI services for even better content understanding and question generation.
