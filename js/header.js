document.addEventListener("DOMContentLoaded", () => {
    fetch("header.html")
        .then(res => res.text())
        .then(html => {
            document.getElementById("header").innerHTML = html;
            const currentPage = window.location.pathname.split("/").pop() || "home.html";
            document.querySelectorAll(".navigation a").forEach(link => {
                if (link.getAttribute("href") === currentPage) link.setAttribute("aria-current", "page");
            });
        })
        .catch(err => console.log(err));
});
