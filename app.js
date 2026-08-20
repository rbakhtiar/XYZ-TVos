"use strict";

/*
 * ============================================================
 * XYZ tvOS — Application Registry
 * ============================================================
 */

const APP_CATALOG = Object.freeze([
    {
        id: "youtube",
        name: "YouTube",
        category: "Video",
        description: "Watch videos, channels and live streams.",
        url: "https://www.youtube.com/",
        color: "#ff0000"
    },

    {
        id: "twitch",
        name: "Twitch",
        category: "Video",
        description: "Live streams and gaming content.",
        url: "https://www.twitch.tv/",
        color: "#9146ff"
    },

    {
        id: "netflix",
        name: "Netflix",
        category: "Video",
        description: "Movies and TV series streaming.",
        url: "https://www.netflix.com/",
        color: "#e50914"
    },

    {
        id: "spotify",
        name: "Spotify",
        category: "Music",
        description: "Music and podcasts.",
        url: "https://open.spotify.com/",
        color: "#1ed760"
    },

    {
        id: "soundcloud",
        name: "SoundCloud",
        category: "Music",
        description: "Discover and stream audio.",
        url: "https://soundcloud.com/",
        color: "#ff5500"
    },

    {
        id: "wikipedia",
        name: "Wikipedia",
        category: "Education",
        description: "The free encyclopedia.",
        url: "https://www.wikipedia.org/",
        color: "#222222"
    },

    {
        id: "archive",
        name: "Internet Archive",
        category: "Education",
        description: "Books, media and archives.",
        url: "https://archive.org/",
        color: "#303030"
    },

    {
        id: "ted",
        name: "TED",
        category: "Education",
        description: "Talks and ideas worth spreading.",
        url: "https://www.ted.com/",
        color: "#e62b1e"
    },

    {
        id: "khan",
        name: "Khan Academy",
        category: "Education",
        description: "Free courses and lessons.",
        url: "https://www.khanacademy.org/",
        color: "#14bf96"
    },

    {
        id: "github",
        name: "GitHub",
        category: "Technology",
        description: "Code and software projects.",
        url: "https://github.com/",
        color: "#171b21"
    },

    {
        id: "stackoverflow",
        name: "Stack Overflow",
        category: "Technology",
        description: "Programming questions and answers.",
        url: "https://stackoverflow.com/",
        color: "#f48024"
    },

    {
        id: "itch",
        name: "itch.io",
        category: "Games",
        description: "Independent games.",
        url: "https://itch.io/",
        color: "#fa5c5c"
    },

    {
        id: "nasa",
        name: "NASA",
        category: "Science",
        description: "Space missions and science.",
        url: "https://www.nasa.gov/",
        color: "#0b3d91"
    },

    {
        id: "duckduckgo",
        name: "DuckDuckGo",
        category: "Web",
        description: "Private web search.",
        url: "https://duckduckgo.com/",
        color: "#de5833"
    },

    {
        id: "reddit",
        name: "Reddit",
        category: "Web",
        description: "Communities and discussions.",
        url: "https://www.reddit.com/",
        color: "#ff4500"
    }
]);


const APP_STORAGE_KEY = "xyz-tvos-installed-v4";

let installedApps = loadInstalledApps();


/* ================= STORAGE ================= */

function loadInstalledApps() {

    const defaults = [
        "youtube",
        "spotify"
    ];

    try {

        const raw =
            localStorage.getItem(APP_STORAGE_KEY);

        if (!raw) {
            return [...defaults];
        }

        const parsed = JSON.parse(raw);

        if (!Array.isArray(parsed)) {
            return [...defaults];
        }

        /*
         * Remove invalid IDs and duplicates.
         */
        return [
            ...new Set(
                parsed.filter(id =>
                    APP_CATALOG.some(app =>
                        app.id === id
                    )
                )
            )
        ];

    } catch {
        return [...defaults];
    }
}


function saveInstalledApps() {

    try {

        localStorage.setItem(
            APP_STORAGE_KEY,
            JSON.stringify(installedApps)
        );

    } catch {

        console.warn(
            "Unable to save installed applications."
        );
    }
}


/* ================= LOOKUPS ================= */

function getApp(id) {
    return APP_CATALOG.find(
        app => app.id === id
    );
}


function isInstalled(id) {
    return installedApps.includes(id);
}


/* ================= APP ACTIONS ================= */

function installApp(id) {

    const app = getApp(id);

    if (!app) return;

    if (isInstalled(id)) {
        showToast(`${app.name} is already installed.`);
        return;
    }

    installedApps.push(id);

    saveInstalledApps();

    renderAll();

    showToast(
        `${app.name} added to My Apps`
    );
}


function removeApp(id) {

    const app = getApp(id);

    installedApps =
        installedApps.filter(
            installedId =>
                installedId !== id
        );

    saveInstalledApps();

    renderAll();

    if (app) {
        showToast(
            `${app.name} removed`
        );
    }
}


function launchApp(app) {

    if (!app?.url) {

        showToast(
            "This application has no launch URL."
        );

        return;
    }

    /*
     * Replace the current tvOS page rather than
     * creating an additional browser tab.
     */
    window.location.href = app.url;
}


/* ================= SAFE HELPERS ================= */

function escapeHtml(value) {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


function safeColor(value) {

    if (
        typeof value === "string" &&
        /^#[0-9a-f]{3,8}$/i.test(value)
    ) {
        return value;
    }

    return "#263449";
}


/* ================= CARD ================= */

function createAppCard(app) {

    const card =
        document.createElement("article");

    card.className = "app-card";

    card.tabIndex = 0;

    const installed =
        isInstalled(app.id);

    card.innerHTML = `
        <div
            class="app-icon"
            style="background:${safeColor(app.color)}">

            ${escapeHtml(
                app.name
                    .charAt(0)
                    .toUpperCase()
            )}

        </div>

        <div class="app-name">
            ${escapeHtml(app.name)}
        </div>

        <div class="app-category">
            ${escapeHtml(app.category)}
        </div>

        <div class="app-description">
            ${escapeHtml(app.description)}
        </div>

        ${
            installed
                ? `<span class="badge">Installed</span>`
                : ""
        }

        <div class="app-actions">

            <button
                class="app-action primary-app-action">

                ${
                    installed
                        ? "Open"
                        : "Install"
                }

            </button>

            ${
                installed
                    ? `
                        <button
                            class="app-action remove">
                            Remove
                        </button>
                    `
                    : ""
            }

        </div>
    `;

    const primaryButton =
        card.querySelector(
            ".primary-app-action"
        );

    primaryButton.addEventListener(
        "click",
        () => {

            if (isInstalled(app.id)) {
                launchApp(app);
            } else {
                installApp(app.id);
            }

        }
    );


    const removeButton =
        card.querySelector(".remove");

    if (removeButton) {

        removeButton.addEventListener(
            "click",
            () => removeApp(app.id)
        );

    }


    /*
     * Allow Enter on the card itself.
     */
    card.addEventListener(
        "keydown",
        event => {

            if (event.key !== "Enter") {
                return;
            }

            event.preventDefault();

            if (isInstalled(app.id)) {
                launchApp(app);
            } else {
                installApp(app.id);
            }

        }
    );

    return card;
}


/* ================= HOME ================= */

function renderHomeApps() {

    const container =
        document.querySelector("#homeApps");

    if (!container) return;

    container.innerHTML = "";

    const apps =
        installedApps
            .map(getApp)
            .filter(Boolean);

    if (!apps.length) {

        container.innerHTML = `
            <div class="empty">
                No apps yet.<br>
                Open the App Store to add some.
            </div>
        `;

        return;
    }

    apps.forEach(app => {

        const button =
            document.createElement("button");

        button.className = "home-app";

        button.textContent = app.name;

        button.style.background =
            safeColor(app.color);

        button.addEventListener(
            "click",
            () => launchApp(app)
        );

        container.appendChild(button);
    });
}


/* ================= INSTALLED ================= */

function renderInstalled() {

    const grid =
        document.querySelector("#installedGrid");

    if (!grid) return;

    grid.innerHTML = "";

    const apps =
        installedApps
            .map(getApp)
            .filter(Boolean);

    if (!apps.length) {

        grid.innerHTML = `
            <div class="empty">
                No applications installed yet.<br>
                Go to the App Store to add your first app.
            </div>
        `;

        return;
    }

    apps.forEach(app =>
        grid.appendChild(
            createAppCard(app)
        )
    );
}


/* ================= STORE ================= */

function renderStore() {

    const grid =
        document.querySelector("#storeGrid");

    const filters =
        document.querySelector("#storeFilters");

    if (!grid || !filters) return;

    grid.innerHTML = "";
    filters.innerHTML = "";

    const categories = [
        "All",
        ...new Set(
            APP_CATALOG.map(
                app => app.category
            )
        )
    ];

    categories.forEach(category => {

        const button =
            document.createElement("button");

        button.className =
            "filter-btn" +
            (
                currentFilter === category
                    ? " active"
                    : ""
            );

        button.textContent =
            category;

        button.addEventListener(
            "click",
            () => {

                currentFilter =
                    category;

                renderStore();

            }
        );

        filters.appendChild(button);
    });


    const apps =
        currentFilter === "All"
            ? APP_CATALOG
            : APP_CATALOG.filter(
                app =>
                    app.category ===
                    currentFilter
            );


    apps.forEach(app =>
        grid.appendChild(
            createAppCard(app)
        )
    );
}
