function viewMovie(id) {
    window.location.href = `movie.html?id=${id}`;
}

async function fetchMovies(url) {
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

function displayMovies(data) {
  let div = document.querySelector(".movie-grid");
  let all = "";

  div.innerHTML = " ";
  // console.log(data);

  data.forEach((movie) => {

    const genres = movie.genres
      ? movie.genres.map(g => `<small>${g}</small>`).join(" ")
      : "";

    let html = `
        <div class="movie-card">
            <img src="${movie.large_cover_image}" alt="${movie.title_english}">
            <p style="font-size: 16px;">
                <span style="color: rgb(158, 211, 255); font-size: 14px;">
                ${movie.language === "en" ? "" : "[" + movie.language.toUpperCase() + "]"}
                </span>
                ${movie.title_english}
            </p>

            <p style="font-size: 14px; color: gray;">
                ${movie.year}
            </p>

        <div class="rating">
          ⭐ <br />
          ${movie.rating}/10
          <br /><br />
          ${genres}
          <br />
          <a href="movie.html?id=${movie.id}">
            <span id="${movie.id}">Download</span>
          </a>
        </div>
      </div>
    `;
    all += html;
  });

  div.innerHTML = all;
}

// <!-- PAGINATION Start-->

function getStartPage() {
  let start = currentPage - Math.floor(visiblePages / 2);
  if (start < 1) start = 1;

  let end = start + visiblePages - 1;
  if (end > totalPages) {
    end = totalPages;
    start = end - visiblePages + 1;
    if (start < 1) start = 1;
  }

  return { start, end };
}

function renderPages() {
  pagesContainer.innerHTML = "";

  const { start, end } = getStartPage();

  for (let i = start; i <= end; i++) {
    const span = document.createElement("span");
    span.innerText = i;
    span.classList.add("page");

    if (i === currentPage) {
      span.classList.add("active");
    }

    span.addEventListener("click", async () => {
      currentPage = i;
      await loadPage(currentPage);
      renderPages();
    });

    pagesContainer.appendChild(span);
  }
}

async function loadPage(page) {
  const url =
    page === 1
      ? "https://movies-api.accel.li/api/v2/list_movies.json"
      : `https://movies-api.accel.li/api/v2/list_movies.json?page=${page}`;

  const data = await fetchMovies(url);
  displayMovies(data.data.movies);
}

async function load4KPage(page) {
  const url =
    page === 1
      ? "https://movies-api.accel.li/api/v2/list_movies.json?quality=2160p"
      : `https://movies-api.accel.li/api/v2/list_movies.json?quality=2160p&page=${page}`;

  const data = await fetchMovies(url);
  displayMovies(data.data.movies);
}

// <!-- PAGINATION End-->