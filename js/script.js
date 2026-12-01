"use strict";

const creatureInput = document.getElementById("creatureInput");
const saveButton = document.getElementById("saveButton");
const message = document.getElementById("message");

function saveCreature() {
    const creature = creatureInput.value.trim();

    if (creature === "") {
        message.textContent = "Please enter a mythical creature.";
        return;
    }

    localStorage.setItem("favoriteCreature", creature);
    message.textContent = "Your creature has been saved.";
}

saveButton.addEventListener("click", saveCreature);

