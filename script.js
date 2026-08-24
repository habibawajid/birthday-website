const button =
document.getElementById("openBtn")
;
const surprise =
document.getElementById("surprise")
;
button.addEventListener("click", function () {

    surprise.classList.remove("hidden");
    button.innerHTML=" 🎉Surprise Opened!🎉";
    button.disabled=true;
});