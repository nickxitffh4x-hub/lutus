
const maps = [
    { id: 1, name: "Nova York", region: "América", symbol: "NY", colors: ["#214f73", "#162b47"], description: "Cidade que nunca dorme." },
    { id: 2, name: "Rio de Janeiro", region: "América", symbol: "RJ", colors: ["#177b65", "#124b45"], description: "Sol, praia e velocidade." },
    { id: 3, name: "Paris", region: "Europa", symbol: "PA", colors: ["#8a643d", "#47354b"], description: "A cidade das luzes." },
    { id: 4, name: "Tóquio", region: "Ásia", symbol: "TK", colors: ["#813b77", "#33204d"], description: "Neon e ruas movimentadas." },
    { id: 5, name: "Londres", region: "Europa", symbol: "LD", colors: ["#405d79", "#252f4a"], description: "Uma aventura urbana." },
    { id: 6, name: "Sydney", region: "Oceania", symbol: "SY", colors: ["#287d91", "#16465e"], description: "Uma jornada à beira-mar." },
    { id: 7, name: "São Paulo", region: "América", symbol: "SP", colors: ["#8b6435", "#4d3420"], description: "O ritmo da metrópole." },
    { id: 8, name: "Berlim", region: "Europa", symbol: "BE", colors: ["#65714a", "#343c28"], description: "Arte e arquitetura urbana." },
    { id: 9, name: "Seul", region: "Ásia", symbol: "SL", colors: ["#355c91", "#25234c"], description: "Tecnologia e movimento." }
];

const $ = id => document.getElementById(id);

let favorites = JSON.parse(localStorage.getItem("lutus_favorites") || "[]");
let recent = JSON.parse(localStorage.getItem("lutus_recent") || "[]");
let selectedMap = maps[0];
let selectedMode = "nocoin";

function saveData() {
    localStorage.setItem("lutus_favorites", JSON.stringify(favorites));
    localStorage.setItem("lutus_recent", JSON.stringify(recent));
}

function createMapCard(map) {
    const favorite = favorites.includes(map.id);

    return `
        <article class="map-card">
            <div class="map-art" style="background:linear-gradient(135deg,${map.colors[0]},${map.colors[1]})">
                <span class="map-symbol">${map.symbol}</span>
                <span class="map-region">${map.region.toUpperCase()}</span>
            </div>
            <div class="map-info">
                <h3>${map.name}</h3>
                <p>${map.description}</p>
                <div class="map-actions">
                    <button class="play-map" data-play="${map.id}">SELECIONAR ↗</button>
                    <button class="favorite-button ${favorite ? "selected" : ""}" data-favorite="${map.id}" aria-label="Favoritar mapa">${favorite ? "★" : "☆"}</button>
                </div>
            </div>
        </article>
    `;
}

function renderMaps() {
    $("featuredMaps").innerHTML = maps.slice(0, 3).map(createMapCard).join("");
    renderAllMaps();
    renderFavorites();
    renderRecent();
    updateGameSelect();
}

function renderAllMaps() {
    const query = $("searchInput").value.toLowerCase();
    const region = $("regionFilter").value;

    const filtered = maps.filter(map =>
        map.name.toLowerCase().includes(query) &&
        (region === "all" || map.region === region)
    );

    $("allMaps").innerHTML = filtered.length
        ? filtered.map(createMapCard).join("")
        : "<p>Nenhum mapa encontrado.</p>";

    $("resultsLabel").textContent = `${filtered.length} MAPAS ENCONTRADOS`;
}

function renderFavorites() {
    const list = maps.filter(map => favorites.includes(map.id));
    $("favoriteMaps").innerHTML = list.length
        ? list.map(createMapCard).join("")
        : "<p>Você ainda não adicionou mapas aos favoritos.</p>";
}

function renderRecent() {
    const list = recent.map(id => maps.find(map => map.id === id)).filter(Boolean);
    $("recentMaps").innerHTML = list.length
        ? list.map(createMapCard).join("")
        : "<p>Você ainda não selecionou nenhum mapa.</p>";
}

function updateGameSelect() {
    $("gameMapSelect").innerHTML = maps.map(map =>
        `<option value="${map.id}">${map.name}</option>`
    ).join("");
    $("gameMapSelect").value = selectedMap.id;
}

function openSection(section) {
    document.querySelectorAll(".page-section").forEach(el => el.classList.add("hidden"));

    const target = $(section + "Section");
    if (target) target.classList.remove("hidden");

    document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));

    const nav = document.querySelector(`[data-section="${section}"]`);
    if (nav) nav.classList.add("active");

    const names = {
        home: "INÍCIO",
        maps: "MAPAS",
        favorites: "FAVORITOS",
        recent: "RECENTES",
        game: "JOGAR",
        settings: "CONFIGURAÇÕES"
    };

    $("pageName").textContent = names[section] || section.toUpperCase();

    if (section === "favorites") renderFavorites();
    if (section === "recent") renderRecent();
    if (section === "maps") renderAllMaps();

    $("sidebar").classList.remove("open");
}

function selectMap(id) {
    const map = maps.find(item => item.id === Number(id));
    if (!map) return;

    selectedMap = map;
    recent = [map.id, ...recent.filter(item => item !== map.id)].slice(0, 10);

    saveData();
    renderRecent();
    $("selectedMapName").textContent = `Mapa selecionado: ${map.name}`;
    updateGameSelect();
    openSection("game");
}

function toggleFavorite(id) {
    id = Number(id);

    favorites = favorites.includes(id)
        ? favorites.filter(item => item !== id)
        : [...favorites, id];

    saveData();
    renderMaps();
}

function selectMode(mode) {
    selectedMode = mode;
    $("gameModeSelect").value = mode;

    openSection("game");
    $("selectedMapName").textContent =
        `Mapa selecionado: ${selectedMap.name} • Modo: ${mode.toUpperCase()}`;
}

document.addEventListener("click", event => {
    const play = event.target.closest("[data-play]");
    const favorite = event.target.closest("[data-favorite]");
    const section = event.target.closest("[data-section]");
    const mode = event.target.closest("[data-mode]");

    if (play) selectMap(play.dataset.play);
    if (favorite) toggleFavorite(favorite.dataset.favorite);
    if (section) openSection(section.dataset.section);
    if (mode) selectMode(mode.dataset.mode);
});

$("exploreButton").addEventListener("click", () => openSection("maps"));
$("searchInput").addEventListener("input", renderAllMaps);
$("regionFilter").addEventListener("change", renderAllMaps);

$("gameMapSelect").addEventListener("change", event => {
    selectedMap = maps.find(map => map.id === Number(event.target.value));
    $("selectedMapName").textContent = `Mapa selecionado: ${selectedMap.name}`;
});

$("gameModeSelect").addEventListener("change", event => {
    selectedMode = event.target.value;
});

$("startGame").addEventListener("click", () => {
    alert(
        "Sua configuração está pronta!\n\n" +
        "Mapa: " + selectedMap.name + "\n" +
        "Modo: " + selectedMode.toUpperCase() +
        "\n\nO motor de jogo ainda precisa ser integrado."
    );
});

$("settingsButton").addEventListener("click", () => openSection("settings"));

$("mobileMenu").addEventListener("click", () => {
    $("sidebar").classList.toggle("open");
});

$("animationsToggle").addEventListener("change", event => {
    document.body.classList.toggle("no-animations", !event.target.checked);
});

$("clearData").addEventListener("click", () => {
    if (!confirm("Deseja apagar todos os favoritos e mapas recentes?")) return;

    favorites = [];
    recent = [];
    saveData();
    renderMaps();

    alert("Dados locais limpos!");
});

renderMaps();
openSection("home");
