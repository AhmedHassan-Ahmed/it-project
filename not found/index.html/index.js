document.addEventListener('DOMContentLoaded', function() {
    alert("Page not found. The site is under development.");
    
    const countdownMessage = document.createElement('div');
    countdownMessage.classList.add("counter");
    document.body.appendChild(countdownMessage);
    let secondsLeft = 5;
    countdownMessage.textContent = `Redirecting to homepage in ${secondsLeft} seconds...`;

    const intervalId = setInterval( function() {
        secondsLeft--;
        if (secondsLeft > 0) {
            countdownMessage.textContent = `Redirecting to homepage in ${secondsLeft} seconds...`;
        } else {
            clearInterval(intervalId);
            countdownMessage.textContent = 'Redirecting now...';
            window.location.href = '../../project/index.html';
        }
    }, 1000);
});
