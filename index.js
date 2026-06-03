window.addEventListener("load", async () => {
  const data = await fetchMovies("https://movies-api.accel.li/api/v2/list_movies.json");
  displayMovies(data.data.movies);
});

// <!-- PAGINATION Start-->

const pagesContainer = document.getElementById("pages");
const prev = document.querySelector("#pr");
const next = document.querySelector("#ne");

let currentPage = 1;
const totalPages = 100;
const visiblePages = 7; // you can change to 7

next.addEventListener("click", async () => {
  if (currentPage < totalPages) {
    currentPage++;
    await loadPage(currentPage);
    renderPages();
  }
});

prev.addEventListener("click", async () => {
  if (currentPage > 1) {
    currentPage--;
    await loadPage(currentPage);
    renderPages();
  }
});

loadPage(1);
renderPages();

// <!-- PAGINATION End-->