//Q1
alert("Welcome")
//Q2
var name="Muhammad Anus"
alert(name)
//Q3
var num1=3
var num2=2
var newnumber=num1+num2
alert(newnumber)
//Q4
// legal Variables
var name="Muhammad Anus"
var Fathername="Irsahd Ali Khan"
var age=16
var course="Modern Web And Development"
var duration="One Year"
// Illegal variables
// var "name"=Muhammad Anus
// var Father name=Irshad Ali Khan
// var 1age=16 
// var course&=Modern Web And Development
// var Dura-tion="One Year"
//Q5
var num=7+3
alert(num)
var num=17-2
alert(num)
var num=4*5
alert(num)
var num=50/2
alert(num)
//Q6A
//Module operators
var enter_number = +prompt("Enter a number")
if(enter_number%2 === 0){
    alert("NUMBER IS EVEN , CONGRATES!")

}
else{
    alert("GIVEN NUMBER IS ODD")
}
//Q6b (INCRIMENT AND DECRIMENT)
var INCRIMENT_num = 64
alert(++INCRIMENT_num) 
alert(INCRIMENT_num++) 
alert(INCRIMENT_num)
alert(--INCRIMENT_num)
alert(INCRIMENT_num--)
alert(INCRIMENT_num)
//Q7
var Firstname="Anus"
var Lastname="Khan"
alert(Firstname + Lastname)
//Q8
var Favouritecolour= prompt("Enter Your Favourite Colour")
alert(Favouritecolour)
//Q9
var num=+prompt("Enter a number")
if(num>10){
    alert("True")
}
// Q10 - Comparasion operators
var number1=5
var number2="5"
if(number1==number2){// Explaination ;(==) is used to compare two numbers or strings  but it does not compare the class of variable.
    console.log('number are same')
}
if(number1===number2){// Explaination ;(===) is used to compare two numbers or strings  and it compare the class of variable. which gives accurate results
        console.log('number are same')

}
else{
            console.log('number are not same')

}

//Q11
var percentage=+prompt("Enter your percentage")
if(percentage >= 80){
    alert("Congrats Your grade is A")
}
else if (percentage>=60){
    alert(" Your grade is B")
}
else if (percentage >=40){
 alert("Your grade is c")
}
else {
    alert("You are Failed")
}