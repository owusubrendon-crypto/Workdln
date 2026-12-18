document.addEventListener("DOMContentLoaded", function () {

    const projectsContainer = document.getElementById("projectsContainer");
    const categoryButtons = document.querySelectorAll(".category");
    const emptyMessage = document.getElementById("emptyMessage");

    let selectedCategory = "All";


    function getProjects() {
        try {
            const savedProjects = JSON.parse(
                localStorage.getItem("workdlnPosts") || "[]"
            );

            return Array.isArray(savedProjects) ? savedProjects : [];

        } catch (error) {
            console.error("Unable to load projects:", error);
            return [];
        }
    }

    
    function displayProjects() {

        const projects = getProjects();

        const filteredProjects = projects.filter(project => {

            const matchesCategory =
                selectedCategory === "All" ||
                project.category === selectedCategory;

            return matchesCategory;
        });

        projectsContainer.replaceChildren();

        emptyMessage.hidden = filteredProjects.length > 0;

        filteredProjects.forEach(project => {

            const card = document.createElement("article");
            card.className = "project-card";

            
            if (project.image) {

                const image = document.createElement("img");

                image.src = project.image;
                image.alt = project.title || "Project image";
                image.className = "project-image";

                card.appendChild(image);
            }

            
            const content = document.createElement("div");
            content.className = "project-content";

            const category = document.createElement("span");
            category.className = "project-category";
            category.textContent = project.category || "Uncategorized";

            const title = document.createElement("h3");
            title.textContent = project.title || "Untitled project";

            const description = document.createElement("p");

            const text = project.description || "";

            description.textContent =
                text.length > 160
                    ? text.substring(0, 160) + "..."
                    : text;

            const owner = document.createElement("p");
            owner.className = "project-owner";
            owner.textContent = "Community project";

        
            const viewButton = document.createElement("a");

            viewButton.className = "view-project";
            viewButton.href =
                "project-details.html?id=" +
                encodeURIComponent(project.id || "");

            viewButton.textContent = "View project";

            content.append(
                category,
                title,
                description,
                owner,
                viewButton
            );

            card.appendChild(content);
            projectsContainer.appendChild(card);

        });
    }

    
    categoryButtons.forEach(button => {

        button.addEventListener("click", function () {

            categoryButtons.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

            selectedCategory = this.dataset.category || "All";

            displayProjects();

        });

    });

    
    displayProjects();

    
    window.addEventListener("focus", displayProjects);

});
