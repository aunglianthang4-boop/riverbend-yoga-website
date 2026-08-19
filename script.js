const workshopData = [
    {
        value: "breath-balance",
        title: "Breath and Balance",
        description: "Practice breathing techniques and balance exercises for different experience levels."
    },
    {
        value: "mobility",
        title: "Yoga for Everyday Mobility",
        description: "Learn gentle movements that support comfortable mobility during daily activities."
    },
    {
        value: "rest-reset",
        title: "Rest and Reset",
        description: "Explore restorative poses, relaxation, and guided breathing for stress management."
    }
];

const validationMessages = {
    name: "Please enter your full name.",
    email: "Please enter a valid email address.",
    interest: "Please choose a class or event.",
    message: "Please enter a message of at least 10 characters."
};

const choice = document.querySelector("#workshop-choice");
const description = document.querySelector("#workshop-description");
const saveButton = document.querySelector("#save-interest");
const saveMessage = document.querySelector("#save-message");
const savedList = document.querySelector("#saved-interests");
const form = document.querySelector("form");

let savedEvents = JSON.parse(localStorage.getItem("riverbendSavedEvents")) || [];

function findWorkshop(value) {
    return workshopData.find(function (workshop) {
        return workshop.value === value;
    });
}

function updateWorkshopDescription() {
    const workshop = findWorkshop(choice.value);

    if (workshop) {
        description.textContent = workshop.description;
    } else {
        description.textContent = "Select a workshop to see more information.";
    }
}

function displaySavedInterests() {
    savedList.innerHTML = "";

    if (savedEvents.length === 0) {
        savedList.innerHTML = "<li>No saved interests yet.</li>";
        return;
    }

    savedEvents.forEach(function (eventValue) {
        const workshop = findWorkshop(eventValue);
        const item = document.createElement("li");
        item.textContent = workshop.title;
        savedList.appendChild(item);
    });
}

function saveInterest() {
    if (!choice.value) {
        saveMessage.textContent = "Please select a workshop first.";
        return;
    }

    if (!savedEvents.includes(choice.value)) {
        savedEvents.push(choice.value);
        localStorage.setItem(
            "riverbendSavedEvents",
            JSON.stringify(savedEvents)
        );
    }

    localStorage.setItem("riverbendLastChoice", choice.value);
    saveMessage.textContent = "Your workshop interest was saved.";
    displaySavedInterests();
}

function validateForm(event) {
    event.preventDefault();

    document.querySelectorAll(".error-message").forEach(function (message) {
        message.remove();
    });

    let isValid = true;
    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const interest = document.querySelector("#interest");
    const message = document.querySelector("#message");

    if (name.value.trim().length === 0) {
        showError(name, validationMessages.name);
        isValid = false;
    }

    if (!email.value.includes("@") || !email.value.includes(".")) {
        showError(email, validationMessages.email);
        isValid = false;
    }

    if (interest.value === "") {
        showError(interest, validationMessages.interest);
        isValid = false;
    }

    if (message.value.trim().length < 10) {
        showError(message, validationMessages.message);
        isValid = false;
    }

    if (isValid) {
        saveMessage.textContent = "Thank you. Your request is ready to submit.";
    }
}

function showError(field, text) {
    const error = document.createElement("span");
    error.className = "error-message";
    error.textContent = text;
    error.style.color = "#a33a2b";
    error.style.display = "block";
    field.insertAdjacentElement("afterend", error);
}

function loadPreferences() {
    const lastChoice = localStorage.getItem("riverbendLastChoice");

    if (lastChoice && findWorkshop(lastChoice)) {
        choice.value = lastChoice;
        updateWorkshopDescription();
    }

    displaySavedInterests();
}

if (choice) {
    choice.addEventListener("change", updateWorkshopDescription);
    saveButton.addEventListener("click", saveInterest);
    loadPreferences();
}

if (form) {
    form.addEventListener("submit", validateForm);
}