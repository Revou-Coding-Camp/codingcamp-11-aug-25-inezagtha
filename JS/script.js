const toggler = document.getElementById("toggler");
const navbar = document.querySelector("header .navbar");

toggler.addEventListener("change", () => {
  if (toggler.checked) {
    navbar.style.left = "0";
  } else {
    navbar.style.left = "-100%";
  }
});

function toggleNavbar() {
  toggler.checked = !toggler.checked;
  navbar.style.left = toggler.checked ? "0" : "-100%";
}

function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({ behavior: "smooth" });
}

function sendMessage() {
    let message = document.getElementById('user-message').value;
    if (message != '') {
        alert("Message sent: " + message);
    } else {
        alert("Please enter a message before sending.");
    }
}