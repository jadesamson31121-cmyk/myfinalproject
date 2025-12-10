/* ===============================
   EVENT FILTER
=============================== */
function filterEvents(category) {
    const cards = document.querySelectorAll('.event-card');

    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

/* ===============================
   FEEDBACK FORM VALIDATION
=============================== */
function submitFeedback(event) {
    event.preventDefault();

    const name = document.getElementById('fname').value;
    const email = document.getElementById('email').value;

    if (!name || !email) {
        alert("Please fill all required fields.");
        return;
    }

    alert("Thank you for your feedback!");
    event.target.reset();
}

/* ===============================
   Slide images function
=============================== */
var myIndex = 0;
    carousel();

function carousel() {
    var i;
    var x = document.getElementsByClassName("mySlides");
    for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";  
    }
    myIndex++;
    if (myIndex > x.length) {myIndex = 1}    
    x[myIndex-1].style.display = "block";  
    setTimeout(carousel, 2000); // Change image every 2 seconds
}