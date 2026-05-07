const app = document.querySelector("#app");
const soundToggle = document.querySelector("#sound-toggle");
let soundEnabled = localStorage.getItem("malcom-sound") === "on";
let audioContext;

const formatter = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" });
const monthFormatter = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" });
const categoryIcons = { book: "§", key: "TJ", kana: "あ", beer: "C₂H₆O" };

function route() {
  const hash = window.location.hash || "#/";
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts[0] === "resume") return render("resume");
  if (parts[0] === "now") return render("now");
  if (parts[0] === "archive") return render("archive");
  if (parts[0] === "guestbook") return render("guestbook");
  if (parts[0] === "category" && categories[parts[1]]) return render("category", parts[1]);
  if (parts[0] === "post") return render("post", parts[1]);
  render("home");
}

function render(view, value) {
  app.classList.remove("content-enter");
  app.classList.add("content-exit");
  playClick(190, 0.025);
  window.setTimeout(() => {
    if (view === "home") app.innerHTML = homeTemplate();
    if (view === "category") app.innerHTML = categoryTemplate(value);
    if (view === "post") app.innerHTML = postTemplate(value);
    if (view === "resume") app.innerHTML = resumeTemplate();
    if (view === "now") app.innerHTML = nowTemplate();
    if (view === "archive") app.innerHTML = archiveTemplate();
    if (view === "guestbook") app.innerHTML = guestbookTemplate();
    setActiveNav();
    if (view === "guestbook") hydrateGuestbook();
    app.classList.remove("content-exit");
    app.classList.add("content-enter");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 140);
}

function sortedPosts(list = posts) {
  return [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
}

function iconFor(category) {
  return categoryIcons[category.icon] || "•";
}

function formatDate(date) {
  return formatter.format(new Date(date + "T12:00:00"));
}

function tagRow(post) {
  return '<div class="tag-row">' + (post.tags || []).map((tag) => '<span>' + tag + '</span>').join("") + '</div>';
}

function categoryChip(post) {
  const category = categories[post.category];
  return '<a class="category-chip" href="#/category/' + post.category + '"><span class="badge-icon">' + iconFor(category) + '</span>' + category.title + '</a>';
}

function postCard(post) {
  const category = categories[post.category];
  return '<article class="post-card ' + category.color + '">' +
    '<div class="post-meta"><time datetime="' + post.date + '">' + formatDate(post.date) + '</time>' + categoryChip(post) + '</div>' +
    '<h3><a href="#/post/' + post.slug + '">' + post.title + '</a></h3>' +
    '<p>' + post.excerpt + '</p>' + tagRow(post) +
    '<a class="read-link" href="#/post/' + post.slug + '">Read entry</a>' +
  '</article>';
}

function homeTemplate() {
  return '<section class="intro-grid">' +
    '<div class="about-panel">' +
      '<span class="window-label">about_me.txt</span>' +
      '<figure class="profile-portrait home-portrait"><img src="assets/profile-picture.jpg" alt="Sepia-toned profile portrait of Malcolm Pickering"><figcaption>profile_pic.png</figcaption></figure>' +
      '<h1>Malcolm\'s corner of the web.</h1>' +
      '<p>Mal.com is a personal blog with a deliberately early-web silhouette: compact navigation, visible seams, date-stamped posts, and project rooms for the parts of life that keep collecting notes.</p>' +
      '<p>The vibe is late-90s/early-2000s personal site, but the motion is smoother: animated route changes, tactile hover states, and pages that click through like a small desktop interface.</p>' +
    '</div>' +
    '<aside class="ticker-panel" aria-label="Site notes"><span class="window-label">site_notes.log</span><ul>' +
      '<li><a href="#/now">Now page</a> tracks current work.</li>' +
      '<li><a href="#/archive">Archive</a> groups posts by month.</li>' +
      '<li><a href="rss.xml">RSS</a> is ready for feed readers.</li>' +
      '<li>New posts live in <code>posts.js</code>.</li>' +
    '</ul></aside>' +
  '</section>' +
  '<section class="post-section"><div class="section-heading"><span>recent transmissions</span><strong>' + posts.length + ' entries</strong></div><div class="post-list">' + sortedPosts().map(postCard).join("") + '</div></section>';
}

function categoryTemplate(slug) {
  const category = categories[slug];
  const categoryPosts = sortedPosts(posts.filter((post) => post.category === slug));
  return '<section class="category-hero ' + category.color + '">' +
    '<a class="back-link" href="#/">Back to home</a><span class="window-label">personal_projects/' + slug + '</span>' +
    '<h1><span class="hero-badge">' + iconFor(category) + '</span>' + category.title + '</h1><p>' + category.kicker + '</p>' +
  '</section>' +
  '<section class="post-section"><div class="section-heading"><span>category archive</span><strong>' + categoryPosts.length + ' entries</strong></div><div class="post-list">' + categoryPosts.map(postCard).join("") + '</div></section>';
}

function postTemplate(slug) {
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) return '<section class="about-panel"><span class="window-label">404.html</span><h1>Post not found.</h1><p>That entry is not in the archive yet.</p><a class="read-link" href="#/">Return home</a></section>';
  const category = categories[post.category];
  return '<article class="full-post ' + category.color + '">' +
    '<a class="back-link" href="#/category/' + post.category + '">Back to ' + category.title + '</a>' +
    '<div class="post-meta"><time datetime="' + post.date + '">' + formatDate(post.date) + '</time>' + categoryChip(post) + '</div>' +
    '<h1>' + post.title + '</h1>' + tagRow(post) + post.body.map((paragraph) => '<p>' + paragraph + '</p>').join("") +
  '</article>';
}

function resumeTemplate() {
  return '<section class="resume-page"><div class="resume-hero"><div>' +
    '<span class="window-label">resume_and_professional_work</span><h1>Resume &amp; Professional Work</h1>' +
    '<p>IT telephony, endpoint management, office communications infrastructure, and the next wave of useful internal business tools.</p>' +
    '<div class="download-row"><a class="download-button" href="file:///Users/malcolmpickering/Documents/Resume/Malcolm%20Pickering%20IT%20Applications%20Admin%20.docx" download>Download DOCX</a><a class="download-button" href="assets/malcolm-pickering-resume.pdf" download>Download PDF</a></div>' +
  '</div></div>' +
  '<div class="resume-grid"><article><h2>Profile</h2>' +
    '<p>IT Telephony specialist specializing in user endpoint management. I do everything related to office communications: From the wifi box above your head or ethernet jack at foot, to the wiring closet, I make the phones ring, from Avaya hardphones to virtual Microsoft Teams connections.</p>' +
    '<p>In my current role I am transitioning from Telephony to Salesforce organization site infrastructure. I am devoting much of my time expanding my skills in AI coding, and hope to soon release a few business insight apps to help my friends and family.</p>' +
  '</article><article><h2>Selected Work</h2><ul>' +
    '<li><a href="file:///Users/malcolmpickering/Documents/Resume/Writing_Sample_Malcolm_Pickering.docx" download>Download writing sample</a></li>' +
    '<li>IT applications administration and office communications support</li><li>AI coding practice and business insight app development</li>' +
  '</ul></article><article><h2>Contact</h2>' +
    '<p><a href="mailto:malcolmyoungpickering@outlook.com">malcolmyoungpickering@outlook.com</a></p>' +
    '<p><a href="https://linkedin.com/in/malcolmyoungpickering">linkedin.com/in/malcolmyoungpickering</a></p>' +
  '</article></div></section>';
}

function nowTemplate() {
  return '<section class="about-panel now-page"><span class="window-label">now.html</span><h1>Now</h1><p>A small status page for what is currently getting attention.</p>' +
    '<div class="status-grid"><article><h2>Work</h2><p>Transitioning from telephony toward Salesforce organization site infrastructure.</p></article>' +
    '<article><h2>Learning</h2><p>Expanding practical AI coding skills and turning experiments into useful business insight apps.</p></article>' +
    '<article><h2>Projects</h2><p>Building Mal.com, collecting Jeep notes, keeping Japanese study visible, and leaving room for Weber Brewery logs.</p></article></div></section>';
}

function archiveTemplate() {
  const groups = sortedPosts().reduce((acc, post) => {
    const key = post.date.slice(0, 7);
    acc[key] = acc[key] || [];
    acc[key].push(post);
    return acc;
  }, {});
  return '<section class="about-panel archive-page"><span class="window-label">archive_index</span><h1>Archive</h1><p>All posts grouped by publishing month.</p><div class="archive-list">' +
    Object.entries(groups).map(([key, group]) => '<section class="archive-month"><h2>' + monthFormatter.format(new Date(key + '-02T12:00:00')) + '</h2>' + group.map((post) => {
      const category = categories[post.category];
      return '<a href="#/post/' + post.slug + '"><time datetime="' + post.date + '">' + post.date + '</time><span>' + iconFor(category) + '</span>' + post.title + '</a>';
    }).join("") + '</section>').join("") + '</div></section>';
}

function guestbookTemplate() {
  return '<section class="about-panel guestbook-page"><span class="window-label">guestbook.cgi</span><h1>Guestbook</h1>' +
    '<p>Static-site guestbook. Entries are saved in this browser only, which is charmingly local and extremely 1999.</p>' +
    '<form class="guestbook-form" id="guestbook-form"><label>Name <input id="guest-name" maxlength="40" autocomplete="name" placeholder="cool visitor"></label>' +
    '<label>Message <textarea id="guest-message" maxlength="220" rows="4" placeholder="leave a note"></textarea></label>' +
    '<button class="download-button" type="submit">Sign Guestbook</button></form><div class="guestbook-entries" id="guestbook-entries"></div></section>';
}

function hydrateGuestbook() {
  const form = document.querySelector("#guestbook-form");
  const entries = document.querySelector("#guestbook-entries");
  const saved = JSON.parse(localStorage.getItem("malcom-guestbook") || "[]");
  function draw() {
    const list = saved.length ? saved : [{ name: "Mal.com", message: "Welcome to the guestbook.", date: "1999-12-31" }];
    entries.innerHTML = list.map((entry) => '<article class="guestbook-entry"><strong>' + escapeHtml(entry.name) + '</strong><time>' + escapeHtml(entry.date) + '</time><p>' + escapeHtml(entry.message) + '</p></article>').join("");
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#guest-name").value.trim() || "anonymous";
    const message = document.querySelector("#guest-message").value.trim();
    if (!message) return;
    saved.unshift({ name, message, date: new Date().toISOString().slice(0, 10) });
    localStorage.setItem("malcom-guestbook", JSON.stringify(saved.slice(0, 12)));
    form.reset();
    playClick(330, 0.06);
    draw();
  });
  draw();
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
}

function setActiveNav() {
  const current = window.location.hash || "#/";
  document.querySelectorAll(".primary-nav a, .utility-nav a").forEach((link) => {
    link.toggleAttribute("aria-current", link.getAttribute("href") === current);
  });
}

function playClick(frequency = 240, gain = 0.035) {
  if (!soundEnabled) return;
  audioContext = audioContext || new AudioContext();
  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();
  oscillator.type = "square";
  oscillator.frequency.value = frequency;
  volume.gain.value = gain;
  oscillator.connect(volume);
  volume.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.045);
}

function initSoundToggle() {
  if (!soundToggle) return;
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  soundToggle.textContent = soundEnabled ? "Sound: on" : "Sound: off";
  soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem("malcom-sound", soundEnabled ? "on" : "off");
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    soundToggle.textContent = soundEnabled ? "Sound: on" : "Sound: off";
    playClick(420, 0.07);
  });
}

window.addEventListener("hashchange", route);
window.addEventListener("load", () => {
  initSoundToggle();
  route();
});
