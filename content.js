(function () {

    if (document.getElementById("qa-companion-panel")) {
        return;
    }

    const panel = document.createElement("div");
    panel.id = "qa-companion-panel";

    panel.innerHTML = `
        <div id="qa-header">
            <span>🧪 QA Companion</span>
            <button id="qa-close">✕</button>
        </div>

        <div id="qa-body">

            <button id="scan-page-btn">
                Scan Current Page
            </button>

            <div id="elements-list">

                No elements scanned.

            </div>

        </div>
    `;

    document
        .getElementById("qa-close")
        .addEventListener("click", () => {

            panel.remove();

        });

    document
        .getElementById("scan-page-btn")
        .addEventListener("click", () => {

            const data = window.QAScanner.scan();

            console.table(data);

        });

    })();