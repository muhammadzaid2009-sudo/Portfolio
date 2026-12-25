(() => {
  document.querySelectorAll('.video-demo video').forEach(video => {
    const fallback = video.parentElement.querySelector('.video-fallback');
    function showFallback() {
      if (fallback) fallback.hidden = false;
      video.hidden = true;
    }
    video.addEventListener('error', showFallback);
    video.querySelectorAll('source').forEach(source => source.addEventListener('error', showFallback));
    if (video.error || !video.canPlayType('video/mp4')) showFallback();
  });
})();
