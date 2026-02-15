// words vs keywords
// jiska koi matlab hai js mein wo keyword hai jinse kuch hota hai baki sab words hai 
// let used when we want to have changing values matlab tab use karte hain jab value aage jaake badalni hai 

// const used when we want a constant value 

// var , let , const line by line comparison 
// var es5 ka part hai purana ho chuka hai 
// var username = "Harsh";
// // future mein jab bhi zarurat padegi toh isko access kar sakte hain 
// // a=12;
// // var a;
// // var a = 12;
// // let a;
// // let a = 12;
// // const a = 12;
// // const a; it will give error


// // DECLARATION AND INITIALISATION 
// // var a; //declare karna
// // var a = 12; //declare and initialise
// // var mein ek problem hai 
// // jab bhi variable var se banate hain toh wo apne aap ko ek window mein add karta hai
// // ye hamesha function scoped hota hai 
// // aap firse declare kar sakte ho same name se and error nhi aayega 
// var a = 12;
// var a = 13;

// // let use karne pe error aayega console pe check karo var pe error nhi aayega par const pe aayega 
// // hume hamesha let use karna hai kyuki it will protect you from interesting errors jo aa sakte hain 
// // error aayega chahe value alag kyu na ho 
// // let a = 12;
// // let a = 13;

// // const tab likhte hain jab value kabhi badal hi nhi sakte jab confirm hai ki nhi badlegi
// const discount = 12;
// // const dulha = "lab";
// // const dulhan = "laby"; // nhi badlegi value 

// let dulha = "lab";
// let dulhan = "laby"; //toh inki value badal sakti hu 
// // on console 
// // dulha = "haramzada"
// // 'haramzada'
// // dulha + "weds "+ dulhan
// // 'haramzadaweds laby'
// // dulha + "weds" + dulhan
// // 'haramzadawedslaby'

// // var function scoped hote hain 
// function abcd(){
//     if(true){

//         // usually kisii bhi language mein agar if ke andar var banao toh sirf uss if statement ke andar use kar sakte hain 
//         var a =12;
//         // but kyuki function scoped hai toh hum poore function mein kahin bhi use kar sakte hain 
//         // thats another problem 
//     }
// }


// // SCOPE
// // (global, block , functional)

// // global matlab khule mein jo create kiya ho jo poore code mein kahin bhi use kar sakte hain 
// // eg. 
// var a= 12;
// // ye kisi bhi curly braces {} ke andar nhi hai 

// {
// var b = 13;
// }
// // isse kehte hain block 
// // agar var ke alava kuch bhi use karte toh wo block scoped hota lekin var function scoped hai toh usko block ke bahr bhi access kar sakte hain 
// // ye lekin kisi function ke andr nhi hai 
// // jab hum 
// var a= 12;
// // likhte hain toh wo 
// // hamara pura code ek function ke andar jaata hai baadme 
// // toh var jo hai wo function scoped hota hai 
// // jab ye code chalega toh ye ek function ke andar jayega jo js karti hai 
// {
//     let a = 12;
// }
// // let block scoped hota hai toh wo scope ki puri respect karega 
// // agar variable let se banaya hai toh jis bhi block mein banaoge ussi block mein use  ho sakta hai 

// // function abcd(){
// //     if(true){
// //         var c = 12;
// //     }
// // } //ye variable iss poore parent function mein accessible hai kyuki func scoped hai 


// // function abcd(){
// //     let a = 12;
// // } //jin braces ke andar let banaya unke andar use ho sakta hai 


// // function abcd(){
// //     if(true){
// //         let c = 12;
// //     } //ab ye let sirf in if wale braces ke andar use ho sakta hai 
// // }

// // global scope : poore code mein access kar sakte hain 
// // functional scope : function ke andar 
// // block scoped: jahan curly braces uske andar 


// // REASSIGNMENT , REDECLARATION 

// var a = 12;
// a = 32;//reassign 

// var a = 233; //redeclaration possible with var 

// let b = 12;
// b = 32;
// let b = 23; //this will give error, redeclaration not possible with let 
 

// // TEMPORAL DEAD ZONE
// // TDZ : utna area jitne mein js ko pta toh hai ki variable exist karta hai par wo aapko value nhi de sakta 

// console.log(a);
// // ye chahe kisi bhi language mein ho error ayega kyuki hum value pehle maang rhe hain aur define baadme karhe hain



// let a = 12; //variable banne ke upar ka jitna zone hai wo uss variable ka temporal dead zone hai isme hum a variable ko access nhi kar sakte 
// // ye let aur const mein hota hai but var mein nhi 

// // var is gopi bahu jo bhi kaho kar legi 
// console.log(a);

// var a = 12; //error nhi aake ek undefined value milegi kyuki yahan pe variable naam ka concept hoist hojata hai 


// // HOISTING IMPACT PER TYPE
// // hoisting -> ek variable ko jab js mein banate  hain to wo variable do hisso mein toot jata hai and uska declare part upar chala jata hai and uska initialization part neeche reh jata hai 
// // eg.
// var a = 12; //ye line aise tootegi 
// var a = undefined;
// a=12;


// console.log(a);

// var a = 12; //jab ye karte hain toh error isliye nhi aata kyuki ye value variable banne se pehle access kaise ho rhi hai kyuki jab variable bana tab wo do hisso mein bat gya aur ar a = undefined; pehle hi top pe chala gya toh isliye undefined btata hai 

// // hoisting teeno mein hoti hai let const var 
// let a = undefined;

// console.log(a);

// a = 12;
// // let aisa kehta hai ki wo tabtak access nhi kar sakte jab tak initialize nhi hua ho 
// // kyuki do hisso mein jab toota toh decloaration upar chala gya and isliye error mein ye likhta hai ki before initialization nhi access kar sakta 


// // var -> hoist -> undefined (value set hoti hai undefined )
// // let -> hoist -> x(value set nhi hoti )
// // const -> hoist -> x (value set nhi hoti )


// // var mein undefined dega aur let mein uss variable ka temporal dead zone activate hojayega 
// let age = undefined;
// console.log(age);
// age = 12;
// // reference error: cannot access before init

// var x = 1;//global
// {
//     var x= 2;//global
// }
// console.log(x);

// // dono hi global scope ke andar aagye kyuki function nhi bana aur 2 ne 1 ko override kardiya hence o/p 2


// let a = 10;//block scope //global
// {
//     let a = 20;
//     console.log("inside:",a); //agar value block mein nhi hoti toh bahr dhundte but hai toh andar wala hi lenge 
// }
// console.log("outside:",a);

// // o/p 20 
// //     10


// // COMMON CONFUSION
// // why var leaks outside block but let doesnt

// if(true){
//     var a=1;
//     let b = 2;
// }
// console.log(a); // sahi o/p 1
//  console.log(b); //galat, reference error because block scoped 
// //  var if for ki respect ni karta par let curly braces ki respect karta hai 

// // WHY CONST ALLOWS CHANGING OBJECT PROPERTIES 

// // isme ek const create kiya jo ek object hold karta hai 
// const person = {name:"Harsh"};
// person.name = "Sharma";//allowed 
// person = {}; // not allowed 
// const ye kehta hai ki aap = ke aage new value nhi daal sakte but wo ye kabhi nhi kehta ki aap value ko update nhi kar sakte wo ye kehta hai ki  reassign nhi kar sakte 
// 2nd line mein sirrf update kiya hai 
// agar ek object ke andar property ki value change karhe ho toh that is updation which is allowed
// agar aapko chahiye ki object ki property change na ho paye toh  Object.freeze ka use kar sakte hain its a separate topic 


// READ ABOUT OBJECT.FREEZE
// In JavaScript, Object.freeze() is a static method that freezes an object, making it immutable. When an object is frozen, the following actions are prevented:
// Adding new properties: New properties cannot be added to the object.
// Removing existing properties: Existing properties cannot be deleted from the object.
// Changing property values: The values of existing properties cannot be modified.
// Changing property attributes: The enumerability, configurability, or writability of existing properties cannot be altered. 
// Re-assigning the prototype: The object's prototype cannot be changed.

// DATATYPES + TYPE SYSTEM
// mainly 2 types primitives and references 
// primitives wo hote hain jinme koi bracket nhi hai eg. null, 12(string number )
// with brackets [1,2] like arrays 
// primitivrs ko directly copy kar sakte hain and references ko nhi kar sakte 

// primitives-> aisi saari values jinko copy karne par tumhe ek real copy mil jaye
// string , number, boolean, null, undefined, symbol, bigint

// references -> inko copy  karne par real copy nhi milegi par aapko reference milega parent ka 
// arrays , objects, functions
// [] {} ()

// aap chahe kuch bhi banalo fall inhi do categories mein karega jaise male female and others mein hi fall karega koi insaan chahe kala ho gora ho specially abled ho 

// let a = 12; //ye 12 jo value hai ye dono mein se hi kisi mein fall karegi , it is a number so primitive 
// let b = a;
// a ki value copy maarli b mein 
// ab a ki value bhi 12 aur b ki value bhi 12 
// BUT TWIST a ke pass apna khudka 12 hai b ke pass apna jaise main ayushi dusri bhi koi ayushi hi hai lekin main apni mummy ki ayushi hu wo apni ki 
// a ke 12 mein jo changes honge wo a ke 12 mein honge b ke mein nhi  

// a= a+2; //ab a ki value 14 hogyi b abhi bhi 12 hai  

// ab arrays banake dekhte hain ki directly copy ho skata hai ki nhi 

// let a = [1,2,3];
// let b = a; //ye real copy nhi banayega ye parent ki reference lega matlab a ki hi value lega copy nhi 
// isme koi change toh a mein bhi a mein koi change toh isme bhi 
// tumne apni gadi thokdi toh meri bhi thuk gyi 
// a keh rha hai ki meri value aaj se tumhari value bhi hai 
// b se koi value hatayi toh a se bhi hat gyi 
// stringbanate hain 
// '' - single quotes 
// "" - double quotes
// `` - backticks 
// ye teen tareeke hain strings banane ke
// in quotes ke andar wrapped data ko strings kehte hain 

// 12-number 
// 12.3 number

// booleans - true and false
// let a = true;
// let b = false;

// null - ka matlab hai aapne jaanbujhke koi value nhi di 
// eg. 5 students mein se 1 select karna hai aapne abhi tak ek bhi nhi kiya hai 
// let selectedstudents = null;

//undefined -  ka matlab ki aapne ek variable banaya aur usse value nahi di to jo value by default mili wo hai undefined  
// eg. let a;


// symbol -> unique immutable value
// future mein hum koi libraries use karenge ab is case mein un libraries mein kai baar kuch fields hoti hai jinse similar hum bhi bana dete hain aur galti se hmari banai hui fields uss library ki original fields change kar deta hai 


// maanlete hain humne ek library banayi hai jisme humne ek field daaldi model jiski value harsh hai 
// let sheryjs = {
//     uid : 12,
//     model: "harsh"
//     // uid 
// }
// sheryjs.uid = 1; //ab ye humne change kardi value jo ki already library mein thi toh override kardi 
// ab meri hi library mein kahin maine uid ko use kiya hoga jo value 12 expect karhi hogi lekin aapne change kardi 

// let u1 = Symbol("uid") //u1 hold karta hai ek symbol ussi tareeke se ek aur copy banaya exact u2 naam ka 
// let u2 = Symbol("uid")
// phir bhi ye dono alag alag symbols hain unique hain 

// let obj = {
//     uid = 1,
//     name : "harsh",
//     age: 12,
//     email:"test@test.com"
// }
// aise ho sakta hai ki aap ek uid apni khudki banao par library mein already ho toh hum override hone ka risk nhi le sakte 
// obj.uid= 12;

// let u3 = Symbol("uid");
// obj[u3] = "001"; //toh isse uski uid change nhi hui hai hamari khudki ek uid add hogyi hai value ke saath 

// BIGINT
// Number.MAX_SAFE_INTEGER
// 9007199254740991 
// this is the biggest value you can take in a variable 
// isse badi value loge toh precision problems aayegi 
// isse bada data lene ke liye we have bigint


//  let a = 9007199254740991n;
//  a+ 12n
// 9007199254741003n




// arrays , objects and functions 
// bracket dikhet hi samajh jana ki reference value hai

// let a = [1,2,3];
// let b = a;
// // agar aapne copy kiya toh reference pass hojayega 

// b.pop();
// ab b mein koi bhi cahnge kiya toh wo a mein bhi hoga 
// b
// (2) [1, 2]
// a
// (2) [1, 2]


// object banaya
// let a = {
//  name: "harsh"
// };
// let b = a;
// b.name = "harshita";
// // o/p
// b
// {name: 'harshita'}
// a
// {name: 'harshita'}



// DYNAMIC TYPING 
// js mein static typing nhi hai aur yahan par  hai dynamic typing jiska matlab hai aap data ko change kar sakte ho kyuki yahan pe dynamic data types hain 
// eg baki languages mein 
// int a = 12;
// a = true;

// js mein it is possible kyuki hum var let ka use karhe hain aur hume datatype btane ki koi zarurat nhi hoti hum kehte hai ki maanlo is variable ki value 12 hai toh baadme jaake true bhi kar sakte hain  
// let a = 12;
// a = true;
// a = "harsh";
// a = [];
// a = null;
// a = undefined;
// it is possible 
// now you can change the value on the go 
// but static typing is better because you always know that int hi hai value 

// dynamic mein 12000 line ke code mein galti se true kardi a ki value toh koi dikkat nhi hogi baadme kahin error aayega jo btayega nhi ki a ko integer hona hai thats the problem


// typeof quirks (eg. typeof null === 'object')
// har value ka type hum check kar sakte hain 
// typeof 12 
// 'number'
// typeof null // ye bhi quirk hai 
// 'object'
// typeof NaN // not a number 
// 'number'

// [] ===[] 
// false
// NaN === NaN
// false
// .1 + .4
// 0.5
// .1+.2
// 0.30000000000000004

// there are tons of issues like these in js called quirks 



//TYPE COERCION (== vs ===)
// Truthy vs falsy values 

// type coercion -> concept jismein aapka ek type automatically convert hojayega 

// "5" + 1 // ye hum kar nhi sakte possible 
// but in js it is possible
// js can convert one of these types into the other type and do the calculation

//  "5" + 1 
// '51'

//  + waise maths men sirf add karta hai but programming mein + do kaam karta hai addition and concatenation jodta hai
// js ne 1 ko string banadiya  

// string ko number kyu nhi banaya 
// kyuki jab bhi operand matlab operator ke side mein left aur right mein , agar ek bhi operand string hoga toh js ye maanke chalti hai ki concat karana hai na ki add 

// "5" - 1
// 4

// ye kyu hua kyuki + sign ke do kaam hai - sign ka toh ek hi kaam hai subtract karna isliye string int mein convert hogyi 



// TRUTHY VS FALSY VALUES 

// jab js banayi gyi toh unhe pta tha ki tum bht bure insaan ho 
// tum kahin par true false ki jagah kuch bhi likh sakte ho 

// if(12){
//     // ab 12 na toh true hai na false hai
// }

// // toh js ne khud har value ko true aur false mein tod rakha hai 
// // 0 ,false , "" , null,  undefined,  NaN, document.all ye sab va;ues false se denote hoti hai ya falsy hoti hain 

// if(null){
//     // ab ye value falsy hai kyuki null ka nature falsy hai 
// }
// // iske alava baki sab truthy hai 

// if(-1){
//     // ye truthy hai ye true mein convert hogi 
// }
// if(12){

// }


 // PREDICT THE RESULT 
// true + false //1 + 0 
// 1
// null + 1 // 0 + 1
// 1
// 5 + "5" //concat 
// '55'
// !!undefined //true nature btaeyga jo ki false hai 
// false


// COMMON QUESTIONS / CONFUSIONS

// 1) Why NaN is a number 
// typeof NaN === 'number' // true 
// ans ) jab bhi hum NaN likhte hain toh js usse ek failed number operation ki tarah treat karta hai 
// eg. 2 * "harsh" it is a failed mathematicall numerical  operation 
// toh wo result mein NaN deta hai jo ki number form mein hota hai kyuki wo tha ya induce ek number se hi hoke aaya hai numerical calc se hi 

// 2) undefined aur null mein kya farak ahi 
// let x;
// console.log(x); //undefined
// just like garbage value before we assign a value to variable , aisa variable jisko humne value nhi di hai 
// undefined default value hai lekin null hum khud assign karte hain jabtak hamari value humne decide nhi ki hai 
// null hum manually provide karte hain to prove ki abhi value selected nhi hai baadme hojayegi 
// eg. jabtak atm mein maine card insert nhi kiya tabtak wo  user null tha jab kardiya toh mera naam assign hogya 

// let y = null;
// console.log(y); //null 


// 3) //  "5" + 1 
// '51'

//  + waise maths men sirf add karta hai but programming mein + do kaam karta hai addition and concatenation jodta hai
// js ne 1 ko string banadiya  

// string ko number kyu nhi banaya 
// kyuki jab bhi operand matlab operator ke side mein left aur right mein , agar ek bhi operand string hoga toh js ye maanke chalti hai ki concat karana hai na ki add 

// "5" - 1
// 4

// ye kyu hua kyuki + sign ke do kaam hai - sign ka toh ek hi kaam hai subtract karna isliye string int mein convert hogyi 





//OPERATORS
// + - * / % **
// = == ===
// < > <= >= ! != !== !!
// && ||
// ?:

// arithmetic , comparison, logical, assignment , unary , ternary 

// arithmetic 
// + - * / % **

// comparison
// = //value daalna , assignment operator 
// == //not strict comparison
// === //strict comparison 
// < > <= >= ! != 
// !== strict 
 
// 12 == 13 //false
// 12 == "12" //true ye true dedega jabki dono ke datatypes alag hain
// 12 === "12" //false
// 12 !== "12" //true

// //assignment 
// let a = 12;
// a+=3;
// a-=11;
// a*=2;
// a/=2;
// a%=3;

// logical
// && || !

// && mein dono tru hona zaruri hai 
// || mein koi bhi ek true toh ans true 

//  ! kya karta hai ulta karta hai phir !12 dega false phir ek aur ! lagane se waaps paltegi that is true degi toh do baar paltaane se hume true nature pta chal jata hai 
// !!12 hume 12 ka true nature btadega 


// UNARY OPERATOR
// jo single value pe apply ho 
// + - ! typeof ++ --

// + "5"
// 5
// jo string number mein convert ho sakti hai jaise "10" number mein convert ho sakta hai toh uske aage + laga ke kar sakte hain 
// ab jaise koi char wali string ko convert karne ki koshish ki toh wo nan dega 
// +"Harsh"
// NaN

// negate karna ho toh aage - lagado kisi bhi number ke 

//  ! bhi single value ke saath hi kaam karta hai 

// typeof ke aage jo bhi likhoge typeof uska type btadega

// ++ value ko badhata hai 
// pehle ka matlab value ko turant badhake print karo 
// let a = 12;
// undefined
// ++a 
// 13
//pre increment pehle increase phir print 
// a++ 
// 13
//agli baar increase kar dena jab bhi kabhi a mile 
// a
// 14


// TERNARY OPERATOR
// ?:
// condition ? true hui ka code : false hui ka code 
// 12> 13 ? console.log("true"): console.log("false");


// typeof , instanceof
// typeof null
// 'object'
// typeof []
// 'object'
// typeof NaN
// 'number'
// let a = [];
// undefined
// typeof a 
// 'object' 
// these are some quirks of js 
// but we can use instanceof jisse pta chalta hai kya ye vanshaj hai kisika kya iss identity se janam liya hua hai 

// a instanceof Array
// true
// a instanceof Object
// true

// let b = {}
// undefined
// b instanceof Object
// true
// b instanceof Array
// false
// kyuki b ek object banaya tha 

// IMP 
// instanceof hamesha reference values ke saath kaam karta hai primitives ke saath nhi 
// let a = 12;
// undefined
// a instanceof Number
// false


// [] {} and function() refernce values hain toh instanceof hamesha inke saath kaam karta hai aur typeof primitives ke saath

// PRACTISE QUES 

// 1)
// let x = 10;
// let y = 20;
// if(x>5 && y < 25){
//     console.log("A");

// }
// else{
//     console.log("B")
// }
// op -> A


// 2)
// let isadmin = true;

// let isloggedin = false;

// if(isadmin || isloggedin){ console.log("access granted");
// } 
// else{ console.log("access denied");}
// op-> access granted 



// let temp = 35;
// if(!(temp< 30)){
//     console.log("Hot");
// }
// else{
//     console.log("Pleasant ");
// }
// op -> hot 

// 3)
// let score = 78;
// let grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C": "Fail";
// console.log(grade);

// o/p -> B


// let points = 20;
// let status = points > 100? "gold":points>50? "silver" : "bronze";
// console.log(status);

// op-> bronze


// let loggedin = true;
// let hastoken = false;
// let access = loggedin && hastoken ? "allow" : "Deny";
// console.log(access);
// o/p deny


// let a = 5;
// a++; yahan toh 5 hi hoga but agli baar 6 hoga 
// console.log(a);
// o/p 6



// let x = 3;
// let y = x++;
// console.log(x,y);

// pehle x 3 hi hoga toh y is 3 and baadme ++ toh x now is 4 toh 
// o/p 4,3


// COMMON CONFUSION
// !! -> truthiness
// js mein har value ya toh true hoti hai ya false in nature 

// post and pre increment 
// eg. let i = 1;
// console.log(++i);//2
// console.log(i++);// 2 (but i is now 3)



// CONTROL FLOW STATEMENTS 

// if else else if 
// switch case 
// early return pattern 

// if(65)
    // chahe koi true ya false mein convert hone wali cheez nhi hai toh phir truthy aur falsy chalega

// if(loggedin && admin){
// // dono hai toh 
// }
// else if(loggedin){
// // sirf loggedin hai 
// }
// else{
// // nhi hai kuch bhi toh 
// }

// switch hamesha accept karta hai ek value aur andar hote hain cases 
// yahan par value 3 hai toh case 3 chalega uske andar jo bhi code hai 
// switch(3){
//     case 1:
//         break;
//     case 2:
//         break;
//     case 3:
//         console.log("heyeye");
//         break;
//     default:            

// }
// agar break nhi lagaya toh saare cases chal jayenge 



// EARLY RETURN PATTERN 
// function getval(val){
//     if(val<25) return 'D';
//         else if(val<50) return 'C';
//         else if(val<75) return 'B';
//         else return 'A';

// }

// console.log(getval(89));


// write a function getgrade(score) that:
// takes a student makrs (0-100)
// returns the grade based on this logic :
// 90-100 A+
// 80-89 A
// 70-79 B
// 60-69 C
// 33-59 D
// 0-32 FAIL
// anything else invalid marks 

function getgrade(score){
    if(score>=90 && score <=100){
        return 'A+';
    }
    else if(score >80 && score <=89){
        return 'A';
    }
    else if(score >70 && score <=79){
        return 'B';
    }else if(score >60 && score <=69){
        return 'C';
    }
    else if(score >33 && score <=59){
        return 'D';
    }
     else if(score >0 && score <=32){
        return 'Fail';
    }
    else{
        return "invalid marks";
    }
    

}
console.log(getgrade(54));

































