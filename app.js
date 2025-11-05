// Chapter 1

// Question 1
// alert("Muhammad Aaraiz")
// alert("Muhammad Nazim")
// alert("muhammadaaraiz@gmail.com")
// alert("03373166341")
// alert("Aaraiz@124")


// Question 2
// alert("You're learning JavaScript!")

// Question 3
// alert("Wellcome to my Web-page ")

// Chapter 2

// Question 1
// var userFirstName = "Muhammad"

// Question 2
// var lastname;
// lastname = "Aaraiz";

// Question 3
// var teamName = "The Champions";
// alert(teamName);

// Question 4
// var bestMan = "Charlie";
// bestMan = "John"

// Chapter 3

// Question 1
// var caseQty

// Question 2
// caseQty = 144

// Question 3
// var num = 9 + caseQty

// Question 4
// var totalsum
// totalsum = 2 + 4

// Question 5
// var productToltal = 200
// var shippingCharge = 20
// var orderTotal = productToltal + shippingCharge

// Qustion 6
// var num = 5
// num = num + 20


// VARIABLE NAMES: LEGAL & ILLEGAL

// Question 1
// var firstName, age, city;

// Question 2
// document.writeln("<h2>Rules for naming JS variables</h2>")
// var firstName;
// var user_age;
// var totalAmount1;
// var $price;
// var _userID;

// var 1user;
// var user-name;
// var const;
// var first name;
// var @total;

// Question 3
// var numbers = "numbers"
// var $ = "$"
// var _ = "_"
// var letter = "letter"
// var sensitive = "sensitive"
// var keywords = "keywords"
// document.writeln("Variable names can only contain, " + numbers + ", " + $ + ", " + "  and" + _ + " For example: $my_1stVariable<br>");
// document.writeln("Variables must begin with a " + letter + ", " + $ + "  or " + _ + " .For example: $name, _name or name <br> ");
// document.writeln("Variable names are case " + sensitive + " <br>");
// document.writeln("Variable names should not be JS " + keywords + ".");


// MATH EXPRESSIONS

// Question 1
// var num1 = 10;
// var num2 = 5;
// var sum = num1 + num2
// document.writeln(" Sum of " + num1 + " and " + num2 + " is " + sum );


// Question 2
// var difference = num1 - num2;
// document.writeln(" Difference of " + num1 + " and " + num2 + " is " + difference);

// var product = num1 * num2;
// document.writeln(" Product of " + num1 + " and " + num2 + " is " + product);

// var division = num1 / num2;
// document.writeln(" Product of " + num1 + " and " + num2 + " is " + division);

// var remainder = num1 % num2;
// document.writeln(" reminder of " + num1 + " and " + num2 + " is " + remainder);


// Question 3
// Declaration
// var num;
// document.writeln("Value after variable declaration is " + num + "<br>");

// Initialization
// num = 10
// document.writeln("Initial value: " + num + "<br>");

// Incrementation
// num++
// document.writeln("Value after increment is: " + num + "<br>");

// Addition
// num = num + 5;
// document.writeln("Value after addition is: " + num + "<br>");

// Decrement
// num--
// document.writeln("Value after decrement is: " + num + "<br>");

// Remainder
// var remainder = num % 5;
// document.writeln("The remainder is: " + remainder + "<br>");


// Question 4

// var ticketPrice = 600;
// var totalCost = ticketPrice * 5
// document.writeln("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR.");

// Question 5
// var number = 5;
// document.writeln("Table of  " + number + "<br><br>")

// for (var i = 1; i <= 10; i++) {
//     document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
// }

// Question 6
// var celsius = 25;
// var fahrenheit = (celsius * 9 / 5) + 32;
// document.writeln(celsius + "°C is " + fahrenheit + "°F<br>")
// var fahrenheitTemp = 70;
// var celsiusConverted = (fahrenheitTemp - 32) * 5 / 9;
// document.writeln(fahrenheitTemp + "°F is " + celsiusConverted + "°C<br>")


// Question 7
// var priceItem1 = 650;
// var priceItem2 = 100;
// var quantityItem1 = 3;
// var quantityItem2 = 7;
// var shippingCharges = 100;

// var totalCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;

// document.writeln("<h3>Shopping Cart Summary</h3>");
// document.writeln("Price of item 1 is " + priceItem1 + " <br>");
// document.writeln("Quantity of item 1 is " + quantityItem1 + "<br>");
// document.writeln("Price of item 2 is " + priceItem2 + " <br>");
// document.writeln("Quantity of item 2 is " + quantityItem2 + "<br>");
// document.writeln("Shipping Charges " + shippingCharges + " <br><br>");
// document.writeln("Total cost of your order is " + totalCost);


// Question 8
// var totalMarks = 980;
// var marksObtained = 804;
// var percentage = (marksObtained / totalMarks) * 100;
// document.writeln("<h1>Mark Sheet</h1>")
// document.writeln("Total marks: " + totalMarks + "<br>");
// document.writeln("Marks obtained: " + marksObtained + "<br>");
// document.writeln("Percentage: " + percentage + "%" + "<br>");


// Question 9
// var usdToPkr = 104.80;
// var riyalToPkr = 28;

// var totalDollars = 10;
// var totalRiyals = 25;
// var totalPkr = (usdToPkr * 10) + (riyalToPkr * totalRiyals)
// document.writeln("<h1>Currency in PKR</h1>")
// document.writeln("Total Currency in PKR: " + totalPkr)



// Question 10
// var num = 10;
// var result = ((num + 5) * 10 / 2)
// document.writeln("Initial number: " + num + "<br>")
// document.writeln("Result after arithmetic operations: " + result)


// Question 11
// var currentYear = 2025;
// var birthYear = 2007;
// var currentAge1 = currentYear - birthYear;
// var currentAge2 = currentAge1 - 1;

// document.writeln("<h1>Age Calculator</h1>")
// document.writeln("Current Year: " + currentYear, "<br>");
// document.writeln("Birth Year: " + birthYear, "<br>");
// document.writeln("They are either " + currentAge2, " or " + currentAge1);


// Question 12
// var radius = 20;
// var pivalue = 3.142;
// var circumference = 2 * pivalue * radius;
// var area = pivalue * radius * radius;

// document.writeln("<h1>The Geometrizer</h1>");
// document.writeln("Radius of a circle: " + radius + "<br>");
// document.writeln("The circumference is: " + circumference + "<br>");
// document.writeln("The area is: " + area);


// Question 13
// var favouriteSnack = "chocolate chip ";
// var currentAge = 15;
// var maximumAge = 65;
// var amountPerDay = 3;
// var yearsRemaining = maximumAge - currentAge;
// var totalSnacks = yearsRemaining * amountPerDay;


// document.writeln("<h1>The Lifetime Supply Calculator </h1>" + "<br><br>");
// document.writeln("Favourite Snack: " + favouriteSnack + "<br>");
// document.writeln("Current age: " + currentAge + "<br>");
// document.writeln("Estimated Maximum Age: " + maximumAge + "<br>");
// document.writeln("Amount of snacks per day: " + amountPerDay + "<br>");
// document.writeln("You will need " + totalSnacks + " " + favouriteSnack + " to last you until the ripe old age " + maximumAge);



// MATH EXPRESSIONS
// Question 1

// var initialValue = 10;
// document.writeln("Result:<br>")
// document.writeln("The value of a is : " + initialValue + "<br><br>")

// initialValue++
// document.writeln("The value of ++a is : " + initialValue + "<br>")
// document.writeln("Now the value of a is : " + initialValue + "<br><br>")

// document.writeln("The value of a++ is : " + initialValue + "<br>")
// initialValue++
// document.writeln("Now the value of a is : " + initialValue + "<br><br>")

// initialValue--
// document.writeln("The value of --a is : " + initialValue + "<br>")
// document.writeln("Now the value of a is : " + initialValue + "<br><br>")

// document.writeln("The value of a-- is : " + initialValue + "<br>")
// initialValue--
// document.writeln("Now the value of a is : " + initialValue + "<br><br>")



// Question 2

// var a = 2, b = 1;
// var result
// document.writeln("a is " + a + "<br> b is " + b);
// --a;
// document.writeln("<br> a is " + a + "<br> b is " + b);
// --a, --b;
// document.writeln("<br> a is " + a + "<br> b is " + b);
// --a - --b + ++b;
// document.writeln("<br> a is " + a + "<br> b is " + b);
// result = --a - --b + ++b + b--;
// document.writeln("<br> a is " + a + "<br> b is " + b);
// document.writeln("<br>result is " + result)



// Question 3
// var userName = prompt("Enter your name:");
// alert("Hello, " + userName + "!");


// Question 4
// var num = prompt("Enter a number to display its multiplication table:", "5");
// num = Number(num);

// if (!num) {
//     num = 5;
// }

// document.writeln("<h3>Multiplication Table of " + num + "</h3>");
// for (var i = 1; i <= 10; i++) {
//     document.writeln(num + " x " + i + " = " + (num * i) + "<br>");
// }


// Question 5
// var subject1 = prompt("Enter name of first subject:");
// var subject2 = prompt("Enter name of second subject:");
// var subject3 = prompt("Enter name of third subject:");

// var totalMarksPerSubject = 100;

// var marks1 = +prompt("Enter obtained marks for " + subject1 + ":");
// var marks2 = +prompt("Enter obtained marks for " + subject2 + ":");
// var marks3 = +prompt("Enter obtained marks for " + subject3 + ":");

// var totalMarks = totalMarksPerSubject * 3;
// var obtainedMarks = marks1 + marks2 + marks3;
// var percentage = (obtainedMarks / totalMarks) * 100;

// document.writeln("<table border='1' cellpadding = '8' > ");
// document.writeln("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
// document.writeln("<tr><td>" + subject1 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks1 + "</td><td>" + ((marks1 / totalMarksPerSubject) * 100).toFixed(2) + "%</td></tr>");
// document.writeln("<tr><td>" + subject2 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks2 + "</td><td>" + ((marks2 / totalMarksPerSubject) * 100).toFixed(2) + "%</td></tr>");
// document.writeln("<tr><td>" + subject3 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks3 + "</td><td>" + ((marks3 / totalMarksPerSubject) * 100).toFixed(2) + "%</td></tr>");
// document.writeln("<tr><th colspan='2'>" + totalMarks + "</th><td>" + obtainedMarks + "</td><th>" + percentage.toFixed(2) + "%</th></tr>");
// document.writeln("</table>");