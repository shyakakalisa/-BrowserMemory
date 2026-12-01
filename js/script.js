"use strict";

const creatureInput = document.getElementById("creatureInput");
const saveButton = document.getElementById("saveButton");
const loadButton = document.getElementById("loadButton");
const clearButton = document.getElementById("clearButton");
const message = document.getElementById("message");

function saveCreature() {
    const creatureName = creatureInput.value.trim();

    if (creatureName === "") {
        message.textContent = "Please enter a mythical creature.";
        return;
    }

    const creature = {
        name: creatureName,
        powerLevel: 100
    };

    localStorage.setItem("favoriteCreature", JSON.stringify(creature));
    message.textContent = "Your creature has been saved.";
}

function loadCreature() {
    const savedCreature = localStorage.getItem("favoriteCreature");

    if (savedCreature === null) {
        message.textContent = "No saved creature was found.";
        return;
    }

    const creature = JSON.parse(savedCreature);

    creatureInput.value = creature.name;
    message.textContent = "Your creature has been loaded.";
}

function clearCreature() {
    localStorage.removeItem("favoriteCreature");
    creatureInput.value = "";
    message.textContent = "Your saved creature has been cleared.";
}

saveButton.addEventListener("click", saveCreature);
loadButton.addEventListener("click", loadCreature);
clearButton.addEventListener("click", clearCreature);

loadCreature();
