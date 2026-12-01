// Haal h1 element op
let naam = document.getElementById("naam");
// Gebruik de functie prompt om de naam op te halen en sla deze op in een variabele
let naamInput = prompt("Wat is je naam");
// Maak een variable outputText aan en plak er text bij + de naamInput.
let outputText = "Hallo " + naamInput + " welkom bij mijn eerste JavaScript pagina.";
// Vul het element naam met de uitkomst/inhoud van de outputText variable
naam.innerHTML = outputText;
 
