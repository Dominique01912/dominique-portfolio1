// Pinadali at lininis na script.js para hindi ma-interfere sa mobile navbar

const header = document.querySelector('.header.container');

document.addEventListener('scroll', () => {
    var scroll_position = window.scrollY;
    if (scroll_position > 250) {
        header.style.backgroundColor = '#293241';
    } else {
        header.style.backgroundColor = 'rgba(31, 30, 30, 0.95)';
    }
});

// Type every part of the hero introduction in order, through FUTURE DEVELOPER.
(() => {
  const lines = [
    { text: 'Hello, I am', target: 'typed-greeting', cursor: 'cursor-greeting' },
    { text: 'Dominique', target: 'typed-firstname', cursor: 'cursor-firstname' },
    { text: 'A. Buenafe', target: 'typed-surname', cursor: 'cursor-surname' },
    { text: 'BSIT Student | Future Developer', target: 'typed-tagline', cursor: 'cursor-tagline' }
  ];

  const cursors = lines.map(line => document.getElementById(line.cursor));
  lines.forEach(line => {
    const target = document.getElementById(line.target);
    if (target) target.textContent = '';
  });
  cursors.forEach((cursor, i) => {
    if (cursor) cursor.textContent = i === 0 ? '|' : '';
  });

  let lineIndex = 0;
  let charIndex = 0;

  function typeNext() {
    if (lineIndex >= lines.length) return;

    const line = lines[lineIndex];
    const target = document.getElementById(line.target);
    if (!target) return;

    if (charIndex < line.text.length) {
      target.textContent += line.text.charAt(charIndex);
      charIndex += 1;
      window.setTimeout(typeNext, 105);
      return;
    }

    if (cursors[lineIndex]) cursors[lineIndex].textContent = '';
    lineIndex += 1;
    charIndex = 0;

    if (lineIndex < lines.length) {
      if (cursors[lineIndex]) cursors[lineIndex].textContent = '|';
      window.setTimeout(typeNext, 280);
    }
  }

  window.setTimeout(typeNext, 450);
})();
