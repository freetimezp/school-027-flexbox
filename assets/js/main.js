/* =========================================
   ACADEMY
   LESSON 027 — FLEXBOX ALIGNMENT

   CARTOON PLAYGROUND
   FLEX-DIRECTION
   JUSTIFY-CONTENT
   ALIGN-ITEMS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initFlexboxPlayground();
    initActiveNavigation();
    initMobileNavigation();
});

/* =========================================
   MAIN NAVIGATION — ACTIVE LINK ON SCROLL
========================================= */

function initActiveNavigation() {
    const nav = document.querySelector("#mainNav");

    if (!nav) return;

    const navLinks = [...nav.querySelectorAll(".nav-link")];

    const sections = navLinks
        .map((link) => {
            const target = document.querySelector(link.getAttribute("href"));

            return target ? { link, target } : null;
        })
        .filter(Boolean);

    if (!sections.length) return;

    let ticking = false;

    function updateActiveLink() {
        const scrollPosition =
            window.scrollY +
            document.querySelector(".topbar").offsetHeight +
            100;

        let activeSection = sections[0];

        sections.forEach((section) => {
            if (section.target.offsetTop <= scrollPosition) {
                activeSection = section;
            }
        });

        navLinks.forEach((link) => {
            const isActive = link === activeSection.link;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        ticking = false;
    }

    function requestUpdate() {
        if (ticking) return;

        ticking = true;

        requestAnimationFrame(updateActiveLink);
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    // Set the correct link on page load.
    updateActiveLink();
}

/* =========================================
   MOBILE NAVIGATION — TOGGLE MENU
========================================= */

function initMobileNavigation() {
    const menuToggle = document.querySelector("#menuToggle");
    const mainNav = document.querySelector("#mainNav");

    if (!menuToggle || !mainNav) return;

    const mobileBreakpoint = window.matchMedia("(max-width: 800px)");

    function openMenu() {
        mainNav.classList.add("is-open");
        menuToggle.classList.add("is-active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation");
    }

    function closeMenu() {
        mainNav.classList.remove("is-open");
        menuToggle.classList.remove("is-active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    function toggleMenu() {
        const isOpen = mainNav.classList.contains("is-open");

        isOpen ? closeMenu() : openMenu();
    }

    // Toggle button
    menuToggle.addEventListener("click", toggleMenu);

    // Close after selecting a navigation link
    mainNav.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Close when clicking outside the navigation
    document.addEventListener("click", (event) => {
        if (!mobileBreakpoint.matches) return;

        const clickedInside =
            mainNav.contains(event.target) || menuToggle.contains(event.target);

        if (!clickedInside) closeMenu();
    });

    // Close with Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
            menuToggle.focus();
        }
    });

    // Reset menu when switching to desktop
    mobileBreakpoint.addEventListener("change", (event) => {
        if (!event.matches) closeMenu();
    });
}

/* =========================================
   01. FLEXBOX PLAYGROUND
========================================= */

function initFlexboxPlayground() {
    const container = document.querySelector("#flexContainer");

    const directionSelect = document.querySelector("#flexDirection");
    const justifySelect = document.querySelector("#justifyContent");
    const alignSelect = document.querySelector("#alignItems");

    const gapInput = document.querySelector("#flexGap");
    const heightInput = document.querySelector("#containerHeight");
    const itemCountInput = document.querySelector("#itemCount");

    const gapValue = document.querySelector("#gapValue");
    const heightValue = document.querySelector("#heightValue");
    const itemCountValue = document.querySelector("#itemCountValue");

    const cssOutput = document.querySelector("#generatedCss");

    const resetButton = document.querySelector("#resetPlayground");
    const copyButton = document.querySelector("#copyCss");

    if (
        !container ||
        !directionSelect ||
        !justifySelect ||
        !alignSelect ||
        !gapInput ||
        !heightInput ||
        !itemCountInput
    ) {
        console.warn("Flexbox playground: required elements not found.");
        return;
    }

    /* =====================================
       02. DEFAULT SETTINGS
    ===================================== */

    const defaults = {
        direction: "row",
        justify: "flex-start",
        align: "stretch",
        gap: 12,
        height: 260,
        itemCount: 3,
    };

    const current = { ...defaults };

    let copyTimeout;

    /* =====================================
       03. CARTOON ITEM TEMPLATE
    ===================================== */

    const initialItems = [...container.querySelectorAll(".flex-item")];

    if (!initialItems.length) {
        console.warn("Flexbox playground: no items found.");
        return;
    }

    const itemTemplate = initialItems[0].cloneNode(true);

    const itemNames = [
        "BOX ONE",
        "BOX TWO",
        "BOX THREE",
        "BOX FOUR",
        "BOX FIVE",
        "BOX SIX",
    ];

    /* =====================================
       04. GENERATE ITEMS
    ===================================== */

    function updateItems() {
        const existingItems = [...container.querySelectorAll(".flex-item")];

        // Remove excess items.

        existingItems.forEach((item, index) => {
            if (index >= current.itemCount) {
                item.remove();
            }
        });

        // Add missing items.

        const remainingItems = container.querySelectorAll(".flex-item");

        for (let i = remainingItems.length; i < current.itemCount; i++) {
            const newItem = itemTemplate.cloneNode(true);

            container.appendChild(newItem);
        }

        // Update numbers and labels.

        container.querySelectorAll(".flex-item").forEach((item, index) => {
            const number = String(index + 1).padStart(2, "0");

            const numberElement = item.querySelector("span");
            const labelElement = item.querySelector("small");

            item.dataset.item = index + 1;

            if (numberElement) {
                numberElement.textContent = number;
            }

            if (labelElement) {
                labelElement.textContent = itemNames[index];
            }
        });
    }

    /* =====================================
       05. UPDATE LABELS
    ===================================== */

    function updateLabels() {
        gapValue.textContent = `${current.gap}px`;

        heightValue.textContent = `${current.height}px`;

        itemCountValue.textContent = current.itemCount;
    }

    /* =====================================
       06. UPDATE CSS PREVIEW
    ===================================== */

    function updateCSS() {
        if (!cssOutput) return;

        cssOutput.textContent = `.flex-container {
            display: flex;
            flex-direction: ${current.direction};
            justify-content: ${current.justify};
            align-items: ${current.align};
            gap: ${current.gap}px;
            height: ${current.height}px;
        }`;
    }

    /* =====================================
       07. UPDATE PLAYGROUND
    ===================================== */

    function updatePlayground() {
        container.style.flexDirection = current.direction;

        container.style.justifyContent = current.justify;

        container.style.alignItems = current.align;

        container.style.gap = `${current.gap}px`;

        container.style.height = `${current.height}px`;

        updateItems();

        updateLabels();

        updateCSS();
    }

    /* =====================================
       08. FLEX DIRECTION
    ===================================== */

    directionSelect.addEventListener("change", () => {
        current.direction = directionSelect.value;

        updatePlayground();
    });

    /* =====================================
       09. JUSTIFY CONTENT
    ===================================== */

    justifySelect.addEventListener("change", () => {
        current.justify = justifySelect.value;

        updatePlayground();
    });

    /* =====================================
       10. ALIGN ITEMS
    ===================================== */

    alignSelect.addEventListener("change", () => {
        current.align = alignSelect.value;

        updatePlayground();
    });

    /* =====================================
       11. GAP CONTROL
    ===================================== */

    gapInput.addEventListener("input", () => {
        current.gap = Number(gapInput.value);

        updatePlayground();
    });

    /* =====================================
       12. CONTAINER HEIGHT
    ===================================== */

    heightInput.addEventListener("input", () => {
        current.height = Number(heightInput.value);

        updatePlayground();
    });

    /* =====================================
       13. NUMBER OF ITEMS
    ===================================== */

    itemCountInput.addEventListener("input", () => {
        current.itemCount = Number(itemCountInput.value);

        updatePlayground();
    });

    /* =====================================
       14. RESET PLAYGROUND
    ===================================== */

    function resetPlayground() {
        Object.assign(current, defaults);

        directionSelect.value = defaults.direction;

        justifySelect.value = defaults.justify;

        alignSelect.value = defaults.align;

        gapInput.value = defaults.gap;

        heightInput.value = defaults.height;

        itemCountInput.value = defaults.itemCount;

        updatePlayground();
    }

    resetButton?.addEventListener("click", resetPlayground);

    /* =====================================
       15. COPY CSS
    ===================================== */

    if (copyButton && cssOutput) {
        copyButton.addEventListener("click", async () => {
            const originalHTML = copyButton.innerHTML;

            try {
                await navigator.clipboard.writeText(cssOutput.textContent);

                clearTimeout(copyTimeout);

                copyButton.innerHTML = "COPIED ✓";

                copyButton.classList.add("is-copied");

                copyTimeout = setTimeout(() => {
                    copyButton.innerHTML = originalHTML;

                    copyButton.classList.remove("is-copied");
                }, 1800);
            } catch (error) {
                console.error("Clipboard error:", error);

                copyButton.innerHTML = "COPY FAILED";

                copyTimeout = setTimeout(() => {
                    copyButton.innerHTML = originalHTML;
                }, 1800);
            }
        });
    }

    /* =====================================
       16. INITIALIZE
    ===================================== */

    resetPlayground();
}
