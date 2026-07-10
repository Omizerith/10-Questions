// JavaScript source code
let User_Awnser = 0;


function Yes() {
    console.log("External JavaScript function ran!");
    alert("Yes was selected + 1 point");

    // Navigate to the new HTML page
    window.location = "question2.html";
    User_Awnser == 0;
}

function No() {
    console.log("Exturnal JavaScript funtion run!");
    alert("No was selected + 0 points");

    window.location = "question2.html"
    User_Awnser == 1;
}

function Back() {
    window.location = "question1.html"
}