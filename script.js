const descriptions = {
  red: "You're bold, passionate, and full of energy. 🔥",
  blue: "You're calm, trustworthy, and love deep conversations. 🌊",
  yellow: "You're cheerful, optimistic, and bring joy to others. ☀️",
  green: "You're balanced, kind, and connected to nature. 🍃",
  purple: "You're creative, mysterious, and a dreamer. 🌌"
};

const buttons = document.querySelectorAll('.color-btn');
const descriptionText = document.getElementById('description');
const resultBox = document.getElementById('result');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const color = button.getAttribute('data-color');
    descriptionText.textContent = descriptions[color];
    resultBox.style.backgroundColor = color;
  });
});
