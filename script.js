document.addEventListener("DOMContentLoaded", () => {
    const envelope = document.querySelector(".envelope");
    const scene = document.querySelector(".scene");
    const button = document.querySelector(".cta");
    const audio = document.getElementById("background-music");

    if (!envelope) {
        return;
    }

    // Set audio volume (0.0 to 1.0)
    if (audio) {
        audio.volume = 0.5;
    }

    const updateState = () => {
        const isOpen = envelope.classList.contains("open");
        const label = isOpen ? "Close love letter" : "Open love letter";
        envelope.setAttribute("aria-expanded", String(isOpen));
        envelope.setAttribute("aria-label", label);
        if (button) {
            button.textContent = isOpen ? "Close Letter" : "Open Letter";
            button.setAttribute("aria-expanded", String(isOpen));
            button.setAttribute("aria-label", label);
        }
        if (scene) {
            scene.classList.toggle("open", isOpen);
        }
        
        // Play music when envelope opens, pause when it closes
        if (audio) {
            if (isOpen) {
                audio.currentTime = 5; // Skip to 5 seconds
                audio.play().catch(error => {
                    console.log("Audio autoplay prevented:", error);
                });
            } else {
                audio.pause();
            }
        }
    };

    const toggleEnvelope = () => {
        envelope.classList.toggle("open");
        updateState();
    };

    envelope.addEventListener("click", toggleEnvelope);
    envelope.addEventListener("keyup", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleEnvelope();
        }
    });

    if (button) {
        button.addEventListener("click", toggleEnvelope);
        button.addEventListener("keyup", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleEnvelope();
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && envelope.classList.contains("open")) {
            envelope.classList.remove("open");
            updateState();
        }
    });

    updateState();
});

