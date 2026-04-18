// Знаходимо елементи за їхніми ID
const title = document.getElementById('title');
const btn = document.getElementById('mybtn');

// Перевірка в консолі (F12 -> Console)
console.log('Знайшов заголовок:', title); 
console.log('Знайшов кнопку:', btn);

// Логіка натискання
btn.addEventListener('click', function() { 
  title.textContent = 'JS працює! 🎉'; 
  title.style.color = 'teal';
  
  btn.textContent = 'Натиснуто ✓'; 
  btn.style.background = 'teal';   
  btn.style.color = 'white'; 
});