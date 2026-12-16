function showContact() {
    alert("Связаться с нами: XXX");
}

function searchText() {
    let value = document.querySelector("#search").value.toLowerCase();
    let articles = document.querySelectorAll(".article");

    articles.forEach(function(article) {
        let text = article.innerText.toLowerCase();

        if (text.includes(value)) {
            article.style.display = "flex";
        } else {
            article.style.display = "none";
        }
    });
}
