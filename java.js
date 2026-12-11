// task 1
var userName = prompt("Enter your Username")
if (userName==="admin"){
     var password = prompt("Password:");

  if (password === "password123") {
    document.write("Login successful");
}else {
    document.write("Incorrect password");
  }
} else {
  document.write("Incorrect username");
}
// task 2
var marks = Number(prompt("Enter Your Marks"))
if ( marks >= 90 ){
    document.write("Grade A+")
}else if (marks >= 75) {
  var stream = prompt("Stream enter karein (Science/Arts):");

  if (stream === "Science") {
    document.write("Grade: A");
  } else if (stream === "Arts") {
    document.write("Grade: B");
  } else {
    document.write("Invalid stream");
  }
}else if ( marks >= 50 ){
    document.write("Grade C")

}else{
    document.write("FAIL")
}
// task 3
var userInput = prompt("Enter Your Pin")
if (userInput == 1234){
 document.write("Option 1: Withdraw money <br>");
  document.write("Option 2: Check balance <br>");
  document.write("Option 3: Exit");
} else {
  document.write("Incorrect pin");
}
// task 4
var age=prompt("What is you age ?")
if ( age > 18){
    document.write("You can enter with permission ")
}else {
  var permission = prompt("Kya permission hai? (yes/no):");

  if (permission === "yes") {
    document.write("You can enter with permission");
  } else {
    document.write("You cannot enter");
  }
}
// task 5
var daysLate = Number(prompt("Kitne din late hai?"));

if (daysLate > 7) {
  var fine = daysLate * 10;
  var member = prompt("Kya premium member hai? (yes/no):");

  if (member === "yes") {
    fine = fine / 2;
    document.write("Premium member fine: Rs " + fine);
  } else {
    document.write("Total fine: Rs " + fine);
  }
} else {
  document.write("No fine");
}
// task 6
var option = Number(prompt("Menu:\n1. Order food\n2. View account\n3. Exit\n\nOption select karein:"));

if (option === 1) {
  document.write("Sub-option 1: Pizza <br>");
  document.write("Sub-option 2: Burger");
} else if (option === 2) {
  document.write("Sub-option 1: View balance <br>");
  document.write("Sub-option 2: View transactions");
} else if (option === 3) {
  document.write("Exit");
} else {
  document.write("Invalid option");
}
