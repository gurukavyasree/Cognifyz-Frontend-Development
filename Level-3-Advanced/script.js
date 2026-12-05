const loadButton = document.getElementById("loadPosts");
const postsArea = document.getElementById("posts");
loadButton.addEventListener("click", async () => {
  loadButton.disabled = true;
  loadButton.textContent = "Loading...";
  postsArea.textContent = "Fetching posts...";
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");
    if (!response.ok) throw new Error("API request failed");
    const posts = await response.json();
    postsArea.innerHTML = posts.map(post => `<article class="post"><small>POST #${post.id}</small><h3>${escapeHTML(post.title)}</h3><p>${escapeHTML(post.body)}</p></article>`).join("");
  } catch {
    postsArea.textContent = "Unable to load posts. Check your internet connection and try again.";
  } finally {
    loadButton.disabled = false;
    loadButton.textContent = "Load latest posts";
  }
});
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
}
const form = document.getElementById("contactForm");
form.addEventListener("submit", event => {
  event.preventDefault();
  const fields = [document.getElementById("name"), document.getElementById("email"), document.getElementById("message")];
  fields.forEach(field => field.classList.toggle("invalid", !field.checkValidity()));
  const feedback = document.getElementById("feedback");
  if (!form.checkValidity()) {
    feedback.style.color = "#c0395b";
    feedback.textContent = "Please correct the highlighted fields.";
    return;
  }
  feedback.style.color = "#27845c";
  feedback.textContent = `Thank you, ${fields[0].value.trim()}! Your form is valid.`;
  form.reset();
  fields.forEach(field => field.classList.remove("invalid"));
});
