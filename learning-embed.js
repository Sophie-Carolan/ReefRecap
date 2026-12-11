(() => {
  const frame = document.querySelector('.learning-frame');
  if (!frame) return;
  const origin = new URL(frame.src).origin;
  window.addEventListener('message', event => {
    if (event.source !== frame.contentWindow || event.origin !== origin || event.data?.type !== 'reefrecap:resize') return;
    const height = event.data.height;
    if (typeof height !== 'number' || !Number.isFinite(height) || height < 100 || height > 50000) return;
    frame.style.height = `${Math.ceil(height) + 2}px`;
  });
})();
