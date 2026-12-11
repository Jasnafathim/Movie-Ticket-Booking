function selectMovie(movie) {
    let name = movie.getAttribute("data-name");
    let duration = movie.getAttribute("data-duration");
    let description = movie.getAttribute("data-description");
    let image = movie.querySelector("img").src;
    let date = movie.getAttribute("data-date");
    let showtime = movie.getAttribute("data-showtime");
    let theater = movie.getAttribute("data-theater");

// display 
document.getElementById("booking-date").value = date.substring(0, 10);
let timeSelect = document.getElementById("show-time");
timeSelect.innerHTML = `<option value="">Choose Show Time</option>`;

let timeOption = document.createElement("option");
timeOption.value = showtime;
timeOption.textContent = showtime;

timeSelect.appendChild(timeOption);

// theatre
let theatreSelect = document.getElementById("theatre");
theatreSelect.innerHTML = `<option value="">Choose Theatre</option>`;
let theatreOption = document.createElement("option");
theatreOption.value = theater;
theatreOption.textContent = theater;

theatreSelect.appendChild(theatreOption);
        document.getElementById("movie-list").style.display = "none";
        document.getElementById("booking-page").style.display = "block";
        document.getElementById("selected-name").innerText = name;
        document.getElementById("selected-duration").innerText = duration;
        document.getElementById("selected-description").innerText = description;
        document.getElementById("selected-image").src = image;
    }

    // back to main page
    function goBack() {
        document.getElementById("booking-page").style.display = "none";
        document.getElementById("movie-list").style.display = "block";
    }

    // seats
    let seats = document.getElementById("seating-arrangement");
    let rows = ["A", "B", "C", "D", "E", "F", "G"];

    rows.forEach(function(row) {
        let rowDiv = document.createElement("div");
        rowDiv.className = "seat-row";
        let rowName = document.createElement("span");
        rowName.className = "row-name";
        rowName.innerText = row;
        rowDiv.appendChild(rowName);

        for(let i = 1; i <= 7; i++) {
            let seat = document.createElement("button");
            seat.className = "seat";
            seat.innerText = row + i;
            seat.type = "button";

            if(i === 3 || i === 6) {
                seat.classList.add("seat-gap");
            }

            seat.addEventListener("click", function() {
                if(seat.classList.contains("booked")) {
                    return;
                }
                seat.classList.toggle("selected");
                updateSelectedSeats();
            });

            rowDiv.appendChild(seat);
        }
        seats.appendChild(rowDiv);
    });

// Update Selected Seats

function updateSelectedSeats() {
    let selected = document.querySelectorAll(".seat.selected");
    let seatNames = [];
    selected.forEach(function(seat) {seatNames.push(seat.innerText);});

    document.getElementById("selected-seats").innerText ="Selected Seats: " +(seatNames.length ? seatNames.join(", ") : "None");
}

// book    
function bookNow() {
    let date = document.getElementById("booking-date").value;
    let time = document.getElementById("show-time").value;
    let theatre = document.getElementById("theatre").value;
    let selectedSeats = document.querySelectorAll(".seat.selected");
    let seatNames = [];
    selectedSeats.forEach(function(seat) {seatNames.push(seat.innerText);});

    if(date === "" || time === "" || theatre === "" || seatNames.length === 0) {
        alert("Please select date, show time, theatre and seats!");
        return;
    }

    let totalSeats = seatNames.length;
    let totalAmount = totalSeats * 150;

    document.getElementById("popup-seats").innerText =seatNames.join(", ");
    document.getElementById("total-seats").innerText =totalSeats;
    document.getElementById("total-amount").innerText ="₹" + totalAmount;
    document.getElementById("customer-popup").style.display = "flex";

}

// close popup
function closePopup() {
    document.getElementById("customer-popup").style.display = "none";
}

// confirmation code

function generateConfirmationCode() {
    let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "MOV";
    for(let i = 0; i < 6; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        code += characters[randomIndex];
    }
    return code;
}

// confirm ticket booking
document.getElementById("customer-form").addEventListener("submit", function(event) {
    event.preventDefault();
    let movieName = document.getElementById("selected-name").innerText;
    let confirmationCode = generateConfirmationCode();
    document.getElementById("confirmation-message").innerHTML =
        "<b>Ticket booked for:</b><br>" +
        movieName +
        "<br><br>" +
        "<b>Confirmation Code:</b><br>" +
        confirmationCode;

    closePopup();
    document.getElementById("confirmation-popup").style.display = "flex";

});

function closeConfirmation() {
    document.getElementById("confirmation-popup").style.display = "none";
    goBack();
    document.querySelectorAll(".seat.selected").forEach(function(seat) {
        seat.classList.remove("selected");
    });
    updateSelectedSeats();
}

// movies from postman
async function displayMovies() {
    try {
        let response = await fetch("http://localhost:3001/movies");
        let movies = await response.json();
        let container = document.getElementById("new-movies");
        container.innerHTML = "";
        movies.forEach(function(movie) {
            let movieDiv = document.createElement("div");
            movieDiv.className = "movie";
            movieDiv.setAttribute("data-name", movie.movieName);
            movieDiv.setAttribute("data-duration", movie.duration);
            movieDiv.setAttribute("data-description", movie.description);
            movieDiv.setAttribute("data-date", movie.date);
            movieDiv.setAttribute("data-showtime", movie.showtime);
            movieDiv.setAttribute("data-theater", movie.theater);
            movieDiv.onclick = function() {selectMovie(this);};
            movieDiv.innerHTML = `<img src="${movie.image || 'https://media.istockphoto.com/id/2173059563/vector/coming-soon-image-on-white-background-no-photo-available.jpg?s=612x612&w=0&k=20&c=v0a_B58wPFNDPULSiw_BmPyhSNCyrP_d17i2BPPyDTk='}">
            <h3 class="movie-name">${movie.movieName}</h3>
            <p class="duration">${movie.duration}</p>`;
            container.appendChild(movieDiv);
        });
    }
    catch(error) {
        console.log("Error", error);
    }
}

displayMovies();