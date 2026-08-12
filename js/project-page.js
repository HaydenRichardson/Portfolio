const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

fetch("/data/projects.json")
    .then(res => res.json())
    .then(projects => {
        const project = projects.find(p => p.id === projectId);
        if(!project){
            document.body.innerHTML = "<h1>Project not found</h1>";
            return;
        }
        const mediaContainer = document.getElementById("media");
        const link = document.getElementById("link");
        document.title = project.title + " · Hayden Richardson";
        document.getElementById("title").textContent = project.title;
        document.getElementById("date").textContent = project.date;
        document.getElementById("description").textContent = project.description;
        document.getElementById("tech").textContent = project.tech.join(", ");
        if(project.link){
            link.textContent = "View on GitHub ↗";
            link.href = project.link;
            link.target = "_blank";
        } else{
            link.style.display = "none";
        }
        if (project.media && project.media.length > 0) {
            project.media.forEach(src => {
                const img = document.createElement("img");
                img.src = src;
                img.alt = project.title + " image";
                img.loading = "lazy";
                mediaContainer.appendChild(img);
            });
        } else {
            mediaContainer.style.display = "none";
        }
        const content = document.getElementById("content");
        if (project.content) {
            content.textContent = project.content;
        } else {
            content.style.display = "none";
        }
    });
