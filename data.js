"use strict";

/*
 * XYZ tvOS
 * data.js
 *
 * Static application and UI configuration.
 * No DOM manipulation or application logic belongs here.
 */

const APP_CATALOG = [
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
        description: "Books, media and archived content.",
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
        description: "Discover independent games.",
        url: "https://itch.io/",
        color: "#fa5c5c"
    },
    {
        id: "nasa",
        name: "NASA",
        category: "Science",
        description: "Space missions, astronomy and science.",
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
];


/*
 * Supported display preview resolutions.
 */
const RESOLUTIONS = [
    {
        id: "1080p",
        name: "1080p",
        width: 1920,
        height: 1080
    },
    {
        id: "1440p",
        name: "1440p",
        width: 2560,
        height: 1440
    },
    {
        id: "4k",
        name: "4K UHD",
        width: 3840,
        height: 2160
    },
    {
        id: "5k",
        name: "5K",
        width: 5120,
        height: 2880
    },
    {
        id: "6k",
        name: "6K",
        width: 6144,
        height: 3456
    },
    {
        id: "8k",
        name: "8K UHD",
        width: 7680,
        height: 4320
    }
];


/*
 * On-screen keyboard used by the TV interface.
 */
const KEYBOARD_ROWS = [
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],

    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],

    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],

    ["Z", "X", "C", "V", "B", "N", "M"],

    ["Space", "Backspace"]
];


/*
 * Navigation tabs.
 */
const NAVIGATION_ITEMS = [
    {
        id: "home",
        label: "Home"
    },
    {
        id: "apps",
        label: "My Apps"
    },
    {
        id: "store",
        label: "App Store"
    },
    {
        id: "settings",
        label: "Settings"
    }
];


/*
 * Settings sections.
 */
const SETTINGS_ITEMS = [
    {
        id: "network",
        label: "Network"
    },
    {
        id: "display",
        label: "Display"
    },
    {
        id: "system",
        label: "System"
    },
    {
        id: "about",
        label: "About"
    }
];


/*
 * Default installed applications for a fresh installation.
 */
const DEFAULT_INSTALLED_APPS = [
    "youtube",
    "spotify"
];


/*
 * Local-storage keys.
 *
 * Keeping these in one place prevents different files
 * from accidentally using different storage names.
 */
const STORAGE_KEYS = {
    installedApps: "xyz-tvos-installed-apps",
    settings: "xyz-tvos-settings",
    profile: "xyz-tvos-profile"
};


/*
 * Default application settings.
 */
const DEFAULT_SETTINGS = {
    theme: "dark",
    currentPage: "home",
    currentSetting: "network",
    currentFilter: "All"
};


/*
 * Theme configuration.
 *
 * The current version only uses dark mode, but keeping this
 * here makes adding themes later much easier.
 */
const THEMES = {
    dark: {
        id: "dark",
        name: "Dark"
    }
};


/*
 * Basic system metadata.
 */
const SYSTEM_INFO = {
    name: "XYZ tvOS",
    version: "1.0.0",
    architecture: "Browser-based",
    description:
        "A lightweight TV interface designed for large screens and Raspberry Pi style setups."
};


/*
 * Store categories.
 *
 * Generated from the catalog rather than hard-coded elsewhere.
 */
const STORE_CATEGORIES = [
    "All",
    ...new Set(APP_CATALOG.map(app => app.category))
];


/*
 * Utility constants.
 */
const UI_CONFIG = {
    toastDuration: 2800,
    searchDebounce: 120,
    focusScrollBehavior: "smooth",
    focusScrollBlock: "nearest",
    modalAnimationDuration: 250
};
