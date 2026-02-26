// common JS
document.addEventListener('DOMContentLoaded',function(){console.log('common loaded')});

// head.html을 불러와서 삽입하는 함수
async function injectHead() {
  const node = document.querySelector('[data-include="head"]');
  if (!node) return;

  const res = await fetch('../includes/head.js', { cache: 'no-cache' });
  node.innerHTML = await res.text();
}
document.addEventListener('DOMContentLoaded', injectHead);