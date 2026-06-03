const selects = document.querySelectorAll("select");
const text = document.querySelector("#search-text");
const searchBtn = document.querySelector(".search-btn");

const pagesContainer = document.getElementById("pages");
const prev = document.querySelector("#pr");
const next = document.querySelector("#ne");

let currentPage = 1;
let totalPages = 1;
const visiblePages = 7;

let searchQuery = "";

function buildQuery() {
  let query = `
    quality=${selects[0].value}
    &genre=${selects[1].value}
    &minimum_rating=${selects[2].value}
    `.replace(/\s+/g, "");

  let order = selects[3].value;

  if(order === "Latest"){
    query +=`&sort_by=date_added&order_by=desc`;
  } else if(order === "oldest"){
    query +=`&sort_by=date_added&order_by=asc`;
  } else {
    query += `&sort_by=${order}`;
  }

  // SEARCH TEXT
  if (text.value.trim() !== "") {
    query += `&query_term=${text.value.trim()}`;
  }

  // console.log(query);
  return query;
}

/* ---------------- LOAD PAGE ---------------- */

async function loadBPage(page = 1) {
  const url = `https://movies-api.accel.li/api/v2/list_movies.json?page=${page}&${searchQuery}`;

  const data = await fetchMovies(url);

  if (!data || !data.data || !data.data.movies) {
    document.querySelector(".movie-grid").innerHTML =
      "<h2>No Movies Found</h2>";
    return;
  }

  totalPages = Math.ceil(
    data.data.movie_count / data.data.limit
  );

  displayMovies(data.data.movies);

  renderPages();
}

/* ---------------- PAGINATION ---------------- */

function getStartEndPage() {
  let start = currentPage - Math.floor(visiblePages / 2);
  let end = currentPage + Math.floor(visiblePages / 2);

  if (start < 1) {
    start = 1;
    end = visiblePages;
  }

  if (end > totalPages) {
    end = totalPages;
    start = totalPages - visiblePages + 1;

    if (start < 1) start = 1;
  }

  return { start, end };
}

function renderPages() {
  pagesContainer.innerHTML = "";

  const { start, end } = getStartEndPage();

  // PREV
  if (currentPage === 1) {
    prev.classList.add("disabled");
  } else {
    prev.classList.remove("disabled");
  }

  // NEXT
  if (currentPage === totalPages) {
    next.classList.add("disabled");
  } else {
    next.classList.remove("disabled");
  }

  // FIRST PAGE
  if (start > 1) {
    createPageButton(1);

    if (start > 2) {
      const dots = document.createElement("span");
      dots.innerText = "...";
      dots.classList.add("dots");
      pagesContainer.appendChild(dots);
    }
  }

  // MIDDLE PAGES
  for (let i = start; i <= end; i++) {
    createPageButton(i);
  }

  // LAST PAGE
  if (end < totalPages) {
    if (end < totalPages - 1) {
      const dots = document.createElement("span");
      dots.innerText = "...";
      dots.classList.add("dots");
      pagesContainer.appendChild(dots);
    }

    createPageButton(totalPages);
  }
}

/* ---------------- CREATE BUTTON ---------------- */

function createPageButton(page) {
  const span = document.createElement("span");

  span.innerText = page;
  span.classList.add("page");

  if (page === currentPage) {
    span.classList.add("active");
  }

  span.addEventListener("click", async () => {
    currentPage = page;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    await loadBPage(currentPage);
  });

  pagesContainer.appendChild(span);
}

/* ---------------- NEXT ---------------- */

next.addEventListener("click", async () => {
  if (currentPage < totalPages) {
    currentPage++;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    await loadBPage(currentPage);
  }
});

/* ---------------- PREV ---------------- */

prev.addEventListener("click", async () => {
  if (currentPage > 1) {
    currentPage--;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    await loadBPage(currentPage);
  }
});

/* ---------------- SEARCH ---------------- */

searchBtn.addEventListener("click", async () => {
  currentPage = 1;

  searchQuery = buildQuery();

  await loadBPage(currentPage);
});

/* ---------------- ENTER SEARCH ---------------- */

text.addEventListener("keydown", async (e) => {
  if (e.key === "Enter") {
    currentPage = 1;

    searchQuery = buildQuery();

    await loadBPage(currentPage);
  }
});

/* ---------------- INITIAL LOAD ---------------- */

window.addEventListener("load", async () => {
  searchQuery = buildQuery();

  await loadBPage(currentPage);
});