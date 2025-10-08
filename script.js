function toggleTopics(id) {
  const topics = document.getElementById(id);
  const allTopics = document.querySelectorAll(".topics");

  allTopics.forEach(t => {
    if (t !== topics) t.classList.add("hidden");
  });

  topics.classList.toggle("hidden");
}
