/* TODO:
    1. Do not modify the main HTML content.  
    
    2. Create a for loop that does the following:
        A. Loop through the numbers 1 to 10.
        B. Choose a random number between 1 and 10, to be used to display the multiplication facts of that number. 
        C. Use string operations to construct an output message in this format: 2 x 1 = 2. Assuming the random number is 2. 
        D. Use the div whose id is 'blackboard' to display the constucted message.  
*/
const blackboard = document.getElementById('blackboard');
const randomNum = Math.floor(Math.random() * 10) + 1;

let output = "";

for (let i = 1; i <= 10; i++) {
     let message = randomNum + " x " + i + " = " + (randomNum * i);
     output = output + message + "<br>";
}

blackboard.innerHTML = output;


