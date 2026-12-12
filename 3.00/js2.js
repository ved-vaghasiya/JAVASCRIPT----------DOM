
let title = document.getElementById("title");
let article = document.getElementById("article");

let showTitle = document.getElementById("showTitle");
let showArticle = document.getElementById("showArticle");

console.log(title);
console.log(article);
console.log(showTitle);
console.log(showArticle);

title.addEventListener("input", function() {
    showTitle.textContent = title.value;
});

article.addEventListener("input", function() {
    showArticle.textContent = article.value;
});
