// Lazy-load Godot iframe on click — avoids loading multi-MB game until user wants it.
(function () {
  const placeholder = document.querySelector('[data-embed-placeholder]');
  if (!placeholder) return;

  const src = placeholder.dataset.src;
  const w = placeholder.dataset.width || '960';
  const h = placeholder.dataset.height || '600';

  if (!src) return;

  placeholder.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.allow = 'autoplay; fullscreen; gamepad';
    iframe.allowFullscreen = true;
    iframe.style.aspectRatio = `${w} / ${h}`;
    iframe.style.width = '100%';
    iframe.style.height = 'auto';
    iframe.style.display = 'block';
    placeholder.replaceWith(iframe);
  }, { once: true });
})();
