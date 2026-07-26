---
---
// Generated at build time from the _projects collection.
// To add a project: drop a new file into _projects/ with the same
// front matter fields (title, description, image, category, tags,
// tools, date) — this file and every listing page update automatically.
const projects = [
{% for project in site.projects %}
  {
    title: {{ project.title | jsonify }},
    file: {{ project.url | jsonify }},
    description: {{ project.description | jsonify }},
    image: {{ project.image | jsonify }},
    category: {{ project.category | jsonify }},
    tags: {{ project.tags | jsonify }},
    tools: {{ project.tools | jsonify }},
    date: {{ project.date | date: "%Y-%m-%d" | jsonify }}
  }{% unless forloop.last %},{% endunless %}
{% endfor %}
];
