// Frontend logic for the Random Joke Generator.
const setupEl = document.getElementById("setup");
const punchlineEl = document.getElementById("punchline");
const newJokeBtn = document.getElementById("newJokeBtn");
const randomTypeBtn = document.getElementById("randomTypeBtn");
const errorEl = document.getElementById("error");
let useServerProxy = true;

async function fetchJokeUsingProxy() {
  const res = await fetch("/api/joke");
  if (!res.ok) throw new Error(`Proxy error: ${res.status}`);
  return res.json();
}
async function fetchJokeDirectly() {
  const res = await fetch("https://official-joke-api.appspot.com/random_joke");
  if (!res.ok) throw new Error(`External API error: ${res.status}`);
  return res.json();
}
async function showJoke() {
  errorEl.hidden = true;
  setupEl.textContent = "Loading...";
  punchlineEl.textContent = "";
  try {
    const joke = await (useServerProxy ? fetchJokeUsingProxy() : fetchJokeDirectly());
    setupEl.textContent = joke.setup || "No setup";
    punchlineEl.textContent = joke.punchline || "";
  } catch (err) {
    if (useServerProxy) {
      try {
        const joke = await fetchJokeDirectly();
        setupEl.textContent = joke.setup || "No setup";
        punchlineEl.textContent = joke.punchline || "";
        return;
      } catch (err2) {
        setupEl.textContent = "Failed to load a joke";
        punchlineEl.textContent = "";
        errorEl.hidden = false;
        errorEl.textContent = `Error: ${err2.message}`;
      }
    } else {
      setupEl.textContent = "Failed to load a joke";
      punchlineEl.textContent = "";
      errorEl.hidden = false;
      errorEl.textContent = `Error: ${err.message}`;
    }
  }
}
newJokeBtn.addEventListener("click", showJoke);
randomTypeBtn.addEventListener("click", () => {
  useServerProxy = !useServerProxy;
  randomTypeBtn.textContent = useServerProxy ? "Try a different API" : "Use server proxy";
});
showJoke();
