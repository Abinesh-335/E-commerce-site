var prd = document.querySelector(".product")
var search = document.getElementById("get")
var pdlist = prd.querySelectorAll("div")

search.addEventListener("keyup", function () {
    var enter = event.target.value.toUpperCase()

    for (c = 0; c < pdlist.length; c++) {
        var pdname = pdlist[c].querySelector("p").textContent.toUpperCase()


        if (pdname.indexOf(enter) < 0) {
            pdlist[c].style.display = "none"
        }
        else {
            pdlist[c].style.display = "block"
        }

    }
})