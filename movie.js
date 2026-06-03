const params = new URLSearchParams(window.location.search);
const MOVIE_ID = params.get("id");
const API_BASE = "https://movies-api.accel.li/api/v2";
let torrents = [];

async function loadMovie() {
    const movieRes = await fetch(`${API_BASE}/movie_details.json?movie_id=${MOVIE_ID}&with_images=true&with_cast=true`);
    const movieData = await movieRes.json();
    const movie = movieData.data.movie;

console.log(movieData);

    document.querySelector(".hero-bg").style.backgroundImage = `url(${movie.background_image_original})`;
    document.getElementById("poster").src = movie.large_cover_image;
    document.getElementById("title").textContent = movie.title;
    document.getElementById("year").textContent = movie.year;
    document.getElementById("genreText").textContent = movie.genres.join(" / ");
    document.getElementById("likes").textContent = movie.like_count;
    document.getElementById("imdb").textContent = `${movie.rating}/10`;
    document.getElementById("description").textContent = movie.description_full;

    document.getElementById("btn").addEventListener("click", () => {
        window.open(`https://yifysubtitles.ch/movie-imdb/${movie.imdb_code}`, "_blank");
    });
    
    document.getElementById("btn1").addEventListener("click", () => {
        window.open(`${movie.url}`, "_blank");
    });
    
    renderGenres(movie.genres);
    renderQualities(movie.torrents);
    renderCast(movie.cast);
    renderDirector(movie.cast);
    torrents = movie.torrents;
    renderTorrentTabs();
    loadSuggestions(movie.id);
}

function renderGenres(genres){

    const container = document.getElementById("genres");
    container.innerHTML = genres.map(g => `<span>${g}</span>`).join("");
}

function renderQualities(torrents){
    document.getElementById("qualityList").innerHTML =
        torrents.map(t => `<div class="quality">${t.quality}.${t.type.toUpperCase()}</div>`).join("");
}

function renderCast(cast){

    document.getElementById("cast").innerHTML =
        cast.slice(0,6).map(person => `
            <div class="cast-member">
                <img src="${person.url_small_image}">
                <div>
                    <strong>${person.name}</strong>
                    <div>${person.character_name}</div>
                </div>
            </div>
        `).join("");
}

function renderDirector(cast){

    const director =
        cast.find(x => x.character_name === "Director");

    if(!director) return;

    document.getElementById("director").innerHTML =
        `
        <div class="cast-member">
            <img src="${director.url_small_image}">
            <div>${director.name}</div>
        </div>
        `;
}

function renderTorrentTabs(){

    const tabs =
        document.getElementById("torrentTabs");

    tabs.innerHTML =
        torrents.map((torrent,index)=>`
            <div class="tab ${index===0?'active':''}"
                onclick="showTorrent(${index},this)">
                ${torrent.quality}.${torrent.type.toUpperCase()}
            </div>
        `).join("");

    showTorrent(0);
}

function showTorrent(index,el){

    document.querySelectorAll(".tab")
        .forEach(tab=>tab.classList.remove("active"));

    if(el) el.classList.add("active");

    const t = torrents[index];

    document.getElementById("torrentInfo").innerHTML =
        `
        <div class="info-item">
            Size<br><br><strong>${t.size}</strong>
        </div>

        <div class="info-item">
            Seeds<br><br><strong>${t.seeds}</strong>
        </div>

        <div class="info-item">
            Peers<br><br><strong>${t.peers}</strong>
        </div>

        <div class="info-item">
            Uploaded<br><br><strong>${t.date_uploaded}</strong>
        </div>
        `;
}

async function loadSuggestions(movieId){

    const res = await fetch(
        `${API_BASE}/movie_suggestions.json?movie_id=${movieId}`
    );

    const data = await res.json();

    const movies = data.data.movies || [];

    document.getElementById("suggestions").innerHTML =
        movies.map(movie => `
            <a href="movie.html?id=${movie.id}">
                <img src="${movie.medium_cover_image}" alt="${movie.title}">
            </a>
        `).join("");
}

loadMovie();
console.log("test")