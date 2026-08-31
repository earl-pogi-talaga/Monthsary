document.addEventListener("DOMContentLoaded", function () {

    const envelope =
        document.getElementById("envelope");

    const envelopeContainer =
        document.getElementById("envelopeContainer");

    const letterContent =
        document.getElementById("letterContent");

    const audioPlayer =
        document.getElementById("audioPlayer");

    const musicBtn =
        document.getElementById("musicBtn");

    const backBtn =
        document.getElementById("backBtn");

    const floatingHearts =
        document.getElementById("floatingHearts");


    let isPlaying = false;

    envelope.addEventListener("click", function () {

        envelope.classList.add("open");

        audioPlayer.play()
            .then(function () {

                isPlaying = true;

                musicBtn.textContent = "🔊";

            })
            .catch(function (error) {

                console.log(
                    "Music could not start:",
                    error
                );

            });

        setTimeout(function () {

            envelopeContainer.style.display =
                "none";

            letterContent.classList.add("show");

        }, 800);

    });

    musicBtn.addEventListener("click", function () {

        if (isPlaying) {

            audioPlayer.pause();

            musicBtn.textContent = "🔇";

            musicBtn.classList.add("muted");

            isPlaying = false;

        } else {

            audioPlayer.play()
                .then(function () {

                    musicBtn.textContent = "🔊";

                    musicBtn.classList.remove("muted");

                    isPlaying = true;

                });

        }

    });

    backBtn.addEventListener("click", function () {

        window.location.href =
            "index.html";

    });

    function createHeart() {

        const heart =
            document.createElement("div");

        heart.className = "heart";

        heart.textContent =
            Math.random() > 0.5
                ? "💜"
                : "💚";


        heart.style.left =
            Math.random() * 100 + "vw";


        heart.style.fontSize =
            (Math.random() * 15 + 15) + "px";


        const duration =
            Math.random() * 5 + 6;


        heart.style.animationDuration =
            duration + "s";


        floatingHearts.appendChild(heart);


        setTimeout(function () {

            heart.remove();

        }, duration * 1000);

    }


    setInterval(createHeart, 1000);

});