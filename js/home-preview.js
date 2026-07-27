// Renders the "featured" project and insight cards on the homepage.
// Both just take the first 6 entries from projects-data.js / insights-data.js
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

const featuredInsightsContainer = document.getElementById("featuredInsights");

if (featuredInsightsContainer) {
  const featuredInsights = insights.slice(0, 6);

  featuredInsights.forEach(insight => {
    const card = document.createElement("div");
    card.classList.add("insight-card");

    card.innerHTML = `
      <a href="${insight.file}" class="insight-link"></a>
      <div class="insight-content">
        <h3>${insight.title}</h3>
        <span class="insight-tag">${insight.pillar}</span>
        <p>${insight.description}</p>
        <small>${calculateReadTime(insight.wordCount)} min read</small>
      </div>
    `;

    featuredInsightsContainer.appendChild(card);
  });
}
