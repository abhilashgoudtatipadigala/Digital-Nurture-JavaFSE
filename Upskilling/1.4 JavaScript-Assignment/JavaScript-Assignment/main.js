console.log("Welcome to the Community Portal");
window.onload = function() {
    alert("Welcome to the Community Portal!");
    loadSavedPreference();
    renderEventCards();
}
window.onbeforeunload = function() {
    return "Are you sure you want to leave?";
}

const eventName = "Music Festival";
const eventDate = "10 Aug 2026";
let availableSeats = 50;
let eventInfo = `Event: ${eventName} | Date: ${eventDate} | Seats: ${availableSeats}`;
console.log(eventInfo);
function decreaseSeat() {
    availableSeats--;
    console.log("Seats remaining: " + availableSeats);
}
function increaseSeat() {
    availableSeats++;
    console.log("Seats remaining: " + availableSeats);
}

let events = [
    { name: "Music Festival", category: "Music", date: "2026-08-10", seats: 50, location: "City Hall" },
    { name: "Food Carnival", category: "Food", date: "2026-08-15", seats: 30, location: "Community Ground" },
    { name: "Sports Meet", category: "Sports", date: "2026-08-20", seats: 0, location: "Sports Complex" },
    { name: "Art Exhibition", category: "Art", date: "2026-08-25", seats: 20, location: "Art Gallery" },
    { name: "Dance Show", category: "Dance", date: "2026-08-12", seats: 15, location: "Town Hall" },
    { name: "Book Fair", category: "Education", date: "2026-08-30", seats: 100, location: "Library" }
];

function isUpcoming(dateStr) {
    let today = new Date();
    let eventDate = new Date(dateStr);
    return eventDate >= today;
}

function renderEventCards() {
    let container = document.getElementById("dynamicEvents");
    if(!container) return;
    container.innerHTML = "";
    events.forEach(function(ev) {
        try {
            if(!isUpcoming(ev.date)) {
                throw new Error(ev.name + " is a past event");
            }
            if(ev.seats <= 0) {
                throw new Error(ev.name + " is fully booked");
            }
            let card = document.createElement("div");
            card.className = "col-12 col-md-6 col-lg-4 dynamicEventCard";
            card.setAttribute("data-category", ev.category);
            card.innerHTML = `
                <div class="dynamicCard">
                    <h5>${ev.name}</h5>
                    <p><strong>Category:</strong> ${ev.category}</p>
                    <p><strong>Date:</strong> ${ev.date}</p>
                    <p><strong>Location:</strong> ${ev.location}</p>
                    <p><strong>Seats:</strong> <span id="seats-${ev.name.replace(/\s/g,'')}">${ev.seats}</span></p>
                    <button class="btn btn-primary btn-sm mt-2" onclick="registerForEvent('${ev.name}')">Register</button>
                    <button class="btn btn-danger btn-sm mt-2" onclick="cancelEvent('${ev.name}')">Cancel</button>
                </div>
            `;
            container.appendChild(card);
        }
        catch(err) {
            console.log("Skipped: " + err.message);
        }
    });
}

function addEvent(name, category, date, seats, location) {
    let newEvent = { name: name, category: category, date: date, seats: seats, location: location };
    events.push(newEvent);
    renderEventCards();
    console.log("Event added: " + name);
}

function registerUser(userName, eventName) {
    let ev = events.find(function(e) { return e.name === eventName; });
    if(ev && ev.seats > 0) {
        ev.seats--;
        console.log(userName + " registered for " + eventName);
        return true;
    }
    return false;
}
function filterEventsByCategory(category, callback) {
    let filtered = events.filter(function(ev) { return ev.category === category; });
    callback(filtered);
}

function categoryRegistrationTracker() {
    let counts = {};
    return function(category) {
        if(!counts[category]) {
            counts[category] = 0;
        }
        counts[category]++;
        console.log("Total registrations for " + category + ": " + counts[category]);
        return counts[category];
    }
}
let trackRegistration = categoryRegistrationTracker();

function Event(name, category, date, seats, location) {
    this.name = name;
    this.category = category;
    this.date = date;
    this.seats = seats;
    this.location = location;
}
Event.prototype.checkAvailability = function() {
    if(this.seats > 0) {
        return this.name + " has " + this.seats + " seats available";
    }
    else {
        return this.name + " is fully booked";
    }
}
let sampleEvent = new Event("Music Festival", "Music", "2026-08-10", 50, "City Hall");
console.log(sampleEvent.checkAvailability());
console.log(Object.entries(sampleEvent));

function addNewEvent(name, category, date, seats, location) {
    events.push({ name: name, category: category, date: date, seats: seats, location: location });
    renderEventCards();
}
function getMusicEvents() {
    return events.filter(function(ev) { return ev.category === "Music"; });
}
function getFormattedCards() {
    return events.map(function(ev) { return ev.category + " - " + ev.name; });
}


function registerForEvent(name) {
    let success = registerUser("User", name);
    let seatsEl = document.getElementById("seats-" + name.replace(/\s/g,''));
    if(success && seatsEl) {
        let ev = events.find(function(e) { return e.name === name; });
        seatsEl.innerHTML = ev.seats;
        trackRegistration(ev.category);
        alert("Successfully registered for " + name);
        decreaseSeat();
    }
    else {
        alert("Registration failed. No seats available for " + name);
    }
}

function cancelEvent(name) {
    let ev = events.find(function(e) { return e.name === name; });
    if(ev) {
        ev.seats++;
        let seatsEl = document.getElementById("seats-" + name.replace(/\s/g,''));
        if(seatsEl) {
            seatsEl.innerHTML = ev.seats;
        }
        increaseSeat();
        alert("Registration cancelled for " + name);
    }
}

function filterByCategory() {
    let selected = document.getElementById("categoryFilter").value;
    let cards = document.querySelectorAll(".dynamicEventCard");
    cards.forEach(function(card) {
        if(selected === "All" || card.getAttribute("data-category") === selected) {
            card.style.display = "block";
        }
        else {
            card.style.display = "none";
        }
    });
}
function searchEvents() {
    let query = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.querySelectorAll(".dynamicEventCard");
    cards.forEach(function(card) {
        let title = card.querySelector("h5").innerText.toLowerCase();
        if(title.includes(query)) {
            card.style.display = "block";
        }
        else {
            card.style.display = "none";
        }
    });
}
document.addEventListener("DOMContentLoaded", function() {
    let searchInput = document.getElementById("searchInput");
    if(searchInput) {
        searchInput.addEventListener("keydown", function() {
            searchEvents();
        });
    }
});

function showSpinner() {
    let spinner = document.getElementById("loadingSpinner");
    if(spinner) spinner.style.display = "block";
}
function hideSpinner() {
    let spinner = document.getElementById("loadingSpinner");
    if(spinner) spinner.style.display = "none";
}
function fetchEventsWithPromise() {
    showSpinner();
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
        .then(function(response) { return response.json(); })
        .then(function(data) {
            hideSpinner();
            console.log("Fetched events (Promise):", data);
        })
        .catch(function(err) {
            hideSpinner();
            console.log("Fetch error: " + err.message);
        });
}

async function fetchEventsAsync() {
    showSpinner();
    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
        let data = await response.json();
        hideSpinner();
        console.log("Fetched events (Async/Await):", data);
    }
    catch(err) {
        hideSpinner();
        console.log("Fetch error: " + err.message);
    }
}

function getEventDetails(event, label="Event Info") {
    let { name, category, date, seats } = event;
    return `${label} => Name: ${name} | Category: ${category} | Date: ${date} | Seats: ${seats}`;
}
function cloneAndFilter(category) {
    let cloned = [...events];
    return cloned.filter(ev => ev.category === category);
}

function handleFormSubmit(e) {
    e.preventDefault();
    let name = document.getElementById("regName").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let selectedEvent = document.getElementById("eventType").value;
    let nameErr = document.getElementById("nameError");
    let emailErr = document.getElementById("emailError");
    let eventErr = document.getElementById("eventError");
    let valid = true;
    if(name === "") {
        nameErr.innerHTML = "Name is required";
        valid = false;
    }
    else {
        nameErr.innerHTML = "";
    }
    if(email === "" || !email.includes("@")) {
        emailErr.innerHTML = "Valid email is required";
        valid = false;
    }
    else {
        emailErr.innerHTML = "";
    }
    if(selectedEvent === "") {
        eventErr.innerHTML = "Please select an event";
        valid = false;
    }
    else {
        eventErr.innerHTML = "";
    }
    if(valid) {
        submitRegistration(name, email, selectedEvent);
    }
}

function submitRegistration(name, email, selectedEvent) {
    showSpinner();
    let formMsg = document.getElementById("formMessage");
    setTimeout(function() {
        fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: name, email: email, event: selectedEvent })
        })
        .then(function(response) { return response.json(); })
        .then(function(data) {
            hideSpinner();
            console.log("Registration submitted:", data);
            if(formMsg) formMsg.innerHTML = "Registration successful for " + selectedEvent + "!";
        })
        .catch(function(err) {
            hideSpinner();
            if(formMsg) formMsg.innerHTML = "Submission failed. Please try again.";
            console.log("Submit error: " + err.message);
        });
    }, 1500);
}

function debugRegistration(name, email, selectedEvent) {
    console.log("Step 1 - Name: " + name);
    console.log("Step 2 - Email: " + email);
    console.log("Step 3 - Event: " + selectedEvent);
    console.log("Step 4 - Sending fetch request...");
}

function initJQuery() {
    if(typeof $ === "undefined") return;

    $("#registerBtn").click(function() {
        alert("Register button clicked via jQuery!");
    });

    $(".dynamicCard").fadeIn(500);

    $(".btn-danger").click(function() {
        $(this).closest(".dynamicCard").fadeOut(400);
    });
}

function validatePhone() {
    let phone = document.getElementById("phone").value;
    if(phone.length != 10) {
        alert("Please enter a valid 10-digit phone number.");
    }
}
function showFee() {
    let event=document.getElementById("eventType").value;
    let feeText="";
    if(event=="Music Event") {
        feeText="Fee: 500/-"
    }
    else if(event=="Sports Event") {
        feeText = "Fee: 300/-"
    }
    else if(event=="Food Event") {
        feeText="Fee: 200/-"
    }
    document.getElementById("fee").innerHTML=feeText;
}
function countCharacters() {
    let text=document.getElementById("feedback").value;
    let len = "Characters: "+text.length;
    document.getElementById("charCount").innerHTML=len;
}
function videoReady() {
    document.getElementById("videoStatus").innerHTML="Video is ready to play";
}
function loadSavedPreference() {
    let savedEvent=localStorage.getItem("preferredEvent");
    if(savedEvent) {
        let el = document.getElementById("eventType");
        if(el) {
            el.value = savedEvent;
            showFee();
        }
    }
}
function savePreference() {
    let selectedEvent=document.getElementById("eventType").value;
    localStorage.setItem("preferredEvent", selectedEvent);
}
function clearPreferences() {
    localStorage.clear();
    sessionStorage.clear();
    alert("Preferences cleared!");
    let el = document.getElementById("eventType");
    if(el) el.value = "";
    document.getElementById("fee").innerHTML = "";
}
function getLocation() {
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, handleLocationError, {
            enableHighAccuracy: true,
            timeout: 5000
        });
    }
    else {
        alert("Geolocation is not supported");
    }
}
function showPosition(position) {
    let text="Latitude: "+
        position.coords.latitude +
        "<br>Longitude: " +
        position.coords.longitude;
    document.getElementById("location").innerHTML=text;
}
function handleLocationError(error) {
    if(error.code === error.PERMISSION_DENIED) {
        alert("Location permission denied.");
    }
    else if(error.code === error.TIMEOUT) {
        alert("Location request timed out.");
    }
    else {
        alert("Unable to retrieve location.");
    }
}
function registerEvent(eventName) {
    let el = document.getElementById("eventType");
    if(el) el.value=eventName;
    showFee();
    document.getElementById("EventRegistration").scrollIntoView({behavior: "smooth"});
}