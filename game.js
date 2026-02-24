// Saraphrin – game logic
// Loads characters from data/characters.json, populates the dropdown,
// and displays the selected character's stats.

// Wait for the DOM to be fully loaded before running any code
document.addEventListener("DOMContentLoaded", function () {
  var select = document.getElementById("character-select");
  var statsDiv = document.getElementById("stats");

  // Fetch the character data from the JSON file
  fetch("data/characters.json")
    .then(function (response) {
      return response.json();
    })
    .then(function (characters) {
      // Add one <option> per character to the dropdown
      characters.forEach(function (character, index) {
        var option = document.createElement("option");
        option.value = index;          // use array index as the value
        option.textContent = character.name;
        select.appendChild(option);
      });

      // Listen for the user to pick a character
      select.addEventListener("change", function () {
        var selectedIndex = select.value;

        // If the blank "Choose…" option is selected, hide the stats panel
        if (selectedIndex === "") {
          statsDiv.style.display = "none";
          return;
        }

        var character = characters[selectedIndex];
        showStats(character);
      });
    })
    .catch(function (error) {
      // Display a simple error message if the file cannot be loaded
      statsDiv.style.display = "block";
      statsDiv.innerHTML = "<p>Error loading characters: " + error.message + "</p>";
    });

  // Build and display the stats panel for the given character object
  function showStats(character) {
    var stats = character.stats;

    // Build a list of stat rows from the stats object
    var statItems = Object.keys(stats).map(function (key) {
      // Capitalize the first letter of each stat name
      var label = key.charAt(0).toUpperCase() + key.slice(1);
      return "<li>" + label + ": " + stats[key] + "</li>";
    });

    // Inject the HTML into the stats panel and make it visible
    statsDiv.innerHTML =
      "<h2>" + character.name + "</h2>" +
      "<p>Race: " + character.race + "</p>" +
      "<p>Class: " + character.class + "</p>" +
      "<ul>" + statItems.join("") + "</ul>";

    statsDiv.style.display = "block";
  }
});
