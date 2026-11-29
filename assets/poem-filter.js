// Poem filter for poems.html: filters sections by title or author.
(function () {
  var input = document.getElementById('poem-search');
  var empty = document.getElementById('no-poems');
  if (!input) return;

  function normalizeQuery(q) {
    return q.trim().toLowerCase();
  }

  function sectionText(section) {
    var title = section.querySelector('h2');
    var author = section.querySelector('.author');
    return ((title ? title.textContent : '') + ' ' + (author ? author.textContent : '')).toLowerCase();
  }

  function filterPoems() {
    var q = normalizeQuery(input.value);
    var sections = document.querySelectorAll('main section');
    var visible = 0;
    sections.forEach(function (section) {
      var hit = !q || sectionText(section).indexOf(q) !== -1;
      section.style.display = hit ? '' : 'none';
      if (hit) visible++;
    });
    if (empty) empty.style.display = visible ? 'none' : 'block';
  }

  input.addEventListener('input', filterPoems);
})();
