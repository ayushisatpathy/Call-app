// JO BHI ACTION AAP KAROGE USKE BADLE MEIN KUCH HO USKO EVENT LISTENER KEHTE HAIN 
// EVENTS AND EVENTS HANDLING 
// sabse important section 


// browser mein page par kuch bhi harkat karo event raise hojayega 
// jaise mouse move karna , right click karna , left click karna and all 
// kuch screen par ho aur aapko reaction dena ho to uss waqt aapko event handle karna aana chahiye 

// event matlab hota hai koi action hua 
// event listener ka matlab hai aapne koi action ka reaction diya 
// jaise click kardiya toh screen laal hogyi 


// maine ek h1 banaya apple ab mujhe uspe reaction chahiye ki jab main uspe double click karu toh wo laal hojaye 


// let h1 = document.querySelector("h1");

// // h1.addEventListener(event ka naam ,function jo chalega )

// h1.addEventListener("click",function(){
//     h1.style.color = "red";
// });

// isse ek click karne par apple ka color red hogya 


// lets change the paragraph 
// 1)select the paragraph 

// let p = document.querySelector("p");

// para pe click hoga aur usko green karna hai 

// p.addEventListener("click",function(){
//     p.style.color = "green";
// });



// para pe agar double click ho toh hume yellow color karna hai 

// let p = document.querySelector("p");
// p.addEventListener("dblclick",function(){
//     p.style.color = "yellow";
// });

// Element.addeventlistener("event name",function(){

// })




// REMOVING EVENTLISTENER 

// let p = document.querySelector("p");

// function dblclick(){
//     p.style.color = "yellow";
// }

// p.addEventListener("dblclick", dblclick); //humne function pass kardiya 

// p.removeEventListener("dblclick", dblclick);
    
    
    // humne mention kiya ki kaunsa function hatega
    // remove hone ke baad kya karna hai 
    // remove karne time wahi function pass karna hai jo aapne add karte time diya tha 




//COMMON EVENTS 

// CLICK
// let p = document.querySelector("p");
// p.addEventListener("click", function(){
//     p.style.color = "red";

// });



// INPUT

// agar main input mein kuch likhrha hu toh mujhe pta chale ki main kuch likhrha hu 

// let inp = document.querySelector("input");

// inp.addEventListener("input",function(){
//     console.log("typed");
// });

// jb maine type kiya name input mein 9 letters 
// 9events.js:93 typed console pe ye aaya 
// main kuch bhi type karu ya backspace karu wo as an action count hoga aur typed ka count badhta jayega 

// agar ye jaanna hai ki kya type hua 

// inp.addEventListener("input",function(a){
//     console.log(a);
// });

// jaise humne name ke andar h likha toh hamare data variable ke andar h aayega 
// isTrusted
// : 
// true
// bubbles
// : 
// true
// cancelBubble
// : 
// false
// cancelable
// : 
// false
// composed
// : 
// true
// currentTarget
// : 
// null
// data
// : 
// "h"
// dataTransfer
// : 
// null


// vaise hi a type karungi toh a aayega data mein chahe variable ka naam kuch bhi rakho data: mein dikhayega ki humne kya type kiya hai 



// let inp = document.querySelector("input");
// inp.addEventListener("input",function(dets){
//     // console.log(dets);
//     console.log(dets.data);
// });

// dets ek obejct hai jiske andar data naam ki field hai toh data mein h likha aayega agar h type kiya input mein 


// a
// events.js:141 y
// events.js:141 u
// events.js:141 s
// events.js:141 h
// events.js:141 i
// events.js:141 null
// events.js:141 null
// events.js:141 null
// events.js:141 null
// events.js:141 null
// events.js:141 null
// events.js:141 d
// events.js:141 f
// events.js:141 s
// events.js:141 null
// events.js:141 null
// maine ayushi daalke backspace kiya phir kuch enter kiya toh backspace karne pe null aata hai


// let inp = document.querySelector("input");
// inp.addEventListener("input",function(dets){
//     if(dets.data !== null){

//         console.log(dets.data);
//     }
// });
// ab backspace karne pe kuch print nhi hoga console pe 




// CHANGE EVENT 

// change event tab chalta hai jab aapka koi input select ya text area mein koi change aajaye 


// let sel = document.querySelector("select");
// select tag mein jab bhi koi change hoga

// sel.addEventListener("change",function(dets){
//     console.log(dets);
// });

// jaise hi hum koi option choose karenge toh console mein details aajayegi aur value mein hume dikhega ki kaunsa option choose kiya hai 
// target mein jaake 3 dots ke niche milega 
// value
// : 
// "samsung"


// ab hume value print karani hai 

// sel.addEventListener("change",function(dets){
//     console.log(dets.target.value);
// });


// hum jo select karenge target . value mein wo milega jo humne option ki value mein likha hoga wo nhi jo humne uske andar likha hoga 



// maanlo hume h3 ki value badalni hai 
// toh humne usse ek id dedi 



// let sel = document.querySelector("select");

// let device = document.querySelector("#device");

// sel.addEventListener("change",function(dets){
//     device.textContent = "Device selected";
// });
// jaise hi hum koi option choose karenge toh text change hojayega heading ka



// ab agar chahiye ki xiomi device selected aajaye usko select karne pe 

// let sel = document.querySelector("select");

// let device = document.querySelector("#device");

// sel.addEventListener("change",function(dets){
//     device.textContent = `${dets.target.value} Device selected`;
//     // isse heading ka textcontent badal jayega aur jo bhi choose kiya hoga wo device aajayega 
//     // eg. samsung device selected 
// });





// hum screen ko window kehte hain aur screen pe kuch event lagana hai toh 
// approach 
// window.addEventListener("keydown",function(dets){
//     console.log(dets);
//     console.log(dets.key);
// });

// KeyboardEvent {isTrusted: true, key: 's', code: 'KeyS', location: 0, ctrlKey: false, …}isTrusted: truealtKey: falsebubbles: truecancelBubble: falsecancelable: truecharCode: 0code: "KeyS"composed: truectrlKey: falsecurrentTarget: nulldefaultPrevented: falsedetail: 0eventPhase: 0isComposing: falsekey: "s"keyCode: 83location: 0metaKey: falserepeat: falsereturnValue: trueshiftKey: falsesourceCapabilities: InputDeviceCapabilities {firesTouchEvents: false}srcElement: bodytarget: bodytimeStamp: 31818.39999985695type: "keydown"view: Window {window: Window, self: Window, document: document, name: '', location: Location, …}which: 83[[Prototype]]: KeyboardEvent

// key: 's'
// main window mein kahin pe bhi koi bhi key press karu toh event hoga 


// let h1 = document.querySelector("h1");
// window.addEventListener("keydown", function(dets){
//     if(dets.key === " "){
//         h1.textContent = "SPC";
//     }
//     else{
        
//         h1.textContent = dets.key;
//     }
// });





// ab humne ek input type file wala banaya div main jisko humne display none kardiya aur apna ek custom button banaya file lene ke liye 
// ab hum echahiye ki humare custom banaye hue button pe click ho aur wo input file wale jaisa action ho aur file choose hojaye 
// hume isko click karne pe wo activate karna hai jisko humne hide kiya hai 


// let btn= document.querySelector("#btn");
// let fileinp = document.querySelector("#fileinp");
// btn.addEventListener("click",function(){
//     fileinp.click();
//     // ab humne js ke through humare div pe click hone pe iss file input pe transfer kara diya click 
//     //hum click ispwe karenge aur file input wo wala open hoga  

// })

// ab mujhe chahiye ki jo file main choose karha hu wo file ka name aajaye 

// fileinp.addEventListener("change",function(dets){
//     console.log(dets);
// });
 
// ye mila in target 
// value
// : 
// "C:\\fakepath\\smiley.png"

// fileinp.addEventListener("change",function(dets){
//     console.log(dets.target.files[0].name);
// });
// isse humne console pe file ka naam print kara diya



// ab isko hume div ke andar jo text likha hai usse replace karna hai 
// matlab file choose hone ke baad upload file ki jagah uss file ka naam aajaye 

// fileinp.addEventListener("change",function(dets){
//     btn.textContent = dets.target.files[0].name;
// })




// theres a problem if we cancel and dont select any file then it doesnt change but shows an error so we use 
// OPTIONAL CHAINING 
// fileinp.addEventListener("change",function(dets){
//     btn.textContent = dets.target?.files[0].name;
//     // we put a question mark if any file exist in target then change the text otherwise no change 
// })



// if the above doesnt work 
// fileinp.addEventListener("change",function(dets){
//     const file = dets.target.files[0];
//     if(file){
//         btn.textContent = file.name;
//     }
// })





// SUBMIT 

// ab form banane ke baad jab nbhi hum form submit karhe hain toh page reload horha hai aur reload hone pe jo bhi changes kiye honge wo sab hat jayenge 
// ab hume form ko mana karna hai ki tum reload mat karo 
// kaise


// let form = document.querySelector("form");
// form.addEventListener("submit",function(dets){
//     dets.preventDefault();
// });
// stops form submission














// we want answers to all the input fields 
// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");

// form.addEventListener("submit",function(dets){
//     dets.preventDefault();

//     // console.log(inputs);

//     // when we want value inside the input field 
//     console.log(inputs[0].value,inputs[1].value,inputs[2].value,inputs[3].value);
// });

// NodeList(5) [input, input, input, input, input]0: input1: input2: input3: input4: inputlength: 5[[Prototype]]: NodeList

// Ayushi Satpathy  23 ayushisatpathy2004@gmail.com sdcA

// we want to create a card jisme pfp and the person 

// we want a div when we submit the form whose name is card 


// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");
// let main = document.querySelector("#main");
// form.addEventListener("submit",function(dets){
//     dets.preventDefault();

//     let card = document.createElement("div");
//     card.classList.add("card");
//     // iss div ke andar profile div 
//     let profile = document.createElement("div");
//     profile.classList.add("profile");

//     // card ke andar profile daalna hai 

//     card.appendChild(profile);
//     console.log(card);
//     // on submitting we get a div inside another div card 

//     let img = document.createElement("img");
//     img.setAttribute("src", inputs[0].value);

//     // now we want h3,h5 and p 

//     let h3 = document.createElement("h3");
//     h3.textContent = inputs[1].value;
//     let h5 = document.createElement("h5");
//     h5.textContent = inputs[2].value;

//     let p = document.createElement("p");
//     p.textContent = inputs[3].value;

//     // now we just have to put ek ke andar ek 

//     profile.appendChild(img);
//     card.appendChild(profile);
//     card.appendChild(h3);
//     card.appendChild(h5);
//     card.appendChild(p);

//     // now html mein se humne card remove kardiya 
//     // when we submit this code will run and we will append this after the main div 

//     main.appendChild(card);


//     // PROBLEM
//     // we get the same card even on entering different data 
//     // so we want real time data
    
//     // now we will set the value of the inputs as the content of the element 
//     // img ka src will be the input that the user gives 



//     // finally jab card lagjaye we want it gets blank again

//     inputs.forEach(function(inp){
        
//         if(inp.type !== "submit"){
//             inp.value = "";
//         }
//     });


// });



// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");
// let main = document.querySelector("#main");

// form.addEventListener("submit",function(dets){
//  dets.preventDefault();

//  let card = document.createElement("div");
//  card.classList.add("card");
 
//  let profile = document.createElement("div");
//  profile.classList.add("profile");

//  let img = document.createElement("img");
//  img.setAttribute("src", inputs[0].value);

//  let h3 = document.createElement("h3");
//  h3.textContent = inputs[1].value;

//  let h5 = document.createElement("h5");
//  h5.textContent = inputs[2].value;

//  let p = document.createElement("p");
//  p.textContent = inputs[3].value;

//  profile.appendChild(img);
//  card.appendChild(profile);
//  card.appendChild(h3);
//  card.appendChild(h5);
//  card.appendChild(p);

//  main.appendChild(card);

//  inputs.forEach(function(inp){
//     if(inp.type !== "submit"){
//         inp.value = "";
//     }
//  });
// });






// MOUSEOVER AND MOUSE MOVE 

//  let abcd = document.querySelector("#abcd");
//  abcd.addEventListener("mouseover", function(){
//     abcd.style.backgroundColor = "yellow";
// });
// //  when mouse is moved over it turns from red to yellow but isnt becoming red again
// abcd.addEventListener("mouseout",function(){
//     abcd.style.backgroundColor = "red";
// }) ;




// MOUSEMOVE 

// window.addEventListener("mousemove",function(dets){
//     console.log(dets);
//     // it shows where on the window my mouse is x axis y axis everything is mentioned in details 
// })



// we want the div to move with the mouse 

// window.addEventListener("mousemove",function(dets){

//     // console.log(dets.clientX,dets.clientY);
//     // jidhar mouse ko lejaoge udhar x aur y ki value ghategi badhegi 
// });



// let abcd = document.querySelector("#abcd");
// window.addEventListener("mousemove",function(dets){
//     abcd.style.top = dets.clientY + "px";
//     abcd.style.left = dets.clientX + "px";

// })




// EVENT OBJECT 
// jo hum dets likhte hain that is only event object 

// let abcd= document.querySelector("#abcd");
// abcd.addEventListener("click",function(dets){
//     console.log(dets);

// })
// target is the one jispe event hua 
// target wo banda hai jispew clikc hua 
// event type = click 




// EVENT BUBBLING AND CAPTURING


// jisp eevent aayega agar uspe listener nhi hua toh hamara event uske parent par listener dhundega aur aisa karte karte upar ki taraf move karega 

// main div 
//    div
//    links
//    Button

// document.querySelector("#nav").addEventListener("click",function(){
//     alert("clicked");
// })


// parent pe lagaya event listener rather than 5 listeners lagana on lis 
// let ul = document.querySelector("ul");
// ul.addEventListener("click",function(dets){
//     dets.target.classList.toggle("lt");

// });




// EVENT CAPTURING 
// pattern upar se niche ke jagah upar se niche aayega 

// let a = document.querySelector(".a");
// let b = document.querySelector(".b");
// let c= document.querySelector(".c");
// let btn = document.querySelector("button");

// btn.addEventListener("click",function(){
//     console.log("button clicked");
// });

// c.addEventListener("click",function(){
//     console.log("c clicked");
// } )

// b.addEventListener("click",function(){
//     console.log("b clicked");
// } , true);

// jaise hi hum button pe click karenge c aur b ka bhi event chal jayega 
// button clicked
// events.js:589 c clicked
// events.js:593 b clicked

 

// jab bhi aap click karte ho ya koi event raise karte ho toh aapk ajo event flow hai wo do tareeke se chalta hai 
// phase 1 : event top level element se niche ki taraf aayega 
// phase 2: event raised event se parent ki trf jayega 

// hamesha phase 1 hi pehle hoti hai par wo by default off rehti hai , agar hum usey on kar dein toh pehle phase 1 ka answer mil jata hai z

// 1. capture phase (isko on na karo toh nhi chalta ) , true likhke on hota hai 
// agar b aur a ka capture phase on hoga toh pehle wo chalenge phir button 





// PRACTISE

let inp = document.querySelector("input");
let span = document.querySelector("span");
inp.addEventListener("input", function(){
    // whener there will be an input we will know there is an input 
    // console.log("input hua");

    // console.log(inp.value.length);
    // bas ye value ab span tag mein likhni hai 

    // span.textContent = inp.value.length;


    let left = 20 - inp.value.length;
    span.textContent = left;

    if(left<0){
        span.style.color = "red";

    }
    else{
        span.style.color = "green";
    }


})


// COMMON CONFUSION

// event vs listener 










































