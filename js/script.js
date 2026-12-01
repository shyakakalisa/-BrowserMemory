"use strict";

const creatureInput = document.getElementById("creatureInput");
const saveButton = document.getElementById("saveButton");
const loadButton = document.getElementById("loadButton");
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

function loadCreature() {
    const creature = localStorage.getItem("favoriteCreature");

    if (creature === null) {
        message.textContent = "No saved creature was found.";
        return;
    }

    creatureInput.value = creature;
    message.textContent = "Your creature has been loaded.";
}

saveButton.addEventListener("click", saveCreature);
loadButton.addEventListener("click", loadCreature);
