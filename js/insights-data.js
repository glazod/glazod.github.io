---
---
// Generated at build time from the _insights collection.
// To add an insight: drop a new file into _insights/ with the same
// front matter fields (title, description, pillar, tags, date,
// word_count) — this file and every listing page update automatically.
const insights = [
{% for insight in site.insights %}
  {
    title: {{ insight.title | jsonify }},
    file: {{ insight.url | jsonify }},
    description: {{ insight.description | jsonify }},
    pillar: {{ insight.pillar | jsonify }},
    tags: {{ insight.tags | jsonify }},
    date: {{ insight.date | date: "%Y-%m-%d" | jsonify }},
    wordCount: {{ insight.word_count | jsonify }}
  }{% unless forloop.last %},{% endunless %}
{% endfor %}
];
