(() => {
  // shared/navigation.js
  var marker = document.querySelector('meta[name="library-root"]');
  var libraryRoot = /^https?:$/.test(location.protocol) ? marker?.content : null;
  function updateNavigation() {
    if (!libraryRoot) return;
    for (const link of document.querySelectorAll("a[data-chapter]")) {
      link.href = libraryRoot + link.dataset.chapter;
    }
  }

  // shared/legacy.js
  var legacyChapterPath = "sogu/2/";
  function hasLegacyQuery(address) {
    return ["verse", "lang", "style"].some((parameter) => address.searchParams.has(parameter));
  }

  // library/forward-links.js
  updateNavigation();
  window.addEventListener("hashchange", forwardSelection);
  forwardSelection();
  function forwardSelection() {
    const address = new URL(location.href);
    const selection = address.hash.match(/^#([a-z][a-z0-9-]*)-(\d+)-\d+(?:-[abcd]-(?:lv|web|kjv))?$/);
    const path = selection ? `${selection[1]}/${selection[2]}/` : hasLegacyQuery(address) ? legacyChapterPath : null;
    if (path) {
      const chapter = Array.from(document.links).find((link) => link.dataset.chapter === path);
      if (chapter) location.replace(chapter.href + address.search + address.hash);
    }
  }
})();
