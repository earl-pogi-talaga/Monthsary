document.addEventListener("DOMContentLoaded", function () {

    const envelopes = document.querySelectorAll(".envelope");
    const messageOverlay = document.getElementById("messageOverlay");
    const messageContent = document.getElementById("messageContent");
    const closeButton = document.getElementById("closeButton");

    const musicBtn = document.getElementById("musicBtn");
    const audioPlayer = document.getElementById("audioPlayer");

    let isPlaying = false;


    const messages = {

        sad: `
            <h2>💜 Open When You're Sad</h2>

            Hii baby,

            If you opened this that means you're feeling down, well I have something to say.

            I want you to know that, no matter what you're going through, I will always be here beside you to support you.

            If you're feeling down don't hesitate to come to me. 💜
        `,


        miss: `
            <h2>😘 Open When You Miss Me</h2>

            If you opened this baby, that just means you're missing me.

            Trust me baby, I also miss you, more than you ever know.

            I'm still not used to living far away from you.

            But, I'll do everything I can so that we can be together again. 😘
        `,


        stressed: `
            <h2>🤗 Open When You're Stressed</h2>

            Hiii,

            It seems that you're currently stressed. Huhuhu, I hope it's not because of me.

            Anyway baby, if you are, I hope that you can take some time to have a break and relax for once and ignore those people who has been stressing you out.

            Learn to be strict with them, and always remember I am always here whenever you need me.

            One chat away. 🤗
        `,


        hug: `
            <h2>🫂 Open When You Need a Hug</h2>

            I want to start with, I am sorry.

            I'm sorry because I'm not there physically to hug you and I can only offer this and my constant chatting.

            But just hug Kuromi, she'll be my substitute for now.

            Don't worry, it won't be long before we're together again and soon I'll be able to hug you in person again. 🫂
        `,


        sleep: `
            <h2>🤍 Open When You Can't Sleep</h2>

            Hey baby,

            Seems like you can't sleep tonight huh?

            Sorry. Maybe because I did something again to upset you, and it seems that I let you be alone?

            Don't worry I'm going to smack that earl so that he'll realize that you're not supposed to be ignored.

            Anyway baby, I'm sorry if I'm not there right beside you especially now that you're having a hard time.

            If I'm near you'll already know that I'll be there beside you, and that won't change ever.

            I will always be here to care for you. 🤍
        `,


        love: `
            <h2>💚 Open When You Need To Know How Much I Love You</h2>

            Hii,

            This is going to be the longest in all of the others HAHAHA.

            I want you to know that I love you so much. I really do.

            And no matter how far away I am, I'll always love you.

            No matter who tries to take me away from you they will never ever get my attention.

            I only focus on our future, our life, and our soon to be family.

            I will never do anything to throw that plan away.

            I'll be a better person, husband, boyfriend, so that you can always count on me.

            Even if it's hard to love me, especially now that I am far from you, I hope you can hold out until we are together once again.

            And I know that there are signs of you being pregnant, and I'm sorry that I'm not there to help but I will take responsibility for the baby that we had created.

            I won't run away just because I'm scared. I'll be there for you.

            Iloveyouuuuuuuuuuu sooooooooo muchhhhhhhh wifeyyyyy. 💚
        `

    };


    envelopes.forEach(function (envelope) {

        envelope.addEventListener("click", function () {

            const messageName = envelope.dataset.message;

            messageContent.innerHTML = messages[messageName];

            messageOverlay.classList.add("show");

        });

    });


    closeButton.addEventListener("click", function () {

        messageOverlay.classList.remove("show");

    });


    messageOverlay.addEventListener("click", function (event) {

        if (event.target === messageOverlay) {

            messageOverlay.classList.remove("show");

        }

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            messageOverlay.classList.remove("show");

        }

    });


    musicBtn.addEventListener("click", function () {

        if (isPlaying) {

            audioPlayer.pause();

            musicBtn.textContent = "🔇";

            isPlaying = false;

        } else {

            audioPlayer.play()
                .then(function () {

                    musicBtn.textContent = "🔊";

                    isPlaying = true;

                })
                .catch(function (error) {

                    console.log("Music could not start:", error);

                });

        }

    });


    audioPlayer.addEventListener("play", function () {

        isPlaying = true;

        musicBtn.textContent = "🔊";

    });


    audioPlayer.addEventListener("pause", function () {

        isPlaying = false;

        musicBtn.textContent = "🔇";

    });


    function createHeart() {

        const heart = document.createElement("div");

        heart.classList.add("heart");

        heart.textContent = "💜";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.animationDuration =
            (Math.random() * 4 + 6) + "s";

        document.querySelector(".floating-hearts")
            .appendChild(heart);


        setTimeout(function () {

            heart.remove();

        }, 10000);

    }


    setInterval(createHeart, 1200);

});