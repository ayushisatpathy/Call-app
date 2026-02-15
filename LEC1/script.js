// rock paper scizzor
// function rps(user,computer){
//     // if(user === "rock" && computer === "scissor") return "user";
//     // if(user === "scissor" && computer === "rock") return "computer";
//     // if(user === "paper" && computer === "rock") return "user";
//     // if(user === "rock" && computer === "paper") return "computer";
//     // if(user === "scissor" && computer === "paper") return "user";
//     // aise bht saari condition likhne ke wajay we can do this 

//     if(user === computer) return "draw";
//     // user ke jitne ki condn
//     if(user === "rock" && computer === "scissor") return "user";
//     if(user === "scissor" && computer === "paper") return "user";
//     if(user === "paper" && computer === "rock") return "user";

//     // baki ka kuch bhi hoga toh computer jeetega 
//     return "computer";


// }
// console.log(rps("rock", "rock"));


// COMMON CONFUSION 
// fallthrough in switch case 
// let x = 2;
// switch (x){
//     case 2:
//         console.log("two");
//         case 3:
//             console.log("three");

// }
// two, three (bug if case is missing)



// LOOPS
// aap jo chats karte ho wo bhi loops ki wajah se hai 
// yt chalate hain wo bhi 
// cheezon ko repeat karna loop hai 
// for while do-while foreach
// why not use for loop only
// because it might not be the best use case for every task 
// repetition ke tareeke 
// 1 1 1 1 1 1 //1 repeat horha hai and print bhi 
// 1 2 3 4 5 6 //print repeat horha hai 

// loop banane ke liye do tareeke ke scenarios hote hain 
// kaha se jana hai -> kahan tak jana hai -> kaise jana hai //FOR
1-50
// kaha se jana hai -> kab rukna hai -> kaise jana hai 
// jab ye na pta ho ki kab tak rukega ye nhi pta ki kitne tak jana hai jaise 50 tak jana hai par hume kab hamara hello milega pta ni 
//  maanlo hume tab tak chalna hai jabtak hello ni mil jaye ab kaunse number pe hello likha hai kya pta bas jab tak hello ni mil jata tab tak chalega loop
// 1-40 for
// 20-30 for
// hello na aajaye - while
// laal color ka ped - while

// for
// for(start; end;change){ }
// for(let i = 1; i<101;i++){
// console.log("huihui");
// //huihuihui repeatedlu chalega 
// }

// WHILE
// start
// while(end){
// // code
// change
// }

// let i = 1;
// while(i<32){
//     console.log(i);
//     i++;
// }

// // DO WHILE
// let i =1;
// do{
//     console.log(i);
//     i++;
// }
// while(i<20)
// // do ek baar zarur chalega chahe condition false ho 



// // BREAK
// // koi bhi loop rokne ke liye hum break use karte hain 
// for(let i = 1; i< 201;i++){
//     console.log(i);
//     if(i===32){
//         break;
//         // isse 32 pe loop ruk jayega 
//         // 32 print hone ke baad loop rukega 
//     }
// }
// // loop jo 200 tak chalna tha usse rokne ke liye 

// // CONTINUE
// for(let i = 1; i< 201;i++){
//     if(i===32){
//         continue;
//         // iska matlab hota hai agle bande pe chale jao 
//         // jaise hi 32 ilega continue ke aage ka code chalega nhi console wala aur seedha agle number pe jayega 


//     }
//     console.log(i);
// }


// QUESTIONS 

// 1)
// for(let i =1;i<=10;i++){
//     console.log(i);
// }

// // 2)
// let i = 10;
// while(i>0){
//     console.log(i);
//     i--;
// }

// 3)
// for(let i =1;i<=20;i++){
//     if(i%2===0){
//         console.log(i);
//     }
// }

// // 4)
// let i = 1;
// while(i<=15){
//     if(i%2===1){
//         console.log(i);
//     }
//     i++;
// }

// 5)
// for(let i =1;i<=10;i++){
//     // console.log(5*i);
//     // agar chahiye ki 5 * 1 = aisa likha aaye toh 
//     console.log(`5 * ${i} = ${5 * i}`);
// }

// 6)
// let sum = 0;
// for(let i = 1;i<=100;i++){
//     // sum = sum + something
//     sum = sum + i;
// }
// console.log(sum);


// 7)
// for(let i = 1;i<=50;i++){
//     if(i%3===0){
//         console.log(i);
//     }
// }

// 8) ask the user for a number and print whether each number from 1 to that number is even or odd 
// e.g. "1 is odd", "2 is even"

// let val = Number(prompt("give a number"));
// // humne user se prompt ke through number maanga usse ek variable mein store kardiya 
// for(let i = 1;i<=val;i++){
//     if(i%2===0){
//         console.log(` ${i} is even`);
//     }
//     else{
//         console.log(` ${i} is odd`);
//     }
// }

// 9) Count how many numbers between 1-100 are divisible by both 3  and 5.

// for(let i =1;i<=100;i++){
//     if(i%3===0 && i%5===0){
//         console.log(i);
//     }

// }


// 10) Stop at first multiple of 7
// write a loop from 1 - 100 that: prints each number stops completely when it finds the first number divisible by 7 

// for(let i = 1;i<=100;i++){
//     console.log(i);
//     if(i%7==0){
//         break;
//     }
// }

// 11) Skip multiples of 3 
// write a loop from 1 to 20 that skips numbers divisible by 3 
// prints all others 

// use continue 

// for(let i = 1;i<=20;i++){
//     if(i%3===0){
//         continue;
//     }
//     console.log(i);
// }


// 12) Print first 5 odd numbers only 
// write a loop from 1 to 100 
// that prints only 5 odd numbers then stops the loop 
// use both if, continue , and a counter +break;

// let count=0;
// for(let i = 1;i<=100;i++){
//     if(i%2===1){
//         console.log(i);
//         count++;
//     }
//     if(count===5){
//         break;
//     }
// }

// QUESTIONA FROM CHATGPT 

// let arr= [1,2,3,4,5];
// for(let i = 0;i<arr.length;i++){
//     console.log(arr[i]);
// }

// let naam = "Ayushi";
// for(let i = 0;i<naam.length;i++){
//     console.log(naam[i]);
// }


// Count digits of a number 

// let num = 12345;
// let count = 0;
// while(num>0){
//     count++;
//     num = Math.floor(num/10);
// }
// console.log("total digits : ", count);


// COMMON CONFUSIONS 

// for and while kab use karna hai 
// for jab pta ho kab rukna hai, start end aur change 
// while jab sirf ye pta ho ki kuch milne pe rukna hai 




// FUNCTIONS
// most important jiski wajah se hamara function modular banta hai 
// jab zarurat ho eg. jab button dabana ho tab button ka code mil jayega aur button dab jayega 
// kai baar code ko turant nhi chakana hota jab chahiye tab chala liya jab koi button dabayega 


// What why how 
// what is function 

// console.log("hey");
// agar code likhdiya toh wo turant chal jata hai 
// PROBLEM?
// agar maine 60 lines ka code likha jo robot ko chalwata ya nachwata hai 
// ab jaise hi code likha toh wo turant nachne lagega but you dont want that 
// hum chahte hain jab aakhri nut kasdein uske baad bhi robot still khada rhe aur jab button dabayein dance tabhi wo nache 
// // eg.
// console.log("dance");
// console.log("dance");
// console.log("dance");
// console.log("dance");
// console.log("dance");
// console.log("dance");
// // hume chahiye ki turant na chale 

// // toh hum ek function banayenge 
// function dance(){
// console.log("dance");
// console.log("dance");
// console.log("dance");
// console.log("dance");
// console.log("dance");
// console.log("dance");
// }
// // ab ye code tab tak nhi chalega jab tak hum bulayenge nhi 
// dance();

// EK aur use case hai functions ka ki hume jab multiple baar ek code ko use karna hai toh hum bas function call karke use kar sakte hain 
// eg. hume 12 baar dannce karana hota toh hume uss code ko do baar likhna padta 

// Function declaration 

// function likho phir uska naam bas digit se special character se ya let var ye sab keywords nhi use kar sakte 
// function lolo(){
//     console.log("happy new year");
// }
// function ke andar hai tab tak chalega nhi agar call nhi kiya toh 

// Function banane ke tareeke 
// let fnc = function(){
//     console.log("hey");
//     // function expression
// }
// fnc();

// function abcd(){
//     // function statement 
// }


// Fat arrow fnc
// let func = ()=>{
//  console.log("heyyyy");
// }
// humne fat arrow fnc ko ek variable mein save karliya 

// teen types 
// function abcd(){

// }
// let func = function(){

// }

// let abcde = ()=> {

// }



// // PARAMETERS AND ARGUMENTS
// function print(){
//     console.log("ghoda naachrha hai");
// }

// dance();
// dance();
// dance();
// dance();
// dance();

// ab merko chahiye ki har baar alag jaanwar naache
// toh sirf ghoda likh diya toh change nhi ho payega 

// lets try this 
// function dance(v1){
//     console.log( `${v1} naach rha hai`);
// }
// dance("ghoda");
// dance("hiran");
// dance("cheel");
// dance("kabutar");
// dance("lakadgagha");


// function add(v1,v2){
//  console.log(v1 + v2);
// }
// add(1,2);
// add(11,22);

// jab bhi hum function ka naam likhke bracket mein kuch accept karte hain usko parameter kehte hain v1 and v2 

// aur jiske aage function nhi hota aur real values bhejrhe hote hain wo arguments hote hain 



// DEFAULT , REST AND SPREAD PARAMETERS

// function add(v1,v2){
//  console.log(v1,v2);
// }
// add();
// humne jo variables banaye agar humne unko value nhi di toh kya hoga 
// values undefined aayegi error nhi aayega 

// o/p
// undefined undefined

// function add(v1,v2){
//  console.log(v1+v2);
// }
// add();
// ab values agar undefined hai toh dono add kaise honge toh v1 is undefined v2 is undefined aur unka calculation kiya toh hume koi number nhi milega thats why it returns 
// NaN

// ab aisa ho sakta hai ki humne toh value maangi thi par bande ne value nhi di toh galti hamari thodi hai 
// uss case mein kya karoge 
// default parameter daalenge
// function add(v1=0,v2=0){
//  console.log(v1+v2);
// }
// add();

// value bhejdi toh default ki jagah wo values jayengi 


// REST

// function abcd(...val){
//  console.log(val);
// }
// abcd(1,2,3,4,5,6,7,8,9,10);
// yahan pe ek array print hojayegi

//jab arguments kai saare ho toh hume utne hi parameter banane padenge, isse bachne ke liye we use rest 
// ... lagadete hain toh yhi rest hai and yhi SPREAD bhi hai 
// agar ... function ke parameter space mein laga to wo rest operator hai and agar wo arrays and objects mein lage toh wo spread hai 
// rest matlab bache hue 
// hum aisa bhi kar sakte hain ki kuch ko variable assign kardein aur baki val mein daaldein 
// function abcd(a,b,c,...val){
//  console.log(a,b,c,val);
// }
// abcd(1,2,3,4,5,6,7,8,9,10);

// spread hum arrays and objects ke time padhenge 



// RETURN VALUES AND EARLY RETURNS 
// return matlab jahan se aaye ho wahi daal denge

// return hamesha function ke andar se hi hoga 
// function abcd(){
//     return 12;
// }
// ab function jab bhi chalega wo 12 return karega 

// abhi function jab banaya tab wo chalega nhi line 25 ki wajah se wo chalega
















// // let val = abcd();
// // console.log(val);
// // ab humne 25vi line ki wajah se function chalaya aur iski wajah se hi hum jayenge function ko chalane phir hum function ki return ki hui value ko val mein daaldenge aur isse hum waaps 25vi line pe aagye jo ki return ka matlab tha 


// // eg.2
// function abcd(v){
//     return 12+v;
// }
// let val = abcd(23);
// console.log(val);

// // EARLY RETURN pehle dekh chuke hain if mein 




// // FIRST CLASS FUNCTIONS 
// // iska matlab hai ki hum functions ko values ki tarah treat kar sakte hain 
// // toh jahan jahan value likh sakte ho wahan wahan function bhi likh sakte ho 

// // eg.
// function abcd(val){

// }
// abcd(12);

// // hum argument mein ek function bhi bhej sakte hain 
// function abcd(val){
//   val();
// }
// abcd(function(){
//  console.log("hey");
// });
// // kya function ek value hai ? haan 
// // toh hum isko bhi as an argument bhej sakte hain 

// // FIRST CLASS FUNCTIONS ek concept hai ki jaise functions ko aap use karoge wo value ki tarah use ho sakte hain 


// // HIGH ORDER FUNCTIONS 
// // wo function hota hai jo return kare ek function ya phir accept kare ek function apne parameter mein 

// function abcd(val){
// //   ab yahan pe abcd ek hof hai kyuki wo apne parameter mein ek function ko accept karha hai 
// }
// abcd(function(){
//  console.log("hey");
// });


// // ab agar ye accept na karha hota toh?
// function abcd(){
//     return function(){
//         console.log("hey");
//     }
// }
// abcd()()


// // Step 1 — abcd ek normal function hai
// // function abcd() { ... }


// // Isme ek function likha hai jo return karta hai ek aur function.
// // Isliye abcd() kuch print nahi karta…
// // woh sirf ek function return karta hai.

// // ✅ Step 2 — abcd() ko call kiya
// // abcd()


// // Yeh call hone par return karta hai:

// // function(){
// //    console.log("hey");
// // }


// // Toh abcd() ka result = ek function

// // ✅ Step 3 — Return waale function ko bhi call kiya
// // abcd()()


// // Pehla () → abcd() ko call karta hai

// // Dusra () → us function ko call karta hai jo abcd() ne return kiya tha

// // Aur tab output milta hai:

// // hey





// // PURE VS IMPURE FUNCTIONS 

// // ek aisa function jo bahr ki value ko na badle ->pure
// let a = 12;
// function abcd(){
//     console.log("heyeye");
// }
// // aisa func jo bahr ki value ko badal de wo impure function 
// function hui(){
//     a++;
// }



// // CLOSURES (VERY MUCH ASKED IN INTERVIEWS)

// // closures-> ek function jo return kare ek aur function aur return hone wala funtion hamesha use karega parent function ka koi variable

// function abcd(){
//     let a = 12;
//     return function(){
//         console.log(a);

//     }
// }




// // LEXICAL SCOPING
// function abcd(){
//     let a = 12;
//     function defg(){
//         let b = 13;
//         function ghij(){
//             let c = 14;
//         }
//     }
// }
// function ke andar function ke andar function 
// ab a ko hum poore abcd mein kahin bhi access kar sakte hain 
// b ko humne defg ke andar banaya toh b ko hum defg poore mein matlab ghij mein bhi access kar sakte hain 
// aur c ko ghij ke bahr nhi access kar sakte 
// physical position pe based scope 




// IIFE (Immediately invoked function expressions)

// // function banao naam mat dena aur ek small bracket mein daaldo aur call kardo 
// (function(){
// console.log("heyeye");
// })();
// // immediately invoked matlab turant chalega , wo already call ho chuka hai 
// // iske andar jo bhi code likhoge wo immediately chal jayega 






// // KOISTING DIFFERENCES BETWEEN DECLARATION AND EXPRESSION 

// // hoisting-> ek variable ko likhne se pehle chala paa rhe ho 
// abcd();


// function abcd(){
//     console.log("hey");
// }

// // function banane se pehle call kardiya isse hum hoisting kehte hain baki languages mein allowed nhi hai but js mein chalta hai 
// // function statement ya function declaration mein hoisting work karti hai but expression mein nhi 


// // 
// abcd();


// let abcd = function(){
//     console.log("hey");
// }
// // function expression mein hoisting nhi ho sakti 



// //  QUESTIONS

// // 1) Whats the difference between function declaration and expression in terms of hoisting?

// // ans) function expression mein hoisting nhi ho sakti aur declaration mein ho sakti hai 
// // hoisting matlab pehle function call kardiya phir function banaya 


// // 2)kya log karega 

// greet();

// function greet(){
//     console.log("hello!");
// }
// // ans) yahann hoisting horhi hai aur hume hello! dekhne milega 


// // 3) Convert this function statement into an arrow function 

// function multiply(a,b){
//     return a*b;
// }
// // ans)
// let multiply = (a,b) => {
//     return a*b;
// };
// // function hatao variable banao aur arrow lagao bangya fat arrow function 


// // 4) identify parameters and arguments 

// function welcome(name){
//     console.log(name);
// }
// welcome("Harsh");
// // ans)
// // harsh is argument and name is parameter 


// // 5)
// // how many parameters does this function have and how many arguments are passed

// function demo(a,b,c){   
// }
// demo(1,2);
// // ans) 1 jayega a mein 2 jayega b mein and c is undefined 


// // 6) Predict output 

// function sayhi(name = "guest"){
//     console.log("hi", name);
// }
// sayhi();
// // ans) hi guest 


// // 7) what does ... operator mean in parameters?
//  function abcd(...val){
//    console.log(val);
//  }
//  abcd(1,2,3,4,5,6);
// //  it represents rest operator saari values val mein chali jayegi aur ye ek array hoga 


// // 8)
// // use rest parameter to accept any number of scores and return the total 

// function getscore(...scores){
//     let total = 0;
//     scores.forEach(function(val){
//         total = total + val;

//     });
//     return total;

// }
// console.log(getscore(10,12,14,18));



// // 9) Fix the function using early return 

// function checkage(age){
//     if(age<18){
//         console.log("too young");
//     }
//     else{
//         console.log("allowed");
//     }
// }

// // ans)
// function checkage(age){
//     if(age<18) return "too young";
//     return "allowed";
//     }
// //  checkage(23);
// console.log(checkage(23));


// // 10) Whats the return value of this function 
// function f(){
//     return;
// }
// f();
// // ans) aisa function jo kuch bhi return nhi karta hai return karega undefined


// // 11) What does it mean when we say "functions are first class citizens"?
// // ans) iska matlab hota hai ki aapke functions value ki tarah treat ho sakte hain 
// // aap unhe variables mein save kar sakte ho aur functions mein pass kar sakte ho 
// // aur aap unhe bilkul waise treat kar sakte ho jaise ek value ko karte ho 



// // 11) Can you assign a function to a variable and then call it show how?
// let a = function(){

// }
// a();

// // how do you call it you call the variable 


// // 12) Pass a function into another function and execute it inside 

// function abcd(val){
//     val();
// }
// abcd(function(){
//     console.log("hey");
// });

// // abcd call kiya toh pass hua function 
// // val ek function hai usko chalaya 
// // usko chalaya toh abcd ke andar jo function likha hai console log wala wo chalega 
// // aur console log hojayega 


// // 14) What is a high order function ?

// // ans) ek aisa function jo return kare ek aur function ya phir aisa function jo accept kare ek function as a parameter
// function abcd(){
//     return function(){

//     }
// } 

// function abcd(val){

// }
// abcd(function(){

// });



// // 15) Identify the higher order function 

// [1,2,3].map(function(x){
//     return x*2;
// });
// map ek hof hai 



// // 16) pure vs impure function 
// let total = 0;
// function addtotal(num){
//     total+=num;
// }
// yahan pe total ki va;ue function ke andar change horhi hai toh ye ek impure function hai 
// kyuki ye bahr ke variable ki value change karha hai 


// 17) convert the above function into a pure function 
// let total = 0;
// function addtotal(num){
//     let newtotal = total;
//     newtotal+=num;
// }
// isme hum andar ek variable banarhe hain aur uski value change karhe hain bahr wale variable ki value utni hi hai 
// humare function ke andar ka code kisi bhi bahr ki cheez ko change nhi karha hai 


// 18) What is a closure ? when is it created?

// ek aisa function jo return kare ek aur function aur bahr wali value ko use kare 
// function abcd(){
//     let val =0;
//     return function(){
//         console.log(val);
//     };
// }
// when is it created?
// ans) ye tab create hota hai jab ek function return karha ho ek new function ko and andar wala function bahr wale function ke kisi variable ki value ko use karha ho 


// 19) kya log karega 

// function outer(){
//     let count = 0;
//     return function(){
//         count++;
//         console.log(count);
//     };
// }
// const counter = outer();
// counter();
// counter();

// humne outer ko chalaya toh function mein gya outer naam ke 
// count naam ka variable banaya 
// return karha hai function matlab ye ek closure hai toh outer ke jagah pe ek function aayega 
// kyuki outer ne kya return kiya ek function 
// toh counter ek function hai 
// ab humne counter ko call kiya toh wo function chala 
//  jab wo function chala toh pehle count ki value thi 0 toh ab hogyi 1 
// and console log hogya 1 
// phir waaps counter ko call kiya toh count ki value thi 1 ab 2 hogyi aur 2 bhi print hogya 


// Step 1 — outer() function define
// function outer(){
//     let count = 0;


// Yahan ek variable bana:

// count = 0


// ⚠ Normally function ke andhar banne wale variables function khatam hone par delete ho jaate hain…
// but yahan nahi honge, kyunki closure work karega.

// ✅ Step 2 — outer() ek function wapas karta hai
// return function(){
//     count++;
//     console.log(count);
// };


// Yeh inner function count ko use karta hai.

// Toh ab:

// outer() higher order function hai

// jo ek function return kar raha hai

// ✅ Step 3 — outer() ko call kiya
// const counter = outer();


// Is line ke baad:

// outer() execute hua

// count = 0 bana

// ek inner function return hua

// aur wo inner function counter variable me store ho gaya

// Lekin sabse important point:

// ❗ count variable delete Nahi Hua

// Kyuki JavaScript ne dekha:

// “Inner function ko abhi bhi count chahiye”

// Isliye JS us environment ko memory me save kar leti hai.
// Isi saved environment ko hi Closure kehte hain.

// ✅ Step 4 — counter() call
// counter();


// inner function execute hua

// count++

// count = 1

// Print:

// 1

// ✅ Step 5 — phir se counter() call
// counter();


// ⚠ Important:
// Ye dobara outer() call nahi hai
// ye same inner function call ho raha hai
// jisme count already = 1 tha

// Ab:

// count++

// count = 2

// Print:

// 2

// 🎯 Closure Kya Hai? (Simple Hinglish)

// Closure =

// “Function + uske sath saved surrounding variables (memory me)”

// Jab bhi ek inner function apne parent function ke variable ko use karta hai,
// aur parent function execute ho chuka hota hai,
// tab bhi agar wo variable memory me bacha rehta hai,
// to usko closure kehte hain.

// 👀 Proof ki closure ho raha hai

// Try karo:

// const c1 = outer();
// c1(); // 1
// c1(); // 2

// const c2 = outer();
// c2(); // 1
// c2(); // 2


// Har counter apni alag memory maintain karega.
// Means each has its own private count 🎯

// ✅ Conclusion

// ✔ outer() ek function return karta hai
// ✔ inner function count use karta hai
// ✔ is wajah se JS count ko delete nahi karti
// ✔ har baar counter() call par count badhta hai
// ✔ Output:

// 1
// 2


// Agar chaho to next level me:

// real life use of closures (like private variables, debouncing, event listeners)

// interviews me asked closure questions

// aur practice problems
// sab samjha sakti hoon 😄

// const kyu likha hai counter mein 

// Bahut sahi doubt hai!
// const counter = outer(); me const kyun likhte hain? Yeh samjho simple Hinglish me 👇

// 🧠 Short Answer

// const isliye likha hai taaki:

// counter variable ko dobara kisi aur value se reassign na kar diya jaye

// ya galti se change na ho

// Lekin dhyaan rahe:
// 👉 const ka matlab yeh nahi ki andar ka count change nahi ho sakta
// count to phir bhi badhega because wo closure me hai.

// ⭐ Real Understanding

// Jab hum likhte hain:

// const counter = outer();


// outer() ek function return karta hai

// wo function counter me store ho jaata hai

// hum chaahte hain ki counter ab wahi rahe

// koi aake yeh na kar de:

// counter = 10;
// counter = "hello";
// counter = outer(); // phir se assign kar diya


// Isliye const safe option hai

// ⚠️ Important: const = variable fix, value nahi!

// Log yeh galti se sochte hain:

// “const ka matlab sab kuch fix ho gaya”

// Nahi!

// counter variable reassign nahi ho sakta

// par jo function return hua hai wo apna count change karta rahega
// kyunki wo closure me stored hai.

// Example:

// counter(); // 1
// counter(); // 2


// Yeh perfectly valid hai 👍

// 🔍 Agar let likh dete to?

// Technically yeh bhi kaam karta:

// let counter = outer();


// Bas difference yeh hota:

// ab tum accidentally counter = 50 bhi kar sakte ho

// jo hum nahi chahte

// So best practice = const 🚀

// ✅ Summary

// const → variable binding ko lock karta hai

// closure ke andar wali value (count) phir bhi change hoti hai

// safety + clarity ke liye const use karte hain







// // 20) Convert this normal function into IIFE
// function init(){
//     console.log("Initialized");
// }


// (function init(){
//     console.log("Initialized");
// })();


// 21) What is the use of IIFE? Name one real world use case.

// ans)  
// let shery = (function (){
//     let score =0;
//     return {
//         getscore: function (){
//             console.log(score);
//         },
//         setscore: function(val){
//           score = val;
//         },
//     };

// })();

// shery.getscore();
// script.js:1109 0
// undefined
// shery.setscore(20);
// undefined
// shery.getscore();
// script.js:1109 20
// undefined



// 21) What will be the output and why ?

// greet();

// var greet = function(){
// console.log("hi!");
// };
// o/p is hi!
// kyuki ye ek function statement hai 


