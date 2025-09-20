// ch=31-34 DATE METHODS
// 1)
var date = new Date();
document.write(date);

// 2)

var monthArr = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", " December"];
var month = new Date();
document.write("<br><br>Current Month : ", monthArr[month.getMonth()]);

// 3)
var daysArr = ["Sun", "Mon", "tue", "wed", "thu", "fri", "sat"];
document.write("<br><br>Today is ", daysArr[date.getDay()], "<br><br>");

// 4)

var today = new Date().getDay();

if (today === 6 || today === 0) {
    document.write("It’s Fun day");
} else {
    document.write("It's a weekday.");
};

// 5)

var date = new Date().getDate();
if (currentDate < 16) {
    document.write("First fifteen days of the month");
} else {
    document.write("Last days of the month");
};

// 6)

var currentDate = new Date();

var millSecond = currentDate.getTime();
var minutes = millSecond / (1000 * 60);

document.write("<br><br>Current Date : ", currentDate, "<br>Millsecond since  Jan. 1, 1970 : ",
    millSecond, "<br> minutes since Jan. 1, 1970 : ", minutes);

// 7)

var now = new Date().getHours();
if (now < 12) {
    document.write("<br><br>Its AM");
} else {
    document.write("<br><br>Its PM");
};

// 8)
var laterDate = new Date("31 dec 2020");
document.write("<br><br>", laterDate);

// 9)

var ramadanStartDate = new Date("2015-06-18").getTime();
var currentDate = new Date().getTime();
var timeDifference = currentDate - ramadanStartDate;
var daysPassed = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

document.write(daysPassed, "days have passed since 1st Ramadan 2015");

// 10)

var beginningOf2015 = new Date('2015-01-01T00:00:00Z');
var millisecondsTo2015 = beginningOf2015.getTime();
var secondsElapsed = millisecondsTo2015 / 1000;

document.write("<br><br>On reference date", beginningOf2015, " , ", secondsElapsed, " seconds passed since beginning of 2015")

// 11)

var currentHours=new Date();
document.write("<br><br>Current date : ",currentHours);
var subhours=currentHours.getHours()-1;
document.write("<br>1 hours ago, it was : ",subhours);

// 12)

var currentYear=new Date();
var currentY=currentYear.getFullYear();
var yearMines=currentY-100;
var sub100=currentYear.setFullYear(yearMines);

document.write("<br><br>Current date : ",currentYear,"<br>100 Years back, it was ",sub100);

// 13)

var currentYear = new Date().getFullYear();
var ageString = +prompt("Please enter your age:");
document.write("Your age is : ",ageString)
if ( ageString > 0) {
 var birthYear = currentYear - ageString;
 document.write( "<br><br>Your birth year is : " + birthYear);
} else {
document.write("<br>Invalid age entered. Please enter a positive number.");
 }

//  14)

var customerName="ABC Customer";
var numberUnit=410;
var chargesUnit=16;
var  Netamount=numberUnit*chargesUnit;
var  latePaymentSurcharge =350;
var grossAmount=Netamount+latePaymentSurcharge;

var monthArr = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", " December"];
var month = new Date();

document.write("<br><br><h2>K-Electric bill</h2><p> Customer Name : ",customerName,
    "</p><p>Month : ", monthArr[month.getMonth()],"<p>Number of units  : ",numberUnit,
    "</p><p> Charges per unit : ",chargesUnit,"</p><p>Net Amount Payable (within Due Date) : "
    ,Netamount,"</p><p>Late Payment Surcharge : ",latePaymentSurcharge,
    "</p><p> Gross Amount Payable (after Due Date) : ",grossAmount,"</p>");

// ch=35 FUNCTION

// 1)
function date() {
    var date = new Date();
document.write(date);
};
date();

// 2)

function greets() {
    var firstN=prompt("Enter first name");
    var lastN=prompt("Enter last name");
    var combine=firstN+lastN;
    alert("Hello ! ",combine);
};
greets();

// 3)

function sum() {
    var num1=+prompt("Enter first number for sum");
    var num2=+prompt("Enter second number for sum");
    alert(num1+num2);
};
sum();

// END