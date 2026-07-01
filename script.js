// script.js
// two features here:
// 1. greeting message + current date/time (shown on home page)
// 2. contact form validation (shown on contact page)

// ------- Feature 1: greeting + date/time -------
// this only runs if the greeting element exists on the page (home page)
function showGreeting() {
  var greetingEl = document.getElementById("greeting-text");
  if (!greetingEl) {
    return; // not on this page, so just stop
  }

  var now = new Date();
  var hour = now.getHours();
  var greeting = "";

  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }

  // simple date/time string, not fancy formatting
  var dateString = now.toLocaleDateString();
  var timeString = now.toLocaleTimeString();

  greetingEl.textContent = greeting + "! Today is " + dateString + ", " + timeString;
}

// ------- Feature 2: contact form validation -------
function validateContactForm(event) {
  event.preventDefault(); // stop the form from actually submitting

  var nameInput = document.getElementById("name");
  var emailInput = document.getElementById("email");
  var messageInput = document.getElementById("message");

  var nameError = document.getElementById("nameError");
  var emailError = document.getElementById("emailError");
  var messageError = document.getElementById("messageError");
  var successMsg = document.getElementById("formSuccess");

  var isValid = true;

  // check name is not empty
  if (nameInput.value.trim() === "") {
    nameError.style.display = "block";
    isValid = false;
  } else {
    nameError.style.display = "none";
  }

  // simple check for email, just looks for @ and a dot
  var emailValue = emailInput.value.trim();
  if (emailValue === "" || emailValue.indexOf("@") === -1 || emailValue.indexOf(".") === -1) {
    emailError.style.display = "block";
    isValid = false;
  } else {
    emailError.style.display = "none";
  }

  // check message is not empty
  if (messageInput.value.trim() === "") {
    messageError.style.display = "block";
    isValid = false;
  } else {
    messageError.style.display = "none";
  }

  if (isValid) {
    successMsg.style.display = "block";
    // just clear the form fields, no real backend for this project
    document.getElementById("contactForm").reset();
  } else {
    successMsg.style.display = "none";
  }
}

// run greeting on page load
showGreeting();

// hook up the form validation if the form exists on this page
var contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", validateContactForm);
}
