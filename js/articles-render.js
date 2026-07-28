const container = document.getElementById("articlesContainer");
const sortSelect = document.getElementById("sortSelect");
const tagBar = document.getElementById("tagFilters");

let activeTag = "All";

// Extract unique tags
const allTags = [
    "All",
    ...new Set(articles.flatMap(article => article.tags))
  ];

  // Render tag buttons
  allTags.forEach(tag => {
    const btn = document.createElement("button");
    btn.textContent = tag;
    btn.classList.add("tag-btn");

    if (tag === "All") {
      btn.classList.add("active");
    }

    btn.addEventListener("click", () => {

      // Remove active class from all buttons
      document.querySelectorAll(".tag-btn").forEach(button =>
        button.classList.remove("active")
      );

      // Add active class to clicked one
      btn.classList.add("active");

      activeTag = tag;
      renderArticles();
    });

    tagBar.appendChild(btn);
  });

function calculateReadTime(words) {
  const wordsPerMinute = 200;
  return Math.ceil(words / wordsPerMinute);
}

function renderArticles() {

  let filtered = [...articles];

  if (activeTag !== "All") {
    filtered = filtered.filter(article =>
      article.tags.includes(activeTag)
    );
  }

  const sortCriteria = sortSelect.value;

  // "featured" = the order articles are listed in articles-data.js (no sort)
  if (sortCriteria === "newest") {
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  if (sortCriteria === "oldest") {
    filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  if (sortCriteria === "pillar") {
    filtered.sort((a, b) => a.pillar.localeCompare(b.pillar));
  }

  container.innerHTML = "";

  filtered.forEach(article => {
    const card = document.createElement("div");
    card.classList.add("article-card");

    card.innerHTML = `
      <a href="${article.file}" class="article-link"></a>
      <div class="article-content">
        <h3>${article.title}</h3>
        <span class="article-tag">${article.pillar}</span>
        <p>${article.description}</p>
        <small>${calculateReadTime(article.wordCount)} min read</small>
      </div>
    `;

    container.appendChild(card);
  });
}

renderArticles();

sortSelect.addEventListener("change", renderArticles);
