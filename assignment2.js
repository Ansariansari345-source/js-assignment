// PART 1 //TASK 20
// var firstName = ["asad","bilal"];
// var lastName = ["zaeem","hamza"];
// for(var i = 0; i < firstName.length; i++){
//     for(var j = 0; j < lastName.length; j++){
//         console.log(firstName[i] + " " + lastName[j]);
//     }
// }

// //TASK 21
// var city = prompt("Enter your city name:");
// console.log(city);
// var upperCase = city.toUpperCase();
// var lowerCase = city.toLowerCase();
// console.log(upperCase);
// console.log(lowerCase);

// //TASK 22
// var language = "javascript";
// console.log(language.length);
// console.log(language.slice (0,4));

// //TASK 23
// var sentence = "I am learning javascript";
// console.log(sentence);
// var result = sentence.indexOf("javascript");
// console.log(result);
// if(result !== -1){
//     console.log("Word found");
// }
// else{
//     console.log("Not found");
// }

// //TASk 24 
// var city = "islamabad";
// console.log(city);
// console.log(city.charAt(0));
// console.log(city.charAt(2));
// console.log(city.charAt(4));
// console.log(city.charAt(8));

// //TASK 25
// var sentence = "This is a bad day. Bad weather too.";
// var change = sentence.replace("bad", "good");
// console.log(change);
// var again = sentence.replaceAll("bad", "good");
// console.log(again);

// // Chapter (20–25)
// var abc = prompt("What is your name?");
// var cleanAbc = abc.trim();
// console.log(cleanAbc);
// var upperCase = cleanAbc.toLowerCase();
// console.log(upperCase);
// var xyz = upperCase.charAt(0);
// console.log(xyz);
// var hy = xyz.toUpperCase();
// console.log(hy);
// var upperCase1 = upperCase.slice(1);
// console.log(upperCase1);
// var finalName = hy + upperCase1;
// console.log(finalName);
// var cleanName = finalName.replaceAll("spam","***");
// console.log(cleanName);

// PART 2 // TASK 26
// var num1 = 4.6;
// var num2 = 4.2;
// var num3 = -2.5;
// console.log(Math.round(num1));
// console.log(Math.floor(num1));
// console.log(Math.ceil(num1));
// console.log(Math.round(num2));
// console.log(Math.ceil(num2));
// console.log(Math.floor(num2));
// console.log(Math.round(num3));
// console.log(Math.ceil(num3));
// console.log(Math.floor(num3));
 
// //TASK 27
// var diceName = Math.floor(Math.random() * 6) + 1;   
// console.log(diceName);
// var otp = Math.floor(Math.random() * 100) + 1;   
// console.log(otp);

// //TASK 28
// var num1 = parseInt("45");
// var num2 = parseFloat("19.99");
// var num3 = num1 + num2;
// console.log(num3);

// //TASK 29
// var num = Number("120");
// console.log(num);
// console.log(typeof num);

// var str = (120).toString();
// console.log(str);
// console.log(typeof str);

// //TASK 30
// var price = 123.45678;
// console.log(price);
// console.log(price.toFixed(2));

// //Chapter (26 - 30)
// var price = Number(prompt("Enter item price:"));
// var quantity = Number(prompt("Enter quantity:"));
// console.log(price);
// console.log(quantity);
// var subTotal = price * quantity;
// console.log(subTotal);
// var discount = subTotal * 10 / 100;
// console.log(discount);
// var afterDiscount = subTotal - discount;
// console.log(afterDiscount);
// var tax = afterDiscount * 5 / 100;
// console.log(tax);
// var total = afterDiscount + tax;
// console.log(total);
// console.log(total.toFixed(2));
// var coupon = Math.floor(Math.random() * 10) + 1;
// console.log(coupon);

// PART 3 // TASK 31
// var date = new Date();
// console.log(date);

// //TASK 32
// var date = new Date();
// console.log(date);
// console.log(date.getFullYear());
// console.log(date.getMonth());
// console.log(date.getDay());
// console.log(date.getHours());
// console.log(date.getMinutes());

// // TASK 33
// var abc = new Date("December 25, 2026");
// console.log(abc);
// console.log(abc.getTime());

// // TASK 34
// var date = new Date("December 25, 2026");
// date.setFullYear(2027);
// console.log(date);

// // Chapter (31 - 34)
// var month = prompt("Enter the month:");
// var day = prompt("Enter the day:");
// console.log(month);
// console.log(day);
// month = Number(month);
// day = Number(day);
// var date = new Date();
// console.log(date);
// var year = date.getFullYear();
// console.log(year);
// var eventDate = new Date(year, month - 1, day);
// console.log(eventDate);
// var formattedYear = eventDate.getFullYear();
// console.log(formattedYear);
// var formattedMonth = eventDate.getMonth() + 1;
// console.log(formattedMonth);
// var formattedDay = eventDate.getDate();
// console.log(formattedDay);
// console.log("Event Date: " + formattedYear + "-" + formattedMonth + "-" + formattedDay);

//PART 4 //TASK 35
// function welcome(){
//     console.log("Welcome to Javascript");
// }
// welcome();

// //TASK 36
// function calculateArea(width, height){
//     var area = width * height;
//     console.log(area);
// }
// calculateArea(5 , 10);

// //TASK 37
// function applyDiscount(price, discountPercent) {
//     var discount = price * discountPercent / 100;
//     var finalPrice = price - discount;
//     return finalPrice;
// }
// var result = applyDiscount(100, 5);
// console.log(result);

// //TASK 38
//var city = "Karachi";
// function showCity(){
//        var country = "Pakistan";
//        console.log(city);
//        console.log(country);
// }
// showCity();

// //TASK 39
// var grade = "A";

// switch(grade) {
//     case "A":
//         console.log("Excellent");
//         break;

//     case "B":
//         console.log("Good");
//         break;

//     case "C":
//         console.log("Average");
//         break; 
// }

// //TASK 40
// var grade = "A";

// switch(grade) {
//     case "A":
//         console.log("Excellent");
//         break;

//     case "B":
//         console.log("Good");
//         break;

//     case "C":
//         console.log("Average");
//         break;

//     default:
//     console.log("Invalid Grade");    
// }

// // Chapter (35 - 40)
// Student Marks
// var studentName = prompt("Enter student name:");
// var marks1 = Number(prompt("Enter subject 1 marks:"));
// var marks2 = Number(prompt("Enter subject 2 marks:"));
// var marks3 = Number(prompt("Enter subject 3 marks:"));

// // Function to calculate total marks
// function calculateTotal(m1, m2, m3) {
//     return m1 + m2 + m3;
// }

// // Function to calculate percentage
// function calculatePercentage(total) {
//     return total / 300 * 100;
// }

// // Calculate result
// var total = calculateTotal(marks1, marks2, marks3);
// var percentage = calculatePercentage(total);

// // Display result
// console.log("Student Name: " + studentName);
// console.log("Total Marks: " + total);
// console.log("Percentage: " + percentage + "%");

// // Grade using switch
// var grade;

// if (percentage >= 80) {
//     grade = "A";
// }
// else if (percentage >= 70) {
//     grade = "B";
// }
// else if (percentage >= 60) {
//     grade = "C";
// }
// else {
//     grade = "F";
// }

// switch (grade) {
//     case "A":
//         console.log("Grade: A - Excellent");
//         break;

//     case "B":
//         console.log("Grade: B - Good");
//         break;

//     case "C":
//         console.log("Grade: C - Average");
//         break;

//     case "F":
//         console.log("Grade: F - Fail");
//         break;

//     default:
//         console.log("Invalid Grade");
// }