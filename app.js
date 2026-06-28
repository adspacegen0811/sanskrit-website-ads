/*
  =========================================
  DIGITAL SANSKRIT SCRIPTURE LIBRARY
  Client-side SPA Core Controller and Audio Synthesizer
  =========================================
*/

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Core Subsystems
  initTheme();
  initRouting();
  initGoldenParticles();
  initAmbientSynthesizer();
  initMobileMenu();
});

/* ==========================================================================
   1. ROUTER & VIEW RENDERING
   ========================================================================== */

function initRouting() {
  window.addEventListener("hashchange", handleRouting);
  // Initial load
  handleRouting();
}

function handleRouting() {
  const hash = window.location.hash || "#home";
  const appViewport = document.getElementById("app-viewport");
  
  // Close mobile nav if open
  document.getElementById("main-navigation").classList.remove("open");
  
  // Update nav active states
  updateActiveNavLink(hash);
  
  // Simple view router matching
  if (hash === "#home") {
    renderHomeView(appViewport);
  } else if (hash === "#scriptures") {
    renderScripturesView(appViewport);
  } else if (hash.startsWith("#scripture/")) {
    const scriptureId = hash.split("/")[1];
    renderScriptureDetailView(appViewport, scriptureId);
  } else if (hash.startsWith("#adhyaya/")) {
    const parts = hash.split("/");
    const scriptureId = parts[1];
    const adhyayaNum = parseInt(parts[2], 10);
    renderAdhyayaView(appViewport, scriptureId, adhyayaNum);
  } else if (hash === "#audio") {
    renderAudioView(appViewport);
  } else if (hash === "#search") {
    renderSearchView(appViewport);
  } else if (hash === "#bookmarks") {
    renderBookmarksView(appViewport);
  } else if (hash === "#about") {
    renderAboutView(appViewport);
  } else {
    // Fallback
    renderHomeView(appViewport);
  }
  
  // Scroll to top of viewport
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateActiveNavLink(hash) {
  const links = document.querySelectorAll(".nav-link");
  links.forEach(link => {
    const href = link.getAttribute("href");
    if (hash === href || (hash.startsWith("#scripture") && href === "#scriptures")) {
      link.classList.add("active");
    } else if (hash.startsWith("#adhyaya") && href === "#scriptures") {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

/* ==========================================================================
   2. VIEW BUILDERS
   ========================================================================== */

// --- LANDING / HOME VIEW ---
function renderHomeView(container) {
  container.innerHTML = `
    <section class="view-section container">
      <!-- Grand Hero Section -->
      <div class="hero-section" style="background-image: url('assets/hero_temple_library.jpg');">
        <div class="hero-overlay">
          <span class="hero-tagline">धर्मो रक्षति रक्षितः</span>
          <h2 class="hero-title">Digital Sanskrit<br>Scripture Library</h2>
          <p class="hero-subtitle">"Read, listen, and explore timeless Sanskrit scriptures with translations, Sandhi analysis, and synthesized audio recitations."</p>
          <div class="hero-actions">
            <button class="btn-primary" onclick="window.location.hash='#scriptures'">
              <i class="fa-solid fa-book-open"></i> Browse Scriptures
            </button>
            <button class="btn-secondary" onclick="window.location.hash='#about'">
              <i class="fa-solid fa-circle-info"></i> Study Philosophy
            </button>
          </div>
        </div>
      </div>

      <!-- Welcome Quote -->
      <div class="scripture-header">
        <span class="om-symbol" style="font-size: 3rem;">ॐ</span>
        <h3 class="sanskrit-text" style="font-size: 1.8rem; margin: 1rem 0;">
          विद्या ददाति विनयं विनयाद् याति पात्रताम् ।<br>
          पात्रत्वात् धनमाप्नोति धनाद् धर्मं ततः सुखम् ॥
        </h3>
        <p class="shloka-translation" style="text-align: center;">
          "Knowledge gives humility; from humility comes worthiness; from worthiness comes wealth; from wealth comes righteousness (Dharma), and from that comes happiness."
        </p>
        <div class="deco-divider">
          <div class="divider-line"></div>
          <div class="divider-symbol"><i class="fa-solid fa-bell"></i></div>
          <div class="divider-line"></div>
        </div>
      </div>

      <!-- Featured Bookshelf -->
      <h3 class="section-headline">Featured Scriptures</h3>
      <div class="library-grid" id="featured-bookshelf"></div>

      <!-- Bookmarks & Recents Split Layout -->
      <div class="home-split-row">
        <!-- Recently Viewed Panel -->
        <div class="side-panel">
          <div class="panel-header">
            <i class="fa-solid fa-clock-rotate-left"></i>
            <span>Recently Studied</span>
          </div>
          <div class="panel-list" id="recent-studies-list">
            <!-- Loaded dynamically -->
          </div>
        </div>

        <!-- Bookmarks Quick Access Panel -->
        <div class="side-panel">
          <div class="panel-header">
            <i class="fa-solid fa-star"></i>
            <span>Saved Verses</span>
          </div>
          <div class="panel-list" id="bookmarked-shlokas-list">
            <!-- Loaded dynamically -->
          </div>
        </div>
      </div>
    </section>
  `;
  
  // Render Scripture Cards
  const shelf = document.getElementById("featured-bookshelf");
  SCRIPTURE_DB.scriptures.forEach(scrip => {
    shelf.appendChild(createScriptureCard(scrip));
  });

  // Render Lists
  renderRecentStudies();
  renderBookmarkedVersesPanel();
}

// --- SCRIPTURES DIRECTORY VIEW ---
function renderScripturesView(container) {
  container.innerHTML = `
    <section class="view-section container">
      <div class="scripture-header">
        <h2 class="scripture-name">Sacred Scriptures Library</h2>
        <div class="deco-divider">
          <div class="divider-line"></div>
          <div class="divider-symbol"><i class="fa-solid fa-book-open"></i></div>
          <div class="divider-line"></div>
        </div>
        <p class="scripture-desc">Browse our collection of foundational Vedic (Shruti) and post-Vedic (Smriti) Sanskrit texts. Each is fully annotated with grammatical sandhi breakdowns and audio recitations.</p>
      </div>

      <div class="library-grid" id="full-library-grid"></div>
    </section>
  `;

  const grid = document.getElementById("full-library-grid");
  SCRIPTURE_DB.scriptures.forEach(scrip => {
    grid.appendChild(createScriptureCard(scrip));
  });
}

// --- SCRIPTURE DETAILS VIEW ---
function renderScriptureDetailView(container, scriptureId) {
  const scripture = SCRIPTURE_DB.scriptures.find(s => s.id === scriptureId);
  if (!scripture) {
    container.innerHTML = `<div class="container view-section"><p>Scripture not found.</p></div>`;
    return;
  }

  container.innerHTML = `
    <section class="view-section container">
      <div class="scripture-header">
        <h2 class="scripture-name">${scripture.name}</h2>
        <div class="deco-divider">
          <div class="divider-line"></div>
          <div class="divider-symbol"><i class="fa-solid fa-scroll"></i></div>
          <div class="divider-line"></div>
        </div>
        <p class="scripture-desc">${scripture.description}</p>
      </div>

      <h3 class="section-headline" style="margin-bottom: 2rem;">Chapters (Adhyāyas)</h3>
      
      <div class="chapter-grid">
        ${scripture.adhyayas.map(adh => `
          <div class="chapter-card">
            <div class="chapter-number">Adhyāya ${adh.number}</div>
            <h4 class="chapter-name">${adh.name}</h4>
            <p class="chapter-desc">${adh.description}</p>
            <a href="#adhyaya/${scripture.id}/${adh.number}" class="chapter-action-btn">
              Begin Study <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

// --- ADHYAYA / READER VIEW ---
function renderAdhyayaView(container, scriptureId, adhyayaNum) {
  const scripture = SCRIPTURE_DB.scriptures.find(s => s.id === scriptureId);
  if (!scripture) {
    container.innerHTML = `<div class="container view-section"><p>Scripture not found.</p></div>`;
    return;
  }
  
  const adhyaya = scripture.adhyayas.find(a => a.number === adhyayaNum);
  if (!adhyaya) {
    container.innerHTML = `<div class="container view-section"><p>Adhyaya not found.</p></div>`;
    return;
  }

  // Save to recently viewed
  saveRecentStudy(scripture, adhyaya);

  container.innerHTML = `
    <section class="view-section container">
      <div class="scripture-header" style="margin-bottom: 2rem;">
        <span class="chapter-number">${scripture.name}</span>
        <h2 class="scripture-name" style="font-size: 2.5rem;">Adhyāya ${adhyaya.number}: ${adhyaya.name}</h2>
        <div class="deco-divider">
          <div class="divider-line"></div>
          <div class="divider-symbol"><i class="fa-solid fa-bookmark"></i></div>
          <div class="divider-line"></div>
        </div>
        <p class="scripture-desc">${adhyaya.description}</p>
      </div>

      <div class="reader-container">
        <!-- Sidebar Navigation -->
        <aside class="reader-sidebar">
          <h4 class="sidebar-title">Verses (Shlokas)</h4>
          <ul class="sidebar-nav-list">
            ${adhyaya.shlokas.map(s => `
              <li class="sidebar-nav-item" id="side-link-shloka-${s.number}">
                <a href="#shloka-card-${s.number}" onclick="scrollToShloka(event, ${s.number})">
                  Shloka ${adhyaya.number}.${s.number}
                </a>
              </li>
            `).join("")}
          </ul>
        </aside>

        <!-- Shlokas Content Area -->
        <div class="shlokas-list">
          ${adhyaya.shlokas.map(s => createShlokaCardMarkup(scripture.id, adhyaya.number, s)).join("")}
        </div>
      </div>
    </section>
  `;
}

// --- AUDIO RECITAL CHAMBER VIEW ---
function renderAudioView(container) {
  // Collect all shlokas with audio capabilities
  const audioShlokas = [];
  SCRIPTURE_DB.scriptures.forEach(scrip => {
    scrip.adhyayas.forEach(adh => {
      adh.shlokas.forEach(shl => {
        audioShlokas.push({
          scriptureId: scrip.id,
          scriptureName: scrip.name,
          adhyayaNum: adh.number,
          adhyayaName: adh.name,
          shloka: shl
        });
      });
    });
  });

  container.innerHTML = `
    <section class="view-section container">
      <div class="scripture-header">
        <h2 class="scripture-name">Audio Chant Chamber</h2>
        <div class="deco-divider">
          <div class="divider-line"></div>
          <div class="divider-symbol"><i class="fa-solid fa-music"></i></div>
          <div class="divider-line"></div>
        </div>
        <p class="scripture-desc">Immerse yourself in oral tradition. Listen to beautiful simulated Vedic chanting recitations. For a meditative experience, turn on the "Temple Soundscape" background drone in the bottom right corner.</p>
      </div>

      <h3 class="section-headline">Available Audio Recitations</h3>
      <div class="shlokas-list" style="max-width: 800px; margin: 0 auto 4rem;">
        ${audioShlokas.map(item => `
          <div class="shloka-card">
            <span class="shloka-number-badge">${item.scriptureName} — Ch. ${item.adhyayaNum}, Shloka ${item.shloka.number}</span>
            <div class="shloka-sanskrit">
              <p class="sanskrit-text">${item.shloka.sanskrit.replace(/\n/g, '<br>')}</p>
            </div>
            <p class="shloka-translation" style="font-style: italic; text-align: center; color: var(--text-secondary);">
              "${item.shloka.translation}"
            </p>
            
            <div class="shloka-actions" style="margin-top: 1rem; border: none; padding-top: 0;">
              <!-- Play Audio Synthesizer -->
              <div class="shloka-audio-player">
                <button class="btn-play-shloka" onclick="playSynthesizedShloka(this, '${item.shloka.sanskrit.replace(/'/g, "\\'")}')">
                  <i class="fa-solid fa-play"></i>
                </button>
                <span class="audio-progress-bar">
                  <span class="audio-progress"></span>
                </span>
                <span style="font-size: 0.85rem; font-family: var(--font-heading); color: var(--accent-gold); font-weight: bold;">Chant Audio</span>
              </div>
              
              <div class="shloka-buttons">
                <button class="btn-action" onclick="toggleBookmark('${item.scriptureId}', ${item.adhyayaNum}, ${item.shloka.number}, this)" title="Bookmark Shloka">
                  <i class="fa-regular fa-bookmark"></i>
                </button>
                <button class="btn-action" onclick="shareShloka('${item.scriptureName}', ${item.adhyayaNum}, ${item.shloka.number}, '${item.shloka.translation.replace(/'/g, "\\'")}')" title="Share Shloka">
                  <i class="fa-solid fa-share-nodes"></i>
                </button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

// --- SEARCH ENGINE VIEW ---
function renderSearchView(container) {
  container.innerHTML = `
    <section class="view-section container">
      <div class="scripture-header">
        <h2 class="scripture-name">Scripture Search Chamber</h2>
        <div class="deco-divider">
          <div class="divider-line"></div>
          <div class="divider-symbol"><i class="fa-solid fa-magnifying-glass"></i></div>
          <div class="divider-line"></div>
        </div>
      </div>

      <div class="search-container">
        <div class="search-box">
          <input type="text" id="shloka-search-input" class="search-input" placeholder="Search by word, translation, verse number..." onkeyup="executeSearch()">
          <button class="btn-search" onclick="executeSearch()"><i class="fa-solid fa-magnifying-glass"></i></button>
        </div>
        <div class="search-filters">
          <span class="filter-badge active" onclick="setSearchFilter('all', this)">All scriptures</span>
          ${SCRIPTURE_DB.scriptures.map(s => `
            <span class="filter-badge" onclick="setSearchFilter('${s.id}', this)">${s.name}</span>
          `).join("")}
        </div>
      </div>

      <p class="search-results-info" id="search-results-info">Enter terms above to search the sacred library.</p>
      
      <div class="search-results-grid" id="search-results-container">
        <!-- Search items match dynamically -->
      </div>
    </section>
  `;
}

let activeSearchFilter = "all";

window.setSearchFilter = function(filter, element) {
  activeSearchFilter = filter;
  const badges = document.querySelectorAll(".filter-badge");
  badges.forEach(b => b.classList.remove("active"));
  element.classList.add("active");
  executeSearch();
};

window.executeSearch = function() {
  const query = document.getElementById("shloka-search-input").value.toLowerCase().trim();
  const resultsContainer = document.getElementById("search-results-container");
  const infoText = document.getElementById("search-results-info");
  
  if (!query) {
    resultsContainer.innerHTML = "";
    infoText.innerText = "Enter terms above to search the sacred library.";
    return;
  }
  
  const results = [];
  
  SCRIPTURE_DB.scriptures.forEach(scrip => {
    // Apply filter
    if (activeSearchFilter !== "all" && activeSearchFilter !== scrip.id) return;
    
    scrip.adhyayas.forEach(adh => {
      adh.shlokas.forEach(shl => {
        const textToSearch = `${scrip.name} ${adh.name} ${shl.sanskrit} ${shl.transliteration} ${shl.translation} ${shl.number}`.toLowerCase();
        if (textToSearch.includes(query)) {
          results.push({
            scriptureId: scrip.id,
            scriptureName: scrip.name,
            adhyayaNum: adh.number,
            adhyayaName: adh.name,
            shloka: shl
          });
        }
      });
    });
  });

  if (results.length === 0) {
    resultsContainer.innerHTML = "";
    infoText.innerText = `No verses found matching "${query}".`;
  } else {
    infoText.innerText = `Found ${results.length} matching verse(s):`;
    resultsContainer.innerHTML = results.map(item => `
      <div class="shloka-card">
        <span class="shloka-number-badge">${item.scriptureName} — Ch. ${item.adhyayaNum}, Shloka ${item.shloka.number}</span>
        <div class="shloka-sanskrit">
          <p class="sanskrit-text">${item.shloka.sanskrit.replace(/\n/g, '<br>')}</p>
        </div>
        <p class="shloka-translit-label">Transliteration</p>
        <p class="shloka-transliteration">${item.shloka.transliteration.replace(/\n/g, '<br>')}</p>
        <p class="shloka-transl-label">English Translation</p>
        <p class="shloka-translation">${item.shloka.translation}</p>
        
        <div class="shloka-actions">
          <div class="shloka-audio-player">
            <button class="btn-play-shloka" onclick="playSynthesizedShloka(this, '${item.shloka.sanskrit.replace(/'/g, "\\'")}')">
              <i class="fa-solid fa-play"></i>
            </button>
            <span class="audio-progress-bar">
              <span class="audio-progress"></span>
            </span>
          </div>
          <div class="shloka-buttons">
            <a href="#adhyaya/${item.scriptureId}/${item.adhyayaNum}" class="btn-action" title="Open Chapter Study">
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
            <button class="btn-action" onclick="toggleBookmark('${item.scriptureId}', ${item.adhyayaNum}, ${item.shloka.number}, this)" title="Bookmark Shloka">
              <i class="fa-regular fa-bookmark"></i>
            </button>
          </div>
        </div>
      </div>
    `).join("");
    // Synchronize bookmark icons on render
    syncBookmarkIcons();
  }
};

// --- BOOKMARKS VIEW ---
function renderBookmarksView(container) {
  const bookmarks = getBookmarks();
  
  container.innerHTML = `
    <section class="view-section container">
      <div class="scripture-header">
        <h2 class="scripture-name">Your Bookmarks</h2>
        <div class="deco-divider">
          <div class="divider-line"></div>
          <div class="divider-symbol"><i class="fa-solid fa-star"></i></div>
          <div class="divider-line"></div>
        </div>
        <p class="scripture-desc">Your personal study bookmarks. Review your saved Sanskrit shlokas and continue your spiritual contemplations.</p>
      </div>

      <div class="shlokas-list" id="bookmarks-full-list" style="max-width: 800px; margin: 0 auto 4rem;">
        <!-- Populated dynamically -->
      </div>
    </section>
  `;

  const bookmarksList = document.getElementById("bookmarks-full-list");

  if (bookmarks.length === 0) {
    bookmarksList.innerHTML = `
      <div class="shloka-card" style="text-align: center;">
        <i class="fa-regular fa-bookmark" style="font-size: 3rem; color: var(--accent-gold); margin-bottom: 1rem;"></i>
        <h4 class="chapter-name">No Bookmarks Saved Yet</h4>
        <p class="chapter-desc">Browse scriptures and tap the bookmark icon on any verse to save it to your library.</p>
        <button class="btn-primary" onclick="window.location.hash='#scriptures'" style="margin-top: 1rem;">Browse Scriptures</button>
      </div>
    `;
    return;
  }

  bookmarks.forEach(bm => {
    const scripture = SCRIPTURE_DB.scriptures.find(s => s.id === bm.scriptureId);
    if (!scripture) return;
    const adhyaya = scripture.adhyayas.find(a => a.number === bm.adhyayaNum);
    if (!adhyaya) return;
    const shloka = adhyaya.shlokas.find(s => s.number === bm.shlokaNum);
    if (!shloka) return;

    const div = document.createElement("div");
    div.className = "shloka-card";
    div.innerHTML = `
      <span class="shloka-number-badge">${scripture.name} — Ch. ${adhyaya.number}, Shloka ${shloka.number}</span>
      <div class="shloka-sanskrit">
        <p class="sanskrit-text">${shloka.sanskrit.replace(/\n/g, '<br>')}</p>
      </div>
      <p class="shloka-translit-label">Transliteration</p>
      <p class="shloka-transliteration">${shloka.transliteration.replace(/\n/g, '<br>')}</p>
      <p class="shloka-transl-label">Translation</p>
      <p class="shloka-translation">${shloka.translation}</p>
      
      <div class="shloka-actions">
        <div class="shloka-audio-player">
          <button class="btn-play-shloka" onclick="playSynthesizedShloka(this, '${shloka.sanskrit.replace(/'/g, "\\'")}')">
            <i class="fa-solid fa-play"></i>
          </button>
          <span class="audio-progress-bar">
            <span class="audio-progress"></span>
          </span>
        </div>
        <div class="shloka-buttons">
          <a href="#adhyaya/${scripture.id}/${adhyaya.number}" class="btn-action" title="Open Chapter Study">
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
          <button class="btn-action bookmarked" onclick="toggleBookmark('${scripture.id}', ${adhyaya.number}, ${shloka.number}, this); renderBookmarksView(document.getElementById('app-viewport'));" title="Remove Bookmark">
            <i class="fa-solid fa-bookmark"></i>
          </button>
        </div>
      </div>
    `;
    bookmarksList.appendChild(div);
  });
}

// --- ABOUT VIEW ---
function renderAboutView(container) {
  container.innerHTML = `
    <section class="view-section container">
      <div class="scripture-header">
        <h2 class="scripture-name">About the Digital Library</h2>
        <div class="deco-divider">
          <div class="divider-line"></div>
          <div class="divider-symbol"><i class="fa-solid fa-circle-info"></i></div>
          <div class="divider-line"></div>
        </div>
      </div>

      <div class="about-box">
        <h3 class="about-title">Preserving Ancient Wisdom</h3>
        <div class="about-content">
          <p>The Digital Sanskrit Scripture Library is a sacred digital archive designed to honor, protect, and explore India's spiritual and intellectual heritage. Serving as a temple of literature, it bridges the gap between historical palm leaf manuscripts and modern technology.</p>
          
          <p>Each verse in our library is presented with original Devanagari script, detailed sandhi splitting rules (which explain how conjoined words dissolve syntactically), standard English transliterated text, and reliable translations.</p>
          
          <p>We invite you to toggle the <strong>Temple Soundscape</strong> background audio (located in the bottom-right corner) to enjoy a meditative tanpura drone, helping to quiet the mind during scripture reading.</p>
        </div>

        <div class="deco-divider" style="margin: 2rem 0;">
          <div class="divider-line"></div>
          <div class="divider-symbol"><i class="fa-solid fa-om"></i></div>
          <div class="divider-line"></div>
        </div>

        <h4 style="text-align: center; font-size: 1.5rem; margin-bottom: 1.5rem; font-family: var(--font-heading); color: var(--accent-saffron);">Vedic Pantheon of Learning</h4>
        
        <div class="deity-artwork-gallery">
          <div class="deity-card">
            <i class="fa-solid fa-leaf deity-icon"></i>
            <h5 class="deity-name">Saraswatī</h5>
            <p class="deity-role">Goddess of Learning, Speech, and Arts</p>
          </div>
          <div class="deity-card">
            <i class="fa-solid fa-dharmachakra deity-icon"></i>
            <h5 class="deity-name">Kṛṣṇa</h5>
            <p class="deity-role">Supreme Lord of Action and Gita Discourse</p>
          </div>
          <div class="deity-card">
            <i class="fa-solid fa-circle deity-icon" style="color: var(--accent-gold);"></i>
            <h5 class="deity-name">Ganesha</h5>
            <p class="deity-role">Remover of Obstacles, Patron of Letters</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ==========================================================================
   3. COMPONENTS & UTILITIES
   ========================================================================== */

function createScriptureCard(scripture) {
  const card = document.createElement("div");
  card.className = "scripture-card";
  
  card.innerHTML = `
    <div class="card-image-wrapper">
      <img src="${scripture.coverImage}" alt="${scripture.name}" class="card-image" onerror="this.src='https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&q=80'">
      <span class="card-category-badge">${scripture.category}</span>
    </div>
    <div class="card-content">
      <h4 class="card-title">${scripture.name}</h4>
      <p class="card-description">${scripture.description}</p>
      <div class="card-meta">
        <span class="meta-chapters">${scripture.totalAdhyayas} Adhyāyas</span>
        <a href="#scripture/${scripture.id}" class="card-btn">
          Explore <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </div>
  `;
  return card;
}

function createShlokaCardMarkup(scriptureId, adhyayaNum, shloka) {
  const isBookmarked = hasBookmark(scriptureId, adhyayaNum, shloka.number);
  const bookmarkClass = isBookmarked ? "bookmarked" : "";
  const bookmarkIcon = isBookmarked ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark";

  return `
    <div class="shloka-card" id="shloka-card-${shloka.number}">
      <span class="shloka-number-badge">Verse ${shloka.number}</span>
      
      <!-- Sanskrit Devanagari -->
      <div class="shloka-sanskrit">
        <p class="sanskrit-text">${shloka.sanskrit.replace(/\n/g, '<br>')}</p>
      </div>

      <!-- Transliteration -->
      <p class="shloka-translit-label">Transliteration</p>
      <p class="shloka-transliteration">${shloka.transliteration.replace(/\n/g, '<br>')}</p>

      <!-- Translation -->
      <p class="shloka-transl-label">English Translation</p>
      <p class="shloka-translation">${shloka.translation}</p>

      <!-- Sandhi Breakdown Collapse -->
      ${shloka.sandhi && shloka.sandhi.length > 0 ? `
        <div class="sandhi-container">
          <div class="sandhi-header" onclick="toggleSandhi(${shloka.number})">
            <span class="sandhi-title"><i class="fa-solid fa-gears"></i> Sandhi Analysis</span>
            <i class="fa-solid fa-chevron-down" id="sandhi-chevron-${shloka.number}"></i>
          </div>
          <div class="sandhi-body" id="sandhi-body-${shloka.number}">
            ${shloka.sandhi.map(item => `
              <div class="sandhi-item">
                <span class="sandhi-term">${item.term}</span>
                <span class="sandhi-breakdown">(${item.breakdown})</span>
                <p class="sandhi-meaning">${item.meaning}</p>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      <!-- Action Panel & Audio Control -->
      <div class="shloka-actions">
        <!-- Chanting audio synthethizer player -->
        <div class="shloka-audio-player">
          <button class="btn-play-shloka" onclick="playSynthesizedShloka(this, '${shloka.sanskrit.replace(/'/g, "\\'")}')" title="Listen to Vedic Chanting">
            <i class="fa-solid fa-play"></i>
          </button>
          <span class="audio-progress-bar">
            <span class="audio-progress"></span>
          </span>
          <span style="font-size: 0.85rem; font-family: var(--font-heading); color: var(--accent-gold); font-weight: bold;">Listen recitation</span>
        </div>

        <div class="shloka-buttons">
          <button class="btn-action ${bookmarkClass}" onclick="toggleBookmark('${scriptureId}', ${adhyayaNum}, ${shloka.number}, this)" title="Bookmark Shloka">
            <i class="${bookmarkIcon}"></i>
          </button>
          <button class="btn-action" onclick="shareShloka('${scriptureId}', ${adhyayaNum}, ${shloka.number}, '${shloka.translation.replace(/'/g, "\\'")}')" title="Share Shloka">
            <i class="fa-solid fa-share-nodes"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

window.toggleSandhi = function(shlokaNum) {
  const body = document.getElementById(`sandhi-body-${shlokaNum}`);
  const chevron = document.getElementById(`sandhi-chevron-${shlokaNum}`);
  if (body.classList.contains("open")) {
    body.classList.remove("open");
    chevron.classList.replace("fa-chevron-up", "fa-chevron-down");
  } else {
    body.classList.add("open");
    chevron.classList.replace("fa-chevron-down", "fa-chevron-up");
  }
};

window.scrollToShloka = function(event, shlokaNum) {
  event.preventDefault();
  const target = document.getElementById(`shloka-card-${shlokaNum}`);
  if (target) {
    const offset = 120; // accounting for sticky header
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
    
    // Highlight sidebar active state
    document.querySelectorAll(".sidebar-nav-item").forEach(item => item.classList.remove("active"));
    document.getElementById(`side-link-shloka-${shlokaNum}`).classList.add("active");
  }
};

/* ==========================================================================
   4. INTERACTIVE EFFECT: GOLDEN PARTICLES CANVAS
   ========================================================================== */

function initGoldenParticles() {
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");
  
  let particles = [];
  const particleCount = 45;
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  
  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height; // distribution across height on init
    }
    
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 10;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedY = -(Math.random() * 0.6 + 0.2);
      this.speedX = Math.random() * 0.4 - 0.2;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.maxLife = Math.random() * 300 + 200;
      this.life = 0;
    }
    
    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      this.life++;
      
      if (this.y < -10 || this.life > this.maxLife) {
        this.reset();
      }
    }
    
    draw() {
      ctx.beginPath();
      // Antique gold lighting color
      const isDarkMode = document.documentElement.classList.contains("dark-mode");
      const r = isDarkMode ? 229 : 207;
      const g = isDarkMode ? 189 : 168;
      const b = isDarkMode ? 84  : 60;
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;
      ctx.shadowBlur = isDarkMode ? 4 : 0;
      ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.5)`;
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  
  animate();
}

/* ==========================================================================
   5. MEDITATIVE SOUNDENGINE & AUDIO RECITER (Web Audio API)
   ========================================================================== */

let audioCtx = null;
let droneNode = null;
let currentShlokaSynth = null;
let ambientPlaying = false;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function initAmbientSynthesizer() {
  const toggleBtn = document.getElementById("toggle-ambient");
  
  toggleBtn.addEventListener("click", () => {
    const ctx = getAudioContext();
    
    if (ambientPlaying) {
      // Stop the ambient music
      if (droneNode) {
        droneNode.stop();
        droneNode = null;
      }
      ambientPlaying = false;
      toggleBtn.classList.remove("playing");
      toggleBtn.querySelector("i").className = "fa-solid fa-volume-xmark";
      showToast("Temple soundscape paused.");
    } else {
      // Start ambient tanpura/sitar humming
      startTempleAmbient(ctx);
      ambientPlaying = true;
      toggleBtn.classList.add("playing");
      toggleBtn.querySelector("i").className = "fa-solid fa-volume-high";
      showToast("Temple soundscape playing. Enjoy the study environment.");
    }
  });
}

function startTempleAmbient(ctx) {
  // Create Synthesized Drone (Tanpura sound simulation using multi-oscillator additive nodes)
  const masterVolume = ctx.createGain();
  masterVolume.gain.setValueAtTime(0.08, ctx.currentTime); // keep it low and atmospheric
  masterVolume.connect(ctx.destination);

  const baseFreq = 110; // A2 note
  const harmonics = [1, 1.5, 2, 2.5, 3]; // 5ths and octaves for a tanpura hum
  const oscillators = [];

  harmonics.forEach((harmonic, idx) => {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    
    // Choose wave types for rich string-like harmonics
    osc.type = idx % 2 === 0 ? "sawtooth" : "triangle";
    osc.frequency.setValueAtTime(baseFreq * harmonic, ctx.currentTime);
    
    // Low pass filter to warm up the sound
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(idx === 0 ? 400 : 700, ctx.currentTime);
    
    // Slow volume fluctuation (beating effect)
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.1 + (idx * 0.05), ctx.currentTime); // slow beating
    lfoGain.gain.setValueAtTime(0.2, ctx.currentTime);
    
    // Hook LFO to oscillator volume
    lfo.connect(lfoGain);
    lfoGain.connect(oscGain.gain);
    
    // Add dynamic gain envelope
    const baseVolume = 0.2 / harmonics.length;
    oscGain.gain.setValueAtTime(baseVolume, ctx.currentTime);
    
    osc.connect(filter);
    filter.connect(oscGain);
    oscGain.connect(masterVolume);
    
    osc.start();
    lfo.start();
    
    oscillators.push({ osc, lfo });
  });

  droneNode = {
    stop: () => {
      oscillators.forEach(o => {
        o.osc.stop();
        o.lfo.stop();
      });
    }
  };
}

// Synthesize a beautiful Tibetan singing-bowl bell ring
function playSingingBell(ctx, masterVol) {
  const osc = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  osc.type = "sine";
  osc.frequency.setValueAtTime(440, ctx.currentTime); // Principal ring
  
  osc2.type = "triangle";
  osc2.frequency.setValueAtTime(442, ctx.currentTime); // Modulator ring creating beats

  gainNode.gain.setValueAtTime(0.4, ctx.currentTime);
  // exponential decay for natural ring
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 4.0);
  
  osc.connect(gainNode);
  osc2.connect(gainNode);
  gainNode.connect(masterVol);
  
  osc.start();
  osc2.start();
  
  osc.stop(ctx.currentTime + 4.5);
  osc2.stop(ctx.currentTime + 4.5);
}

// Synthesized Shloka Audio Reciter
window.playSynthesizedShloka = function(button, sanskritText) {
  const ctx = getAudioContext();
  const progressBar = button.nextElementSibling.querySelector(".audio-progress");
  
  if (currentShlokaSynth && currentShlokaSynth.playing) {
    // If playing, stop it
    currentShlokaSynth.stop();
    if (currentShlokaSynth.btn === button) {
      // Just stopped ourselves
      return;
    }
  }

  button.classList.add("playing");
  button.innerHTML = '<i class="fa-solid fa-stop"></i>';
  progressBar.style.width = "0%";

  // Trigger bell chime
  const masterVol = ctx.createGain();
  masterVol.gain.setValueAtTime(0.12, ctx.currentTime);
  masterVol.connect(ctx.destination);
  playSingingBell(ctx, masterVol);

  // Synthesize soft chanting backdrop
  const chantDrone = ctx.createOscillator();
  const chantDroneVol = ctx.createGain();
  chantDrone.type = "sawtooth";
  chantDrone.frequency.setValueAtTime(110, ctx.currentTime); // Low baritone root chant
  
  const chantFilter = ctx.createBiquadFilter();
  chantFilter.type = "lowpass";
  chantFilter.frequency.setValueAtTime(150, ctx.currentTime); // Warm filter to make it sound vocal
  
  chantDroneVol.gain.setValueAtTime(0, ctx.currentTime);
  chantDroneVol.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.5);
  
  chantDrone.connect(chantFilter);
  chantFilter.connect(chantDroneVol);
  chantDroneVol.connect(masterVol);
  chantDrone.start();

  // Speech Synthesizer Voice Reading
  const cleanedText = sanskritText.replace(/\|/g, "").replace(/\n/g, " ");
  const utterance = new SpeechSynthesisUtterance(cleanedText);
  
  // Try to find a Sanskrit / Hindi / Indian voice
  const voices = window.speechSynthesis.getVoices();
  const indianVoice = voices.find(v => v.lang.includes("hi-IN") || v.lang.includes("sa-IN") || v.name.includes("India") || v.name.includes("Google हिन्दी"));
  if (indianVoice) {
    utterance.voice = indianVoice;
  }
  
  utterance.rate = 0.65; // slow, reverent reading
  utterance.pitch = 0.8; // deep, chanting tone

  let progressInterval = null;
  const durationEstimate = cleanedText.length * 90; // estimate time based on char length (90ms/char)
  let elapsed = 0;
  
  progressInterval = setInterval(() => {
    elapsed += 100;
    const progress = Math.min((elapsed / durationEstimate) * 100, 95);
    progressBar.style.width = `${progress}%`;
  }, 100);

  utterance.onend = () => {
    stopChant();
  };

  utterance.onerror = () => {
    stopChant();
  };

  window.speechSynthesis.speak(utterance);

  function stopChant() {
    window.speechSynthesis.cancel();
    clearInterval(progressInterval);
    button.classList.remove("playing");
    button.innerHTML = '<i class="fa-solid fa-play"></i>';
    progressBar.style.width = "0%";
    
    // fade out oscillators
    chantDroneVol.gain.setValueAtTime(chantDroneVol.gain.value, ctx.currentTime);
    chantDroneVol.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    setTimeout(() => {
      try { chantDrone.stop(); } catch(e) {}
    }, 600);
    
    currentShlokaSynth = null;
  }

  currentShlokaSynth = {
    playing: true,
    btn: button,
    stop: stopChant
  };
};

/* ==========================================================================
   6. BOOKMARK SYSTEM & RECENT VIEWS STORAGE
   ========================================================================== */

function getBookmarks() {
  return JSON.parse(localStorage.getItem("sanskrit_library_bookmarks") || "[]");
}

function saveBookmarks(bookmarks) {
  localStorage.setItem("sanskrit_library_bookmarks", JSON.stringify(bookmarks));
}

function hasBookmark(scriptureId, adhyayaNum, shlokaNum) {
  const bookmarks = getBookmarks();
  return bookmarks.some(b => b.scriptureId === scriptureId && b.adhyayaNum === adhyayaNum && b.shlokaNum === shlokaNum);
}

window.toggleBookmark = function(scriptureId, adhyayaNum, shlokaNum, btn) {
  let bookmarks = getBookmarks();
  const index = bookmarks.findIndex(b => b.scriptureId === scriptureId && b.adhyayaNum === adhyayaNum && b.shlokaNum === shlokaNum);
  
  const icon = btn.querySelector("i");
  
  if (index > -1) {
    // Remove
    bookmarks.splice(index, 1);
    btn.classList.remove("bookmarked");
    if (icon) icon.className = "fa-regular fa-bookmark";
    showToast("Bookmark removed.");
  } else {
    // Add
    bookmarks.push({ scriptureId, adhyayaNum, shlokaNum });
    btn.classList.add("bookmarked");
    if (icon) icon.className = "fa-solid fa-bookmark";
    showToast("Shloka bookmarked successfully.");
  }
  
  saveBookmarks(bookmarks);
  
  // Re-render dashboard components if we're on the home screen
  if (window.location.hash === "#home" || !window.location.hash) {
    renderBookmarkedVersesPanel();
  }
};

function syncBookmarkIcons() {
  // Syncs page elements with storage status on viewport loads
  const actionButtons = document.querySelectorAll(".btn-action[onclick^='toggleBookmark']");
  actionButtons.forEach(btn => {
    const match = btn.getAttribute("onclick").match(/'([^']+)',\s*(\d+),\s*(\d+)/);
    if (match) {
      const isBookmarked = hasBookmark(match[1], parseInt(match[2]), parseInt(match[3]));
      const icon = btn.querySelector("i");
      if (isBookmarked) {
        btn.classList.add("bookmarked");
        if (icon) icon.className = "fa-solid fa-bookmark";
      } else {
        btn.classList.remove("bookmarked");
        if (icon) icon.className = "fa-regular fa-bookmark";
      }
    }
  });
}

function getRecentStudies() {
  return JSON.parse(localStorage.getItem("sanskrit_library_recents") || "[]");
}

function saveRecentStudy(scripture, adhyaya) {
  let recents = getRecentStudies();
  
  // Remove duplicates
  recents = recents.filter(r => !(r.scriptureId === scripture.id && r.chapterNum === adhyaya.number));
  
  // Add to front
  recents.unshift({
    scriptureId: scripture.id,
    scriptureName: scripture.name,
    chapterNum: adhyaya.number,
    chapterName: adhyaya.name,
    timestamp: Date.now()
  });
  
  // Cap at 5
  if (recents.length > 5) recents.pop();
  
  localStorage.setItem("sanskrit_library_recents", JSON.stringify(recents));
}

function renderRecentStudies() {
  const container = document.getElementById("recent-studies-list");
  if (!container) return;
  
  const recents = getRecentStudies();
  if (recents.length === 0) {
    container.innerHTML = `<p class="loader-text" style="font-size: 1rem; margin-top: 0;">No recently read chapters.</p>`;
    return;
  }
  
  container.innerHTML = recents.map(r => `
    <div class="panel-item">
      <div class="panel-item-left">
        <a href="#adhyaya/${r.scriptureId}/${r.chapterNum}" class="panel-item-title">${r.scriptureName}</a>
        <span class="panel-item-sub">Adhyāya ${r.chapterNum}: ${r.chapterName}</span>
      </div>
      <a href="#adhyaya/${r.scriptureId}/${r.chapterNum}" class="btn-action" title="Open Chapter Study">
        <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    </div>
  `).join("");
}

function renderBookmarkedVersesPanel() {
  const container = document.getElementById("bookmarked-shlokas-list");
  if (!container) return;
  
  const bookmarks = getBookmarks();
  if (bookmarks.length === 0) {
    container.innerHTML = `<p class="loader-text" style="font-size: 1rem; margin-top: 0;">No bookmarked verses.</p>`;
    return;
  }
  
  container.innerHTML = bookmarks.slice(0, 4).map(b => {
    const scripture = SCRIPTURE_DB.scriptures.find(s => s.id === b.scriptureId);
    if (!scripture) return "";
    return `
      <div class="panel-item">
        <div class="panel-item-left">
          <a href="#adhyaya/${b.scriptureId}/${b.adhyayaNum}" class="panel-item-title">${scripture.name}</a>
          <span class="panel-item-sub">Ch. ${b.adhyayaNum}, Shloka ${b.shlokaNum}</span>
        </div>
        <a href="#adhyaya/${b.scriptureId}/${b.adhyayaNum}" class="btn-action" title="Go to verse context">
          <i class="fa-solid fa-arrow-right-to-bracket"></i>
        </a>
      </div>
    `;
  }).join("");
}

/* ==========================================================================
   7. THEME MANAGER & MOBILE MENUS
   ========================================================================== */

function initTheme() {
  const themeToggleBtn = document.getElementById("theme-toggle");
  
  // Set default theme or load previous setting
  const savedTheme = localStorage.getItem("sanskrit_library_theme") || "light";
  if (savedTheme === "dark") {
    document.documentElement.className = "dark-mode";
    themeToggleBtn.querySelector("i").className = "fa-solid fa-sun";
    themeToggleBtn.querySelector("span").innerText = "Temple Light";
  } else {
    document.documentElement.className = "light-mode";
    themeToggleBtn.querySelector("i").className = "fa-solid fa-moon";
    themeToggleBtn.querySelector("span").innerText = "Sacred Night";
  }
  
  themeToggleBtn.addEventListener("click", () => {
    if (document.documentElement.classList.contains("dark-mode")) {
      document.documentElement.className = "light-mode";
      localStorage.setItem("sanskrit_library_theme", "light");
      themeToggleBtn.querySelector("i").className = "fa-solid fa-moon";
      themeToggleBtn.querySelector("span").innerText = "Sacred Night";
      showToast("Daylight parchment style restored.");
    } else {
      document.documentElement.className = "dark-mode";
      localStorage.setItem("sanskrit_library_theme", "dark");
      themeToggleBtn.querySelector("i").className = "fa-solid fa-sun";
      themeToggleBtn.querySelector("span").innerText = "Temple Light";
      showToast("Temple lighting activated.");
    }
  });
}

function initMobileMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const mainNav = document.getElementById("main-navigation");
  
  menuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("open");
    const isOpen = mainNav.classList.contains("open");
    menuBtn.querySelector("i").className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  });
}

/* ==========================================================================
   8. NOTIFICATION SYSTEM & SHARING
   ========================================================================== */

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;
  
  container.appendChild(toast);
  
  // Auto remove after 3s
  setTimeout(() => {
    toast.style.animation = "slide-toast 0.3s reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2700);
}

window.shareShloka = function(scriptureName, adhyayaNum, shlokaNum, translation) {
  const textToShare = `"${translation}" \n— ${scriptureName}, Chapter ${adhyayaNum}, Shloka ${shlokaNum}. Read & listen on Digital Sanskrit Scripture Library!`;
  
  if (navigator.clipboard) {
    navigator.clipboard.writeText(textToShare)
      .then(() => showToast("Verse copied to clipboard. Share the wisdom!"))
      .catch(() => showToast("Sharing failed. Please copy manually."));
  } else {
    showToast("Sharing is not supported on this browser.");
  }
};
