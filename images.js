document.querySelectorAll('img').forEach(function(img) {
  function missing() {
    if (img.dataset.missing) return;
    img.dataset.missing = 'true';
    var note = document.createElement('div');
    note.className = 'asset-placeholder';
    note.textContent = 'Add artwork: ' + img.getAttribute('src');
    img.hidden = true; img.style.display = 'none';
    img.after(note);
  }
  img.addEventListener('error', missing);
  if (img.complete && !img.naturalWidth) missing();
});
