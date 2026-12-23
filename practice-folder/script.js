const name = "Byrnes";
const title = "Mr."
console.log(title + name);
const numberOfFollowers = "5520";
console.log("followers:" + numberOfFollowers);
const label = "posts:" + "103";
console.log(label);
const private = 5;
const public = 323;
const total = private + public;
console.log("total public followers:" + total);
console.log(5+13);
console.log(5===13);
console.log(5!==13);
const result=1!==2;
console.log(result);
console.log(50<50);
const a = 1 <= 2;
console.log(a);
const min = 5;
const max = 7;
const b = min <= max;
console.log(b);
let isBatteryOn = true;
let isSwitchOn = true;
let c = (isBatteryOn && isSwitchOn);
console.log(c);
let isBatteryOff = true;
let isSwitchOff = false;
let d = (isBatteryOff || isSwitchOff)
console.log(d);
console.log("100"+1);
if (true) {
    console.log("Correct,");
    console.log("Very good!");
}
const greet = false;
if (greet) {
    console.log("Hello");
}
let condition = false;
if (condition) {
    console.log("1");
} else {
    console.log("2");
}
let number = 21;
if (number === 1) 
    {console.log("it's 1!");
} else {
    console.log("it's not 1!");
}
let hour = 22;
if (hour < 12) {
    console.log("Good Morning!");
} else if (hour < 17) {
    console.log("Good Afternoon!");
} else if (hour > 21) {
    console.log("Good Night!");
}
function greetUser() {
    document.getElementById("greeting").innerHTML = "Hello!";
}
    function show0(btn) {
    btn.textContent = "0";
}
function NukesLaunched(btn) {
    btn.textContent = "Nukes Launched!";
}
greetUser();
function publish() {
    const el = document.querySelector("#prompt");
    el.innerHTML = "Website Published!";
}
