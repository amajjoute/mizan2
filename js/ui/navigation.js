function initNavigation(onCatalogueOpen) {
    const dashboardButton = document.querySelector("#show-mizan1");
    const catalogueButton = document.querySelector("#show-mizan2");

    const dashboardSection = document.querySelector("#mizan1-sec");
    const catalogueSection = document.querySelector("#mizan2-sec");

    dashboardButton.addEventListener("click", () => {
        dashboardSection.hidden = false;
        catalogueSection.hidden = true;
    });

    catalogueButton.addEventListener("click", () => {
        dashboardSection.hidden = true;
        catalogueSection.hidden = false;

        onCatalogueOpen();
    });
}

export { initNavigation };