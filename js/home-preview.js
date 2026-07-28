// Renders the "featured" project and article cards on the homepage.
// Both just take the first 6 entries from projects-data.js / articles-data.js
// in the order they're listed — reorder by moving entries in those files.

function calculateReadTime(words) {
  const wordsPerMinute = 200;
  return Math.ceil(words / wordsPerMinute);
}

const homeProjectsContainer = document.getElementById("projectsContainer");

if (homeProjectsContainer) {
  const featuredProjects = projects.slice(0, 6);

  featuredProjects.forEach(project => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.style.backgroundImage = `url(${project.image})`;
    card.style.backgroundSize = "cover";
    card.style.backgroundPosition = "center";

    card.innerHTML = `
      <a href="${project.file}" class="card-link"></a>
      <div class="project-info">
        <div class="project-bio">
          <h3>${project.title}</h3>
          <div class="tool-row">
            ${project.tools.map(tool =>
              `<span class="tool-badge">${tool}</span>`
            ).join("")}
          </div>
        </div>
      </div>
    `;

    homeProjectsContainer.appendChild(card);
  });
}

const featuredArticlesContainer = document.getElementById("featuredArticles");

if (featuredArticlesContainer) {
  const featuredArticles = articles.slice(0, 6);

  featuredArticles.forEach(article => {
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

    featuredArticlesContainer.appendChild(card);
  });
}
