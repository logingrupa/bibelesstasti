(() => {
  // shared/navigation.js
  var marker = document.querySelector('meta[name="library-root"]');
  var online = /^https?:$/.test(location.protocol);
  var libraryRoot = online ? marker?.content : null;
  function libraryAddress() {
    if (!online) return null;
    if (marker?.dataset.public) return marker.dataset.public;
    const address = new URL(libraryRoot || location.href, location.origin);
    address.search = "";
    address.hash = "";
    return address.href;
  }
  function updateNavigation() {
    if (!libraryRoot) return;
    for (const link of document.querySelectorAll("a[data-chapter]")) {
      link.href = libraryRoot + link.dataset.chapter;
    }
  }

  // shared/share.js
  var latestRequest = 0;
  async function shareContent(payload, copyText, changed = () => false) {
    const request = ++latestRequest;
    const stale = () => request !== latestRequest || changed() || document.querySelector("dialog[open]");
    try {
      if (navigator.share) {
        await navigator.share(payload);
        return;
      }
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
    if (stale()) return;
    let copied;
    try {
      await navigator.clipboard.writeText(copyText);
      copied = true;
    } catch {
      copied = false;
    }
    if (!stale()) return { copied };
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
  var url = libraryAddress();
  if (url) {
    const button = document.querySelector("#share");
    const status = document.querySelector('[role="status"]');
    const dialog = document.querySelector("dialog");
    let clearStatus;
    button.hidden = false;
    button.addEventListener("click", async () => {
      clearTimeout(clearStatus);
      status.textContent = "";
      const fallback = await shareContent({ title: document.title, url }, url);
      if (!fallback) return;
      if (fallback.copied) {
        status.textContent = "Saite nokopēta";
        clearStatus = setTimeout(() => {
          status.textContent = "";
        }, 3e3);
        return;
      }
      const field = dialog.querySelector("input");
      field.value = url;
      dialog.showModal();
      field.select();
    });
  }
  function forwardSelection() {
    const address = new URL(location.href);
    const selection = address.hash.match(/^#([a-z][a-z0-9-]*)-(\d+)-\d+(?:-[abcd]-(?:lv|web|kjv))?$/);
    const path = selection ? `${selection[1]}/${selection[2]}/` : hasLegacyQuery(address) ? legacyChapterPath : null;
    if (path) {
      const chapter = Array.from(document.links).find(
        ({ dataset }) => dataset.chapter?.replace("3d/", "") === path
      );
      if (chapter) location.replace(chapter.href.replace("/3d/", "/") + address.search + address.hash);
    }
  }
})();
