const upperChars = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];

const lowerChars = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];

const numberChars = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

const symbolChars = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[)","}","]",",","|",":",";","<",">",".","?",
"/"];

const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordLengthEl = document.getElementById("password-length-el");
let passwordLength = 8;
passwordLengthEl.textContent = passwordLength;

function decreasePasswordLength() {
    if (passwordLength > 1) {
        passwordLength--;
        passwordLengthEl.textContent = passwordLength;
    }
}

function increasePasswordLength() {
    passwordLength++;
    passwordLengthEl.textContent = passwordLength;
}

function setPasswordLength(length) {
    passwordLength = length;
    passwordLengthEl.textContent = passwordLength;
}  

let uppercase = true;
let lowercase = true;
let numbers = true;
let symbols = true;
let uppercaseBtn = document.getElementById("uppercase-btn");
let lowercaseBtn = document.getElementById("lowercase-btn");
let numbersBtn = document.getElementById("numbers-btn");
let symbolsBtn = document.getElementById("symbols-btn");

function toggleUppercase() {
    uppercase = !uppercase;
    uppercaseBtn.classList.toggle("btn-active");
}

function toggleLowercase() {
    lowercase = !lowercase;
    lowercaseBtn.classList.toggle("btn-active");
}

function toggleNumbers() {
    numbers = !numbers;
    numbersBtn.classList.toggle("btn-active");
}

function toggleSymbols() {
    symbols = !symbols;
    symbolsBtn.classList.toggle("btn-active");
}

let password1 = "Password1";
let password2 = "Password2";
let password1El = document.getElementById("password1-el");
let password2El = document.getElementById("password2-el");
password1El.textContent = password1;
password2El.textContent = password2;

async function copyPassword1() {
  try {
    await navigator.clipboard.writeText(password1);
    console.log("Password1 copied to clipboard:", password1);
  } catch (err) {
    console.error("Password1 could not be copied to clipboard:", err);
  }
}

async function copyPassword2() {
  try {
    await navigator.clipboard.writeText(password2);
    console.log("Password2 copied to clipboard:", password2);
  } catch (err) {
    console.error("Password2 could not be copied to clipboard:", err);
  }
}

function generatePasswords() {
    password1 = generatePassword();
    password2 = generatePassword();
    password1El.textContent = password1;
    password2El.textContent = password2;
}

function generatePassword() {
    let password = "";
    let availableChars = [];
    
    if (uppercase) {
        availableChars = availableChars.concat(upperChars);
    }
    if (lowercase) {
        availableChars = availableChars.concat(lowerChars);
    }
    if (numbers) {
        availableChars = availableChars.concat(numberChars);
    }
    if (symbols) {
        availableChars = availableChars.concat(symbolChars);
    }

    if (availableChars.length < 1) return "";

    for (let i = 0; i < passwordLength; i++) {
        let randomIndex = Math.floor(Math.random() * availableChars.length);
        password += availableChars[randomIndex];
    }

    return password;
}
