document.querySelectorAll("[data-open-board]").forEach(button => {
    button.addEventListener("click", () => {
        const container = button.closest(".figjam-board");
        const viewerElement = container.querySelector(
            "[data-board-viewer]"
        );
        
        const isOpen = button.getAttribute("aria-expanded") === "true";

        if(isOpen) {
            if (viewerElement.viewer) {
                viewerElement.viewer.destroy();
                viewerElement.viewer = null;
            }
        viewerElement.classList.add("hidden");

        button.setAttribute("aria-expanded", "false");
        button.textContent = "Explore " +
        button.dataset.boardName;

        return;
        }
         viewerElement.classList.remove("hidden");

        button.setAttribute("aria-expanded", "true");
        button.textContent = "Close board";

        viewerElement.viewer = OpenSeadragon({
                element: viewerElement,
                    prefixUrl:
                    "https://cdnjs.cloudflare.com/ajax/libs/openseadragon/4.1.0/images/",    

                        tileSources: {
                    type: "image",
                    url: button.dataset.image
                },

                showZoomControl: true,
                showHomeControl: true,
                showFullPageControl: true,
                showNavigator: false,

                // Allow visitors to zoom and drag
                gestureSettingsMouse: {
                    clickToZoom: true,
                    dragToPan: true,
                    scrollToZoom: true
                },

                // Start with the entire board visible
                visibilityRatio: 1,
                minZoomLevel: 0.5,
                maxZoomLevel: 8,

                // Keep the board within its container
                constrainDuringPan: true
            });

        });

    });