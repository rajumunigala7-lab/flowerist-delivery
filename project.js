
const btn = document.getElementById("dirToggle");

document.documentElement.setAttribute("dir", "ltr");

btn.addEventListener("click", function () {
    const currentDir = document.documentElement.getAttribute("dir");

    if (currentDir === "ltr") {
        document.documentElement.setAttribute("dir", "rtl");
        btn.textContent = "LTR";
    } else {
        document.documentElement.setAttribute("dir", "ltr");
        btn.textContent = "RTL";
    }
});