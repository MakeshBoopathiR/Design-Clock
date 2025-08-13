var card = document.getElementById('card');
var message = document.getElementById('message');
var hourHand = document.getElementById('hour-hand');
var minuteHand = document.getElementById('minute-hand');
var secondHand = document.getElementById('second-hand');

card.addEventListener('mouseover', function(){
    card.style.background = "radial-gradient(circle at center,pink)";
    message.innerHTML = "You Hovered";
});
card.addEventListener('mouseout', function(){
    card.style.background = "radial-gradient(circle at center, blue)";
    message.innerHTML = "You Hovered out";
});
card.addEventListener('click', function(){
    card.style.background = "radial-gradient(circle at center, orange)";
    message.innerHTML = "You clicked me!";
});

function updateclock() {
    var date = new Date();
    var hours = date.getHours();
    var mins = date.getMinutes();
    var secs = date.getSeconds();
    var ms = date.getMilliseconds();

    document.getElementById('clock').innerHTML =
        hours.toString().padStart(2, '0') + ":" +
        mins.toString().padStart(2, '0') + ":" +
        secs.toString().padStart(2, '0');

    var hourDeg = (hours % 12) * 30 + (mins / 60) * 30 + (secs / 3600) * 30;
    var minuteDeg = (mins + secs / 60) * 6;
    var secondDeg = (secs + ms / 1000) * 6;

    hourHand.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
    minuteHand.style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
    secondHand.style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
}

setInterval(updateclock, 20);
updateclock();
