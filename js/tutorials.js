// Tutorials JS - Academia Ugarte Tutoriales

// 1. Theme Helper (similar to main.js)
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// 2. Initialize Documentation Events
document.addEventListener('DOMContentLoaded', () => {
  // Theme init
  initTheme();
  
  // Theme switcher events
  const themeToggles = document.querySelectorAll('.theme-toggle');
  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', toggleTheme);
  });

  // Mobile Menu Toggle (similar to main.js)
  const menuBtn = document.querySelector('.menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'var(--bg-card)';
        navLinks.style.padding = '20px';
        navLinks.style.borderBottom = '1px solid var(--border-color)';
        navLinks.style.gap = '16px';
        navLinks.style.zIndex = '99';
      }
    });
  }

  // 3. Tab Switching Lógica
  const tabButtons = document.querySelectorAll('.docs-tab-btn');
  const docSections = document.querySelectorAll('.doc-section');
  
  // Handle URL hash navigation for direct linking to tutorials
  function handleHashNavigation() {
    const hash = window.location.hash;
    if (hash) {
      const activeTabId = hash.replace('#', '');
      const targetButton = document.querySelector(`.docs-tab-btn[data-tab="${activeTabId}"]`);
      if (targetButton) {
        activateTab(activeTabId);
      }
    }
  }

  function activateTab(tabId) {
    // Update button states
    tabButtons.forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Update section visibility
    docSections.forEach(section => {
      if (section.id === `section-${tabId}`) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
    });
    
    // Scroll to top of content in mobile view
    if (window.innerWidth <= 1024) {
      const contentElem = document.querySelector('.docs-content');
      if (contentElem) {
        window.scrollTo({
          top: contentElem.offsetTop - 120,
          behavior: 'smooth'
        });
      }
    }
  }

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabId = button.getAttribute('data-tab');
      activateTab(tabId);
      // Update browser history hash
      history.pushState(null, null, `#${tabId}`);
    });
  });

  // Check on load
  handleHashNavigation();
  // Listen for hash change in case user navigates back/forward
  window.addEventListener('hashchange', handleHashNavigation);

  // 4. Copy Code to Clipboard
  const copyBtn = document.querySelector('.copy-code-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const codeText = document.getElementById('json-template-code').innerText;
      navigator.clipboard.writeText(codeText).then(() => {
        const originalText = copyBtn.innerText;
        copyBtn.innerText = '¡Copiado!';
        copyBtn.style.background = '#10b981'; // green-500
        copyBtn.style.color = '#ffffff';
        
        setTimeout(() => {
          copyBtn.innerText = originalText;
          copyBtn.style.background = '';
          copyBtn.style.color = '';
        }, 2000);
      }).catch(err => {
        console.error('Error al copiar: ', err);
      });
    });
  }

  // 5. Interactive JSON Schema Validator
  const validateBtn = document.getElementById('btn-validate-json');
  const textarea = document.getElementById('json-input');
  const output = document.getElementById('validation-output');

  if (validateBtn && textarea && output) {
    validateBtn.addEventListener('click', () => {
      const text = textarea.value.trim();
      
      if (!text) {
        showValidationResult('Por favor, ingresa el contenido JSON a validar.', 'error');
        return;
      }

      try {
        const data = JSON.parse(text);
        
        // Validation logic
        if (typeof data !== 'object' || data === null) {
          throw new Error('El elemento raíz debe ser un objeto JSON {}.');
        }

        // Must have 'questions' (as array) or 'flashcards' (as array)
        if (!data.questions && !data.flashcards) {
          throw new Error('El JSON debe contener al menos un arreglo "questions" o "flashcards".');
        }

        let errors = [];

        // Check questions structure
        if (data.questions) {
          if (!Array.isArray(data.questions)) {
            errors.push('El campo "questions" debe ser un arreglo de preguntas.');
          } else {
            data.questions.forEach((q, idx) => {
              const prefix = `Pregunta [${idx}]`;
              if (!q.id) errors.push(`${prefix}: Falta el campo obligatorio "id".`);
              if (!q.course) errors.push(`${prefix}: Falta el campo obligatorio "course".`);
              if (!q.subject) errors.push(`${prefix}: Falta el campo obligatorio "subject".`);
              if (!q.topic) errors.push(`${prefix}: Falta el campo obligatorio "topic".`);
              if (!q.questionText) errors.push(`${prefix}: Falta el campo obligatorio "questionText".`);
              
              if (!q.options) {
                errors.push(`${prefix}: Falta el campo obligatorio "options".`);
              } else if (!Array.isArray(q.options) || q.options.length < 2) {
                errors.push(`${prefix}: El campo "options" debe ser un arreglo con al menos 2 opciones.`);
              }
              
              if (q.correctIndex === undefined || typeof q.correctIndex !== 'number') {
                errors.push(`${prefix}: Falta el campo obligatorio "correctIndex" (debe ser un número).`);
              } else if (q.options && (q.correctIndex < 0 || q.correctIndex >= q.options.length)) {
                errors.push(`${prefix}: "correctIndex" (${q.correctIndex}) está fuera del rango del arreglo "options" (0 a ${q.options.length - 1}).`);
              }
              
              if (!q.explanation) errors.push(`${prefix}: Falta el campo obligatorio "explanation" (explicación de la respuesta).`);
            });
          }
        }

        // Check flashcards structure
        if (data.flashcards) {
          if (!Array.isArray(data.flashcards)) {
            errors.push('El campo "flashcards" debe ser un arreglo de flashcards.');
          } else {
            data.flashcards.forEach((f, idx) => {
              const prefix = `Flashcard [${idx}]`;
              if (!f.id) errors.push(`${prefix}: Falta el campo obligatorio "id".`);
              if (!f.course) errors.push(`${prefix}: Falta el campo obligatorio "course".`);
              if (!f.subject) errors.push(`${prefix}: Falta el campo obligatorio "subject".`);
              if (!f.front) errors.push(`${prefix}: Falta el campo obligatorio "front" (anverso).`);
              if (!f.back) errors.push(`${prefix}: Falta el campo obligatorio "back" (reverso).`);
            });
          }
        }

        if (errors.length > 0) {
          showValidationResult(`<strong>Estructura inválida:</strong><br>• ${errors.slice(0, 5).join('<br>• ')}${errors.length > 5 ? `<br>• y ${errors.length - 5} errores más...` : ''}`, 'error');
        } else {
          // Compute summary stats
          const qCount = data.questions ? data.questions.length : 0;
          const fCount = data.flashcards ? data.flashcards.length : 0;
          showValidationResult(`✓ ¡JSON Válido y listo para usar!<br><strong>Resumen detectado:</strong> ${qCount} preguntas, ${fCount} flashcards.`, 'success');
        }

      } catch (err) {
        showValidationResult(`<strong>Error de sintaxis JSON:</strong> ${err.message}`, 'error');
      }
    });
  }

  function showValidationResult(message, type) {
    output.className = `validation-output ${type}`;
    output.innerHTML = message;
  }
});
