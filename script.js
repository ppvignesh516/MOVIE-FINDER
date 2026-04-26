const API_KEY = "f27d5556";

async function searchMovie() {
  const movie = document.getElementById("movieInput").value;

  if (!movie) {
    alert("Enter movie name");
    return;
  }

  const url = `https://www.omdbapi.com/?apikey=${API_KEY}&t=${movie}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.Response === "False") {
      document.getElementById("result").innerHTML =
        `<p class="error">Movie not found 😢</p>`;
      return;
    }

    // YouTube trailer search link
    const trailerLink = `https://www.youtube.com/results?search_query=${data.Title}+trailer`;

    document.getElementById("result").innerHTML = `
      <div class="movie-card">
        <img src="${data.Poster}" alt="Poster">
        <h2>${data.Title}</h2>

        <p><b>Year:</b> ${data.Year}</p>
        <p><b>Genre:</b> ${data.Genre}</p>

        <p><b>🎭 Actors:</b> ${data.Actors}</p>

        <p><b>🎬 Director:</b> ${data.Director}</p>

        <p><b>📝 Plot:</b> ${data.Plot}</p>

        <p>⭐ <b>IMDB Rating:</b> ${data.imdbRating}</p>

        <br>

        <a href="${trailerLink}" target="_blank">
          <button>▶ Watch Trailer</button>
        </a>
      </div>
    `;
  } catch (error) {
    document.getElementById("result").innerHTML =
      `<p class="error">Error loading data 😓</p>`;
  }
}