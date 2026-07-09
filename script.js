/* ==========================================================
   BSD 224 Multimedia Systems & Applications
   Development of an Interactive Multimedia Web Portal
   for Campus Navigation & Student Onboarding
   Zetech University - Ruiru Campus
==========================================================*/


/* ===========================
   LIVE DATE & TIME
=========================== */

function updateClock() {

    const clock = document.getElementById("clock");

    if (clock) {

        const now = new Date();

        clock.innerHTML = now.toLocaleString();

    }

}

setInterval(updateClock, 1000);

updateClock();


/* ===========================
   DARK MODE
=========================== */

function toggleTheme() {

    document.body.classList.toggle("dark");

    const button = document.getElementById("themeButton");

    if (button) {

        if (document.body.classList.contains("dark")) {

            button.innerHTML = "☀ Light Mode";

        } else {

            button.innerHTML = "🌙 Dark Mode";

        }

    }

}


/* ===========================
   START CAMPUS TOUR
=========================== */

function startTour() {

    const audio = document.querySelector("audio");

    if (audio) {

        audio.play();

    }

    alert(
        "🎓 Welcome to Zetech University - Ruiru Campus!\n\n" +
        "This Interactive Multimedia Portal will help you:\n\n" +
        "• Explore campus facilities\n" +
        "• Watch orientation videos\n" +
        "• Listen to welcome audio\n" +
        "• Navigate around campus\n" +
        "• Access student support services\n\n" +
        "Enjoy your tour!"
    );

}


/* ===========================
   SEARCH FACILITIES
=========================== */

function searchCards() {

    const input = document.getElementById("searchBox");

    if (!input) return;

    const filter = input.value.toLowerCase();

    const cards = document.querySelectorAll(".searchable");

    cards.forEach(function(card) {

        if (card.innerText.toLowerCase().includes(filter)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}


/* ===========================
   BACK TO TOP BUTTON
=========================== */

const topButton = document.getElementById("topButton");

window.onscroll = function () {

    if (!topButton) return;

    if (document.documentElement.scrollTop > 300 ||
        document.body.scrollTop > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

};


function topFunction() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* ===========================
   CONTACT FORM
=========================== */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            alert(
                "✅ Thank you!\n\n" +
                "Your message has been sent successfully.\n\n" +
                "The Student Support Centre will respond as soon as possible."
            );

            form.reset();

        });

    }

});


/* ===========================
   CAMPUS FACILITY INFORMATION
=========================== */

function facility(place) {

    let message = "";

    switch(place){

        case "Library":
            message =
            "📚 UNIVERSITY LIBRARY\n\n" +
            "• Study rooms\n" +
            "• Books & Journals\n" +
            "• Digital Library\n" +
            "• Free Wi-Fi\n" +
            "• Research Services";
            break;

        case "ICT Laboratory":
            message =
            "💻 ICT LABORATORY\n\n" +
            "• Programming Classes\n" +
            "• Networking Labs\n" +
            "• Cyber Security\n" +
            "• Internet Access\n" +
            "• Practical Sessions";
            break;

        case "Administration Block":
            message =
            "🏢 ADMINISTRATION BLOCK\n\n" +
            "• Admissions\n" +
            "• Finance Office\n" +
            "• Registrar\n" +
            "• Student Affairs\n" +
            "• Examination Office";
            break;

        case "Cafeteria":
            message =
            "🍽 CAFETERIA\n\n" +
            "• Breakfast\n" +
            "• Lunch\n" +
            "• Snacks\n" +
            "• Drinks\n" +
            "• Affordable Meals";
            break;

        case "Sports Complex":
            message =
            "⚽ SPORTS COMPLEX\n\n" +
            "• Football\n" +
            "• Basketball\n" +
            "• Volleyball\n" +
            "• Fitness Activities";
            break;

        case "Parking Area":
            message =
            "🚗 PARKING AREA\n\n" +
            "• Secure Parking\n" +
            "• Student Parking\n" +
            "• Staff Parking\n" +
            "• Visitor Parking";
            break;

        default:
            message = place;

    }

    alert(message);

}


/* ===========================
   PAGE LOADED
=========================== */

window.onload = function(){

    console.log("Campus Navigation & Student Onboarding Portal Loaded Successfully.");

}