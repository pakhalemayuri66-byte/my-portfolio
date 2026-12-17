
function openMenu() {
    document.getElementById("sideMenu").classList.add("active");
}

function closeMenu() {
    document.getElementById("sideMenu").classList.remove("active");
}

const scriptURL = "https://script.google.com/macros/s/AKfycbyMDtvd4igRlN53qvlN4zcgFz0rFUkIiPCjbrh5EUuQqM0WSOEk2RbD2WE_3eSa8-uk/exec";

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(data)
    })
    .then(() => {
        document.getElementById("formStatus").innerText =
            "Thank you! Your message has been submitted.";

        contactForm.reset();
    })
    .catch(() => {
        document.getElementById("formStatus").innerText =
            "Something went wrong. Please try again.";
    });
});
