document.addEventListener('DOMContentLoaded', () => {
  const questionsTab = document.getElementById('questions');

  questionsTab.innerHTML = `
    <div class="container">
      <h3>Select a Language for Interview Questions</h3>
      <select class="form-select mb-3" id="languageSelect">
        <option value="" selected disabled>Choose a language</option>
        <option value="Java">Java</option>
        <option value="Python">Python</option>
        <option value="HTML">HTML</option>
        <option value="CSS">CSS</option>
        <option value="JavaScript">JavaScript</option>
      </select>
      <div id="questionsList" class="mb-4"></div>
      <button id="downloadBtn" class="btn btn-primary" style="display:none;">Download PDF</button>
    </div>
  `;

  const languageSelect = document.getElementById('languageSelect');
  const questionsList = document.getElementById('questionsList');
  const downloadBtn = document.getElementById('downloadBtn');
  const interviewQuestions = {
    Java: [
      'What are the main features of Java?',
      'Explain the concept of OOP in Java.',
      'What is JVM and how does it work?',
      'What are exceptions? How are they handled in Java?'
    ],
    Python: [
      'What are Python’s key features?',
      'Explain Python’s memory management.',
      'What are Python decorators?',
      'How do you handle exceptions in Python?'
    ],
    HTML: [
      'What is semantic HTML?',
      'Explain the difference between div and span.',
      'What are data- attributes?',
      'What are some new features in HTML5?'
    ],
    CSS: [
      'What is the box model?',
      'Explain flexbox and grid.',
      'How do CSS selectors work?',
      'What are pseudo-classes and pseudo-elements?'
    ],
    JavaScript: [
      'What are closures?',
      'Explain event delegation.',
      'What is the difference between == and ===?',
      'What are Promises and async/await?'
    ]
  };

  // Map language to respective PDF URLs in the /pdf folder
  // const pdfLinks = {
  //   // Add your PDF files here, keep the naming consistent with your pdf folder
  //   Java: './pdf/java-Java-Interview-Questions-and-Answers-PDF-Free-Download.pdf',          // Add Java PDF here
  //   Python: './pdf/python-Python-Interview-Questions-Answers-Free-PDF.pdf',      // Add Python PDF here
  //   HTML: './pdf/html-HTML-questions.pdf',          // Add HTML PDF here
  //   CSS: './pdf/css-CSS-Questions.pdf',            // Add CSS PDF here
  //   JavaScript: './pdf/javascript-javascript-interview-questions-and-answers-pdf-free.pdf' // Add JavaScript PDF here
  // };
  const pdfLinks = {
  Java: './pdf/Java-Interview-Questions-and-Answers-PDF-Free-Download.pdf',
  Python: './pdf/Python-Interview-Questions-Answers-Free-PDF.pdf',
  HTML: './pdf/HTML-questions.pdf',
  CSS: './pdf/CSS-Questions.pdf',
  JavaScript: './pdf/javascript-interview-questions-and-answers-pdf-free.pdf'
};

// // Function to open PDF in a new tab
// function openPdf(language) {
//   const pdfPath = pdfLinks[language];
//   if (pdfPath) {
//     window.open(pdfPath, '_blank');
//   } else {
//     console.error(`PDF not found for ${language}`);
//   }
// }
// function openPdf(language) {
//   const pdfPath = pdfLinks[language];
//   if (pdfPath) {
//     try {
//       window.open(pdfPath, '_blank');
//     } catch (error) {
//       console.error(`Error opening PDF: ${error}`);
//       alert('Error opening PDF. Please try again later.');
//     }
//   } else {
//     console.error(`PDF not found for ${language}`);
//     alert('PDF not available for this language yet!');
//   }
// }

  let selectedLanguage = null;

  function renderQuestions(language) {
    const questions = interviewQuestions[language] || [];
    if (questions.length === 0) {
      questionsList.innerHTML = '<p>No questions available for this language yet.</p>';
      downloadBtn.style.display = 'none';
      return;
    }

    const listItems = questions.map(q => `<li>${q}</li>`).join('');
    questionsList.innerHTML = `<ul>${listItems}</ul>`;
    downloadBtn.style.display = 'inline-block';
  }

  languageSelect.addEventListener('change', () => {
    selectedLanguage = languageSelect.value;
    renderQuestions(selectedLanguage);
  });

  downloadBtn.addEventListener('click', () => {
    if (!selectedLanguage) return;

    const pdfUrl = pdfLinks[selectedLanguage];
    if (pdfUrl) {
      const a = document.createElement('a');
      a.href = pdfUrl;
      a.download = `${selectedLanguage}-Interview-Questions.pdf`;
      a.click();
    } else {
      alert('PDF not available for this language yet!');
    }
  });
});
