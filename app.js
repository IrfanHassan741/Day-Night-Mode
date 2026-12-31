var heading = document.querySelector("#heading");
var lightBtn = document.querySelector("#light");
var darkBtn = document.querySelector("#dark");
var body = document.querySelector("#body");
var parents = document.querySelectorAll(".card");

function dark() {
    body.style.backgroundColor = "black";
    heading.style.color = "white";

   for (var i = 0; i < parents.length; i++) {

    parents[i].style.backgroundColor = "#101B32";
    parents[i].style.border = "3px solid #3B82F6";
    parents[i].style.color = "#3B82F6";

    var wrapper = parents[i].children[4];
    var pro = parents[i].children[1];

    if (wrapper) {

        var innerItems = wrapper.children;

        for (var j = 0; j < innerItems.length; j++) {

            innerItems[j].style.backgroundColor = "#18233C";
            innerItems[j].style.color = "white";

        }
    }

    if (pro) {
        pro.style.border = "4px solid #196CFA";
    }
}

    heading.textContent = "Night Mode";
    localStorage.setItem("Mode", "Dark");
}

function light() {
    body.style.backgroundColor = "white";
    heading.style.color = "black";

    for (var i = 0; i < parents.length; i++) {
        parents[i].style.backgroundColor = "white";
        parents[i].style.border = "none";
        parents[i].style.color = "black";

        if (parents[i].children[1]) {
            parents[i].children[1].style.border = "5px solid white";
        }

        var wrapper = parents[i].children[4];
        if (wrapper) {
            var innerItems = wrapper.children;
            for (var j = 0; j < innerItems.length; j++) {
                innerItems[j].style.backgroundColor = "";
                innerItems[j].style.color = "black";
            }
        }
    }

    heading.textContent = "Day Mode";
    localStorage.setItem("Mode", "Light");
}

var getMode = localStorage.getItem("Mode") || "light";
if (getMode.toLowerCase() === "dark") {
    dark();
} else {
    light();
}
