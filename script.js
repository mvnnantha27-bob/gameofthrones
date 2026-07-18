document.addEventListener("DOMContentLoaded", () => {
    const navButtons = document.querySelectorAll(".nav-btn");
    const pageViews = document.querySelectorAll(".page-view");

    navButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetPageId = button.getAttribute("data-target");

            // 1. Manage Active Class State for Navigation Bar Buttons
            navButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            // 2. Perform Dynamic Content Switching Page Transition
            pageViews.forEach(page => {
                if (page.id === targetPageId) {
                    // Show target block
                    page.style.display = "block";
                    // Add microtask delay to allow display change to register before triggering CSS opacity transitions
                    setTimeout(() => {
                        page.classList.add("active");
                    }, 50);
                } else {
                    // Instantly drop opacity/transform metrics for clean exit
                    page.classList.remove("active");
                    page.style.display = "none";
                }
            });
        });
    });
});