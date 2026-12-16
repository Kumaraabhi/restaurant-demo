
// =========================
// 1. SCROLL REVEAL ANIMATION
// =========================

const sections = document.querySelectorAll(
    ".about, .menu, .gallery, .testimonials, .contact"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    sections.forEach(function(section) {
        section.classList.add("reveal");
        observer.observe(section);
    });

} else {

    sections.forEach(function(section) {
        section.classList.add("show");
    });

}


// =========================
// 2. BACK TO TOP BUTTON
// =========================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.className = "top-button";
topButton.setAttribute("aria-label", "Back to top");

document.body.appendChild(topButton);

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.classList.add("visible");
    } else {
        topButton.classList.remove("visible");
    }

});

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =========================
// 3. AUTOMATIC COPYRIGHT YEAR
// =========================

const footerCopyright = document.getElementById("footerCopyright");

if (footerCopyright) {

    footerCopyright.textContent =
        "© " + new Date().getFullYear() +
        " The Saffron Table. Concept Website Demo.";

}


// =========================
// 4. RESERVATION FORM
// =========================

// Replace this with your own demo WhatsApp number.
// Include country code. Do not include + or spaces.

const DEMO_WHATSAPP_NUMBER = "919876543210";

const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {

    const dateInput = document.getElementById("reservationDate");
    const message = document.getElementById("formMessage");

    // Prevent selecting past dates

    if (dateInput) {

        const today = new Date();

        const localToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localToday;

    }


    // Handle reservation submission

    reservationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();

        const email = document.getElementById("customerEmail").value.trim();

        const date = dateInput.value;

        const time = document.getElementById("reservationTime").value;

        const guests = document.getElementById("guestCount").value;


        // Validate form fields

        if (!name || !email || !date || !time || !guests) {

            message.textContent = "Please complete all reservation fields.";

            return;

        }


        // Check WhatsApp number configuration

        if (!/^\d{10,15}$/.test(DEMO_WHATSAPP_NUMBER)) {

            message.textContent =
                "Reservation form works! Add a valid demo WhatsApp number to enable WhatsApp booking.";

            return;

        }


        // Create WhatsApp booking message

        const whatsappMessage =

            "Hello The Saffron Table!\n\n" +

            "I would like to request a table reservation.\n\n" +

            "Name: " + name + "\n" +

            "Email: " + email + "\n" +

            "Date: " + date + "\n" +

            "Time: " + time + "\n" +

            "Guests: " + guests + "\n\n" +

            "Please confirm my reservation. Thank you!";


        // Generate WhatsApp URL

        const whatsappURL =

            "https://wa.me/" +

            DEMO_WHATSAPP_NUMBER +

            "?text=" +

            encodeURIComponent(whatsappMessage);


        // Open WhatsApp

        if (!/^\d{10,15}$/.test(DEMO_WHATSAPP_NUMBER)) {
    alert("WhatsApp booking is currently in demo mode.");
    return;
}
window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );


        // Display confirmation

        message.textContent =

            "Thank you, " + name +

            "! Your booking message is ready in WhatsApp. " +

            "Please press Send to submit your request.";


        // Reset form

        reservationForm.reset();


        // Restore minimum date

        if (dateInput) {

            const today = new Date();

            dateInput.min = new Date(
                today.getTime() - today.getTimezoneOffset() * 60000
            ).toISOString().split("T")[0];

        }

    });

}

// =========================
// 5. MOBILE HAMBURGER MENU
// =========================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-links a");

if (menuToggle && navbar) {

    // Toggle menu on button click

    menuToggle.addEventListener("click", function() {

        const isOpen = navbar.classList.toggle("menu-open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close menu after selecting a navigation link

    navLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            navbar.classList.remove("menu-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // Close menu using Escape key

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            navbar.classList.remove("menu-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });

}

