// // SCOPE , EXECUTION CONTEXT, AND CLOSURES

// // scope - scope hai ki aap apne created variables aur functions kahan tak use kar sakte ho 
// // line 1 -- variable banaya isko kahan tak use kar sakte ho wo uska scope hai 

// function abcd(){
//     var a=12;
// }
// console.log(a);
// // cannot be used function ke bahr 

// // Scope - functional, global and block scope 

// // functional scope - can only be used inside a function
// // global - poore code mein kahin bhi use ho skati 
// // block scope - {} curly braces mein hi use ho sakti hai 
// function abcd(){
//     var a=12;
// }
// // can  only be used in parent function 

// var a = 12;
// // since it is not inside any function or curly braces it is global scoped 


// {
//     // sirf curly braces ho toh block scoped hai bina kisi function ke jaise if ya while mein toh wo block scoped z
// }



// // EXECUTION CONTEXT

// // js sabse pehle jaise hi aapka function dekhta hai sabse pehle js banata hai execution context 
// // ye ek process hai jo do different phases mein chalta hai 
// // memory phase and execution phase
// // memory phase saare variables ko memory allocate hoti hai 
// //  execution context ek hypothetical scenario hai jo function banne time apne aap ban jata hai 
// // ye abstract hai matlab usko chhoo nhi sakte dikhta nhi hsi chhupa hua hai 


// function abcd(){
//     var a = 12;
//     let b = 13;
//     let c = 14;

//     // ek dabba ban jata hai jiske andar hum saare variables aur sab kuch store bhi karte hain aur code bhi usime chalta hai 

// }



// // LEXICAL SCOPE VS DYNAMIC SCOPE
// // js mein lexical scoping hoti hai 
// // lexical scoping - ki aap kahan par physically available ho ya poori tareeke se depend karta hai ki aap available ho ye poori tareeke se depend karta hai ki aap kya access kar paaoge 
// // lexical ka matlab physically present 

// function abcd(){
//     let a = 12;
//     function defg(){

//     }
// }
// // a is physically present or available to be used in abcd poore abcd mein 

// // dynamic scoping -> kahan se call karehe ho uspe depend karega ki kya value milegi 

// let a = 12;
// function abcd(){
//     console.log(a);

// }
// function defg(){
//     let a = 13;
//     abcd();
// }
// defg();

// in lexical scoping wo defg ke andar jab abcd ko call karega toh pehle jayega abcd par phir dekhega uske andar a hai ki nhi phir globally dhundega 
//but in dynamic scoping it will take the value of a that was in defg 




// CLOSURES DEFINITION AND HOW VARIABLES ARE PRESERVED 

// closures hote hain functions jo kisi parent function ke andar ho aur andar wala function return horha ho and returning function use kare parent function ka koi variable 

// function abcd(){
//     let a = 12;
//     return function(){
//         console.log(a);
//     }
// }

// faayda nuksaan 
// private variables 
// global pollution 



// HOW VARIABLES ARE PRESERVED 

// function abcd(){
//     let a = 12;
//     return function(){
//         console.log(a);
//     }
// }
// let fnc = abcd();
// fnc();

// jab abcd chalaya 
// wo abcd mein gya 
// uske andar ek function return hua 
// ab uss function pe aagye jo a print karega 
// par jab andar wale function pe aaye tab abcd toh khatam hogya ab wo andar wala function chal rha hai 
// toh a ka bhi existence chala gya toh ye a 12 kaise print karha hai 
// jo bhio function jab khatam hota hai toh uske andar ke saare variabnles khatam hojate hain 

// let fnc = abcd(); iss line pe abcd was khatam 
// toh a undefined aana chaiye 
// but a print ho rha hai 


// ye sach hai ki fnc ke khatam hone pe aapka fnc aur uske vars khtm hojate hain , par jab bhi closures banta hai toh aapka fnc aur uske variables ka ek backlink bnaya jaata hai aur uska naam hota hai [[environment]]
// backlink matlab ek copy bana deta hai jisko wo kahin save jarta hai [[environment]] mein save larta hai 


// USE CASES 
// private counters, encapsulation 

// function countforme(){
//     let c= 0;
//     return function(){
//         c++;
//         console.log(c);

//     }
// }

// let fnc = countforme();
// fnc();
// fnc();
// fnc();

// let fnc2 = countforme();
// fnc2();
// fnc2();
// fnc2();
// fnc2();
// fnc2();
// fnc2();


// closures mein pehli baar chalane pe ek function milta hai 
// dusri baar chalane pe wo function chalta hai aur karyakram hote hue dikhta hai 

// on console
// 1
// 2
// 3
// 1
// 2
// 3
// 4
// 5
// 6

// parent function jab bhi banaoge ek naya c banega 
// returning function apne c ko yaad rakhega 




// ENCAPSULATION
// INNER LOGIC HCHUPA LENA 
// function clicklimiter(){
//     let click =0;
//     return function(){
       
//        if(click<5){
//         click++;
//         console.log(`clicked: ${click} times`);
//        }
//        else{
//         console.error("LIMIT EXCEEDED")
//        }

//     };
// }
// let fnc = clicklimiter();
// fnc();
// fnc();
// fnc();
// fnc();
// fnc();
// fnc();

// clicked: 1 times
// script.js:184 clicked: 2 times
// script.js:184 clicked: 3 times
// script.js:184 clicked: 4 times
// script.js:184 clicked: 5 times
// script.js:187  LIMIT EXCEEDED






// PRACTISE 

// // toaster 
// function createtoster(config){
//     return function(notification){

//         // let parent = document.createElement("div");

//         // kuch karega
//         let div = document.createElement("div");4
//         div.className = ` ${config.theme === "dark"? "bg-gray-800 text-white": "bg-gray-100 text-black"}  px-6 py-3 rounded shadow-lg pointer-events-none ${config.positionx === "right"? "right-10": "left-10"} ${config.positiony === "top"?"top-10":"bottom-10"}`;

//         div.textContent = notification;

//         // parent.appendChild(div);

//         document.body.appendChild(div);

//         setTimeout(()=> {
//             document.body.removeChild(div);
//         },config.duration * 1000);
//     }
// }

// let toaster =  createtoster({
//     positionx: "right",
//     positiony: "top",
//     theme: "dark",
//     duration: 3, 
// });

// toaster("this is a dummy notif"); 
// // toaster("some interesting notif"); 



function creatToaster(config){
    // ye config accept karega aur hum default configs set karhe hain 

    return function(str){
        let div = document.createElement("div");
        div.textContent = str;
        div.className =
  `inline-block ${config.theme === "dark"? "bg-gray-800 text-white": "bg-gray-100 text-black"}   px-6 py-3 rounded shadow-lg pointer-events-none `;

  document.querySelector(".parent").appendChild(div);   

  if (config.positionX !== "left" || positionY !== "top") {
//   document.querySelector(".parent").classList.add("fixed");

  document.querySelector(".parent").className +=
    `${config.positionX === "right" ? " right-5" : " left-5"} ${
      config.positionY === "bottom" ? " bottom-5" : " top-5"
    }`;
}

//   append karne ke 3 sec baad usse hatana hai 

  setTimeout(()=> {
    document.querySelector(".parent").removeChild(div);
  }, config.duration * 1000);



    }

}

 let toaster = creatToaster({
    positionX: "right",
    positionY: "top",
    theme: "dark",
    duration:3,
});

toaster("download done");
// ye ek string le rhz hai
setTimeout(()=> {
    toaster("Rupesh sent you a message");

    
},1500);

setTimeout(()=> {
    toaster("Harsh accepted your request");

    
},2000);

// First notification — immediately
// toaster("download done");

// 👉 Ye line turant run hoti hai, isliye first toast instantly show hota hai.

// 2️⃣ Second notification — 2 sec delay
// setTimeout(()=> {
//     toaster("Harsh accepted your request");
// },2000);

// 2000 = 2000 milliseconds = 2 seconds

// 👉 JavaScript bol raha hai:

// "2 seconds wait karo, phir toaster call karo."

// Isliye second notification 2 sec baad aa raha hai.

// ❓ “Saath mein kyu nahi aa raha?”

// Kyuki tumne explicitly delay diya hai.

// JavaScript exactly wahi karta hai jo tum bolte ho:

// 0 sec  → download done
// 2 sec  → Harsh accepted your request
// ✅ Agar dono saath mein chahiye

// Simply setTimeout hata do:

// toaster("download done");
// toaster("Harsh accepted your request");

// 👉 Dono instantly render ho jayenge.


