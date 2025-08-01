// Custom Cursor

let mouseCursor = document.querySelector('.cursor');

window.addEventListener('mousemove', (e) => {
    mouseCursor.style.top = e.pageY + "px";
    mouseCursor.style.left = e.pageX + "px";
})

// Image hover

const triggerImages = document.querySelectorAll('.hover-trigger');

triggerImages.forEach(img => {
  img.addEventListener('mouseenter', () => {
    mouseCursor.classList.add('img-hovered');
  });
  img.addEventListener('mouseleave', () => {
    mouseCursor.classList.remove('img-hovered');
  });
});
