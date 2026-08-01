function startSurprise() {

    document.body.innerHTML = `

        <div class="second-page">

            <h1>For My Favourite Person ❤️</h1>

            <p>
                You make my life more beautiful,
                happier and more special ✨
            </p>

            <p>
                And this is only the beginning
                of your little surprise... 💕
            </p>

            <button onclick="nextSurprise()">
                Next Surprise 💕
            </button>

        </div>

    `;
}


function nextSurprise() {

    document.body.innerHTML = `

        <div class="second-page">

            <h1>I LOVE YOU... 🥰</h1>

            <p>
                I have something for you sweetie ❤️
            </p>

            <button onclick="showPhotos()">
                See Our Memories 📸
            </button>

        </div>

    `;
}


function showPhotos() {

    document.body.innerHTML = `

        <div class="second-page">

            <h1>This is for you buggu💕</h1>

           <button class="gift-button" 
           onclick="openGiftPage()">
              🎁
           </button>

        </div>

    `;
}
function openGiftPage() {

    document.body.innerHTML = `

        <div class="gift-page">

            <div class="gift-box">

                <h1>HAPPY GIRLFRIEND DAY BABY 😘</h1>

                <p>
                    Small present for you ✨
                </p>
<div class="photo-grid">

    <img src="photo1.jpg.jpeg" class="memory-photo">

    <img src="photo2.jpg.jpeg" class="memory-photo">

    <img src="photo3.jpg.jpeg" class="memory-photo">

    <img src="photo4.jpg.jpeg" class="memory-photo">

    <img src="photo5.jpg.jpeg" class="memory-photo">

   <img src="photo6.jpg.jpeg" class="memory-photo">

</div>
<button onclick="finalMessage()">
    Read My Message 💌
</button>
            </div>

        </div>

    `;

}
function finalMessage() {

    document.body.innerHTML = `

        <div class="message-page">

            <div class="left-images">

                <img
                src="photo7.jpg.jpeg"
                class="side-photo top-photo">

                <img
                src="photo8.jpg.jpeg"
                class="side-photo bottom-photo">

            </div>

            <div class="right-message">

                <h1>
                    You Are My Favourite Person ❤️
                </h1>

                <p>
                  “Tum sirf meri girlfriend nahi ho, tum meri khushi, meri smile aur meri zindagi ka sabse khoobsurat hissa ho. ❤️ Tumhare saath bitaya hua har pal mere liye bahut special hai. Chahe kitni bhi problems aayein, bas tumhara saath ho to sab kuch aasaan lagta hai. Thank you meri life mein aane ke liye, mujhe samajhne ke liye aur har situation mein mera saath dene ke liye. 🥰

Happy Girlfriend Day, meri jaan! ❤️ I’m really lucky to have you in my life, aur main hamesha tumhe aise hi pyaar karta rahunga. 🫶✨” 
baby you are the best girlfriend 
I LOVE YOU IN EVERY UNIVERSE 😘💕
                </p>

            </div>
            <button onclick="endingPage()">
    One Last Thing 💌
</button>

        </div>

    `;

}
function endingPage() {

    document.body.innerHTML = `

        <div class="ending-page">

            <div class="ending-box">

                <h1>
                    I Love You So Much ❤️
                </h1>

                <div class="heart">
                    💖
                </div>

                <p>
                    Happy Girlfriend Day,
                    My Baby 🥺💕
                </p>

                <p class="ending-text">
                    Thank you for being
                    the most beautiful part
                    of my life ✨
                </p>

                <h2>
                    Forever Yours  babyyy 💕

                    I am always for you babyyy🙌
                
                </h2>

            </div>

        </div>

    `;

}
const audio = new Audio("song.mp3.mpeg");
audio.loop = true;

function playMusic() {
    audio.play().catch(err => console.log(err));
}