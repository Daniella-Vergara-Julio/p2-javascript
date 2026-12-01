const geboortejaar = Number(prompt("In welke jaar ben je geboren?"))
const leeftijd = 2026 - geboortejaar
const bericht = "Je bent ongeveer " + leeftijd + " jaar oud.";

document.getElementById("resultaat").textContent = bericht;
console.log(bericht);
