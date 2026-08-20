"use strict";

/*
 * ============================================================
 * XYZ tvOS — Settings
 * ============================================================
 */

const RESOLUTIONS = [
    {
        name: "1080p",
        width: 1920,
        height: 1080
    },

    {
        name: "1440p",
        width: 2560,
        height: 1440
    },

    {
        name: "4K UHD",
        width: 3840,
        height: 2160
    },

    {
        name: "5K",
        width: 5120,
        height: 2880
    },

    {
        name: "6K",
        width: 6144,
        height: 3456
    },

    {
        name: "8K UHD",
        width: 7680,
        height: 4320
    }
];


let currentSetting = "network";


/* ================= SETTINGS NAVIGATION ================= */

function setupSettingsNavigation() {

    document
        .querySelectorAll("[data-setting]")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    currentSetting =
                        button.dataset.setting;

                    updateSettingButtons();

                    renderSettings(
                        currentSetting
                    );

                }
            );

        });
}


function updateSettingButtons() {

    document
        .querySelectorAll(
            ".settings-menu [data-setting]"
        )
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.setting ===
                currentSetting
            );

        });
}


function renderSettings(setting) {

    switch (setting) {

        case "network":
            renderNetworkSettings();
            break;

        case "display":
            renderDisplaySettings();
            break;

        case "system":
            renderSystemSettings();
            break;

        case "about":
            renderAboutSettings();
            break;

        default:
            renderNetworkSettings();

    }
}


/* ================= NETWORK ================= */

function getNetworkStatusText() {

    return navigator.onLine
        ? "Online"
        : "Offline";
}


function renderNetworkSettings() {

    const panel =
        document.querySelector(
            "#settingsPanel"
        );

    if (!panel) return;

    panel.innerHTML = `
        <h2>Network</h2>

        <p class="setting-description">
            XYZ tvOS runs inside a browser. Browser security
            prevents websites from scanning nearby Wi-Fi networks
            or changing operating-system network settings.
        </p>

        <div class="network-status-card">

            <span
                class="status-dot ${
                    navigator.onLine
                        ? "online"
                        : "offline"
                }">
            </span>

            <div>
                <strong>
                    ${getNetworkStatusText()}
                </strong>

                <small>
                    Browser connectivity status
                </small>
            </div>

        </div>

        <div class="info-block">

            <strong>
                Browser networking
            </strong>

            ${
                "connection" in navigator
                    ? "Limited connection information is available."
                    : "The browser does not expose detailed network information."
            }

        </div>

        <div class="info-block">

            <strong>
                Wi-Fi configuration
            </strong>

            Wi-Fi scanning, SSID management and password
            configuration require native operating-system
            integration.

        </div>

        <div class="actions">

            <button
                class="primary-button"
                id="testNetworkButton">
                Test Connection
            </button>

            <button
                class="secondary-button"
                id="refreshNetworkButton">
                Refresh
            </button>

        </div>
    `;


    document
        .querySelector("#testNetworkButton")
        ?.addEventListener(
            "click",
            () => {

                showToast(
                    navigator.onLine
                        ? "Browser reports an active connection."
                        : "Browser reports that you are offline."
                );

            }
        );


    document
        .querySelector("#refreshNetworkButton")
        ?.addEventListener(
            "click",
            () => renderNetworkSettings()
        );
}


/* ================= DISPLAY ================= */

function renderDisplaySettings() {

    const panel =
        document.querySelector(
            "#settingsPanel"
        );

    if (!panel) return;

    panel.innerHTML = `
        <h2>Display</h2>

        <p class="setting-description">
            Preview different resolutions. This changes the
            interface preview only and does not change the
            physical HDMI output.
        </p>

        <div
            class="display-preview"
            id="displayPreview">

            <div>

                <div
                    class="preview-resolution"
                    id="previewResolution">
                    1920 × 1080
                </div>

                <div
                    class="preview-label">
                    1080p preview
                </div>

            </div>

        </div>

        <div
            class="resolution-grid"
            id="resolutionGrid">
        </div>
    `;


    const grid =
        document.querySelector(
            "#resolutionGrid"
        );


    RESOLUTIONS.forEach(
        resolution => {

            const button =
                document.createElement("button");

            button.className =
                "resolution-button";

            button.innerHTML = `
                <strong>
                    ${resolution.name}
                </strong>

                <small>
                    ${resolution.width}
                    ×
                    ${resolution.height}
                </small>
            `;

            button.addEventListener(
                "click",
                () =>
                    previewResolution(
                        resolution,
                        button
                    )
            );

            grid.appendChild(button);

        }
    );


    const first =
        grid.querySelector(
            ".resolution-button"
        );

    if (first) {

        previewResolution(
            RESOLUTIONS[0],
            first
        );

    }
}


function previewResolution(
    resolution,
    button
) {

    document
        .querySelectorAll(
            ".resolution-button"
        )
        .forEach(
            element =>
                element.classList.remove(
                    "active"
                )
        );

    button?.classList.add("active");


    const preview =
        document.querySelector(
            "#displayPreview"
        );

    const text =
        document.querySelector(
            "#previewResolution"
        );


    if (!preview || !text) {
        return;
    }


    text.textContent =
        `${resolution.width} × ${resolution.height}`;


    preview.querySelector(
        ".preview-label"
    ).textContent =
        `${resolution.name} preview`;


    const scale =
        Math.min(
            1.35,
            Math.max(
                .72,
                resolution.width / 3840
            )
        );


    preview.style.transform =
        `scale(${scale})`;


    showToast(
        `${resolution.name} preview selected`
    );
}


/* ================= SYSTEM ================= */

async function renderSystemSettings() {

    const panel =
        document.querySelector(
            "#settingsPanel"
        );

    if (!panel) return;


    let storageText =
        "Unavailable";


    try {

        if (
            navigator.storage &&
            navigator.storage.estimate
        ) {

            const estimate =
                await navigator.storage.estimate();

            if (estimate.quota) {

                storageText =
                    formatBytes(
                        estimate.quota
                    );

            }

        }

    } catch {
        // Storage API unavailable.
    }


    panel.innerHTML = `
        <h2>System</h2>

        <p class="setting-description">
            Information about the browser environment
            running XYZ tvOS.
        </p>

        <div class="info-block">
            <strong>Platform</strong>
            Browser-based XYZ tvOS
        </div>

        <div class="info-block">
            <strong>Screen</strong>
            ${window.screen.width}
            ×
            ${window.screen.height}
            <br>
            Device pixel ratio:
            ${window.devicePixelRatio}
        </div>

        <div class="info-block">
            <strong>Language</strong>
            ${escapeHtml(
                navigator.language
            )}
        </div>

        <div class="info-block">
            <strong>Storage quota</strong>
            ${storageText}
        </div>

        <div class="actions">

            <button
                class="secondary-button"
                id="resetAppsButton">
                Reset Installed Apps
            </button>

            <button
                class="secondary-button"
                id="fullscreenButton">
                Enter Fullscreen
            </button>

        </div>
    `;


    document
        .querySelector("#resetAppsButton")
        ?.addEventListener(
            "click",
            () => {

                const confirmed =
                    window.confirm(
                        "Remove all installed apps?"
                    );

                if (!confirmed) return;

                installedApps = [];

                saveInstalledApps();

                renderAll();

                showToast(
                    "Installed apps reset"
                );

            }
        );


    document
        .querySelector("#fullscreenButton")
        ?.addEventListener(
            "click",
            enterFullscreen
        );
}


function formatBytes(bytes) {

    if (
        !Number.isFinite(bytes) ||
        bytes <= 0
    ) {
        return "0 B";
    }


    const units = [
        "B",
        "KB",
        "MB",
        "GB",
        "TB"
    ];


    const index =
        Math.min(
            Math.floor(
                Math.log(bytes) /
                Math.log(1024)
            ),
            units.length - 1
        );


    return (
        bytes /
        Math.pow(1024,index)
    ).toFixed(1) +
    " " +
    units[index];
}


async function enterFullscreen() {

    if (
        !document.documentElement.requestFullscreen
    ) {

        showToast(
            "Fullscreen is not supported."
        );

        return;
    }


    try {

        await document.documentElement
            .requestFullscreen();

    } catch {

        showToast(
            "Fullscreen was blocked."
        );

    }
}


/* ================= ABOUT ================= */

function renderAboutSettings() {

    const panel =
        document.querySelector(
            "#settingsPanel"
        );

    if (!panel) return;


    panel.innerHTML = `
        <h2>About XYZ tvOS</h2>

        <p class="setting-description">
            A lightweight browser-based TV interface
            designed for large displays and Raspberry Pi
            style setups.
        </p>

        <div class="info-block">
            <strong>Version</strong>
            XYZ tvOS 2.0
        </div>

        <div class="info-block">
            <strong>Architecture</strong>
            Multi-file HTML, CSS and JavaScript application
        </div>

        <div class="info-block">
            <strong>Applications</strong>
            Data-driven web application registry
        </div>

        <div class="info-block">
            <strong>Storage</strong>
            Browser localStorage
        </div>

        <div class="info-block">
            <strong>Limitations</strong>
            Native Wi-Fi configuration and physical HDMI
            resolution require operating-system integration.
        </div>
    `;
}


/* ================= INIT ================= */

setupSettingsNavigation();
renderSettings(currentSetting);
