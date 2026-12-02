'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'js', 'data.js'), 'utf8'), sandbox);
const { TOURS } = sandbox.window.TOUR_DATA;

fs.mkdirSync(path.join(root, 'tours'), { recursive: true });

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

for (const tour of TOURS) {
  const html = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${esc(tour.summary.vi)}">
  <title>${esc(tour.name.vi)} · Lạc Việt Travel</title>
  <link rel="icon" href="../assets/images/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap">
  <link rel="stylesheet" href="../css/style.css">
  <script defer src="../js/i18n.js"></script>
  <script defer src="../js/data.js"></script>
  <script defer src="../js/state.js"></script>
  <script defer src="../js/audio.js"></script>
  <script defer src="../js/app.js"></script>
</head>
<body data-page="tour-detail" data-tour-id="${esc(tour.id)}" data-base="..">
  <a class="skip-link" href="#main" data-i18n="skipToMain">Bỏ qua đến nội dung chính</a>
  <header id="site-header"></header>

  <main id="main" class="container">
    <div id="tour-detail-root"></div>
  </main>

  <footer id="site-footer"></footer>
</body>
</html>
`;
  const target = path.join(root, tour.pageUrl);
  fs.writeFileSync(target, html, 'utf8');
}

console.log(`Generated ${TOURS.length} tour pages in ${path.join(root, 'tours')}`);
