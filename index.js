const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(function (item) {

    item.addEventListener("click", function () {

        item.style.transform = "scale(0.98)";

        setTimeout(function () {

            item.style.transform = "";

        }, 120);

    });

});