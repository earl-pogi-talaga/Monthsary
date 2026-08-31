document.addEventListener("DOMContentLoaded", function () {

    const audioPlayer = document.getElementById("audioPlayer");
    const musicBtn = document.getElementById("musicBtn");

    const puzzlePieces = document.querySelectorAll(".puzzle-piece");
    const reasonTitle = document.getElementById("reasonTitle");
    const reasonText = document.getElementById("reasonText");
    const anotherReasonBtn = document.getElementById("anotherReasonBtn");

    let isPlaying = false;


    const reasons = {

        kindness: {
        title: "Your Determination 💜",
        text: "I really love how determined you are at your job. It just makes me fall harder. Keep it up, Wifey. I am here for you."
        },


        strength: {
    title: "Your Strength 💪",
    text: "I love how strong you are. Even though the two of us are far from each other, you haven't let go, even if it's hard to love me."
},

        smile: {
    title: "Your Smile 😊",
    text: "I love it when you smile or even laugh. I love seeing your joyful side. It really brings out the joy in me."
},

        heart: {
    title: "Your Heart ❤️",
    text: "I love the heart you have. You care deeply, you love deeply, and you really make me feel special. Thank you."
},

        patience: {
            title: "Your Patience 🌷",
            text: "I love how patient you can be with me. I know I am not perfect, but you continue to understand me and give me time. That means more to me than I can explain."
        },

        love: {
            title: "Your Love 💜",
            text: "I love the love you give me. Knowing that there is someone out there who loves me, believes in me, and wants a future with me means everything to me."
        },

        support: {
            title: "Your Support 🤍",
            text: "I love the way you support me. Even when we are far apart, knowing that you are there gives me a reason to keep going and become a better person."
        },

        you: {
            title: "Simply You 💜",
            text: "And honestly, I could keep making puzzle pieces forever. There are so many things I love about you, but at the end of everything, I simply love you for being you."
        }

    };


    function showReason(reasonName) {

        const reason = reasons[reasonName];

        if (!reason) {
            return;
        }

        reasonTitle.textContent = reason.title;
        reasonText.textContent = reason.text;

        reasonTitle.style.animation = "none";
        reasonText.style.animation = "none";

        void reasonTitle.offsetWidth;
        void reasonText.offsetWidth;

        reasonTitle.style.animation = "fadeIn 0.5s ease";
        reasonText.style.animation = "fadeIn 0.5s ease";

    }


    puzzlePieces.forEach(function (piece) {

        piece.addEventListener("click", function () {

            const reasonName = piece.getAttribute("data-reason");

            showReason(reasonName);

            startMusic();

        });

    });


    anotherReasonBtn.addEventListener("click", function () {

        const reasonNames = Object.keys(reasons);

        const randomIndex =
            Math.floor(Math.random() * reasonNames.length);

        const randomReason =
            reasonNames[randomIndex];

        showReason(randomReason);

        startMusic();

    });


    function startMusic() {

        if (isPlaying) {
            return;
        }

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

    }


    musicBtn.addEventListener("click", function () {

        if (isPlaying) {

            audioPlayer.pause();

            musicBtn.textContent = "🔇";

            isPlaying = false;

        } else {

            startMusic();

        }

    });


    document.addEventListener("click", function startOnFirstClick() {

        startMusic();

        document.removeEventListener(
            "click",
            startOnFirstClick
        );

    });


});