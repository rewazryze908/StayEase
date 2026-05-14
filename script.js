const bookButtons = document.querySelectorAll(".book-btn");

bookButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.innerText = "Booked";

        button.style.background = "#22c55e";

        button.style.color = "white";

        setTimeout(() => {

            button.innerText = "Book Stay";

            button.style.background =
            "linear-gradient(to right,#facc15,#eab308)";

            button.style.color = "black";

        },1000);

    });

});