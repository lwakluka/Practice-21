// A counting game with an increment and decrement button

// let count = 0;

// const value = document.getElementById('value');
// const btns = document.querySelectorAll('.btn');
// btns.forEach(function(btn) {
//     btn.addEventListener('click', function(e) {
//         const styles = e.currentTarget.classList;
//         if (styles.contains('decrease')) {
//             count--;
//         }
//         else if (styles.contains('increase')) {
//             count++;
//         }
//         else {
//             count = 0;
//         }
//         value.textContent = count;
//         if (count > 0) {
//             value.style.color = 'green';
//         }
//         else if (count < 0) {
//             value.style.color = 'red';
//         }
//         else {
//             value.style.color = '#222';
//         }
//     });
// });

const countDisplay = document.getElementById('countDisplay');
const decreaseButton = document.getElementById('decreaseButton');
const increaseButton = document.getElementById('increaseButton')
const message = document.getElementById('message');

let count = 0;
// displayCount.innerText = count;

decreaseButton.addEventListener('click', () => {
    count--;
    countDisplay.innerText = count;
    if (count === -10) {
        alert('Too bad! You reached -10!');
        message.innerText = 'You Lose.';
        count = 0; // Reset count
        countDisplay.innerText = count;
    }

// Special message for halfway point
if (count === -5) {
    message.innerText = 'Not good!';
} else if (count === -8){
    message.innerText = 'Turn around!';
}

});

increaseButton.addEventListener('click', () => {
    count++;
    countDisplay.innerText = count;
    if (count === 10) {
        alert('Congratulations! You reached 10!');
        message.innerText = 'You win.';
        count = 0; // Reset count
        countDisplay.innerText = count;
    }

// Special message for halfway point
if (count === 5) {
    message.innerText = 'Halfway there!';
} else if (count === 8){
    message.innerText = 'Almost there!';
}

});
