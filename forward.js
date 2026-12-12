// Sends a visitor of the old GitHub Pages address on to the page's new home,
// without leaving the old page in the back history. The target is the page's
// own canonical link, so each page names its new address once. Without
// JavaScript, the meta refresh and the visible link do the same job.
var link = document.querySelector('link[rel="canonical"]');
if (link && link.href) location.replace(link.href);
