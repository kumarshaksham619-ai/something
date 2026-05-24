const button = document.getElementById('togglePhone');
const phoneFrame = document.getElementById('phoneFrame');

if (button && phoneFrame) {
  button.addEventListener('click', () => {
    const isCompact = phoneFrame.classList.toggle('compact');
    button.textContent = isCompact ? 'Switch to full mobile view' : 'Switch to mobile view';
  });
}
