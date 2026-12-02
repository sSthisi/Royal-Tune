
// ===================================
// ROYAL-TUNE | JAVASCRIPT
// ===================================


// 1. SELECT THE SEARCH BAR
const searchInput = document.getElementById("search");


// 2. SELECT ALL SONGS
const songList = document.querySelectorAll(".song");


// 3. CREATE A NO-RESULTS MESSAGE
const noResults = document.createElement("p");

noResults.textContent = "No songs found. Try another search!";

noResults.style.color = "#D4AF6E";
noResults.style.textAlign = "center";
noResults.style.marginTop = "20px";


// 4. ADD MESSAGE TO THE TUTORIAL SECTION
document.querySelector(".tutorials").appendChild(noResults);


// Initially hide the message
noResults.style.display = "none";


// 5. SEARCH FUNCTIONALITY
searchInput.addEventListener("input", function () {

    // Get the text typed by the user
    const searchText = searchInput.value.toLowerCase().trim();

    // Count matching songs
    let foundSongs = 0;

    // Check every song
    songList.forEach(function(song) {

        // Get song information
        const songName = song.querySelector("h3").textContent.toLowerCase();

        const songDetails = song.querySelector("p").textContent.toLowerCase();

        // Check whether the search matches
        if (
            songName.includes(searchText) ||
            songDetails.includes(searchText)
        ) {

            song.style.display = "flex";
            foundSongs++;

        } else {

            song.style.display = "none";

        }

    });


    // Show message if no songs match
    if (foundSongs === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

});
