function bob() {
    window.location.href = window.location.href;
}

function buyButton() {
    document.getElementById("select").style.display = "flex";
    document.getElementById("overlay").style.display = "block";
}

function closeButton() {
    document.getElementById("select").style.display = "none";
    document.getElementById("overlay").style.display = "none";
}
