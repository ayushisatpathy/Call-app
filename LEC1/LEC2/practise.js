// WHAT IS DOM ? HOW DOES IT REPRESEN THE HTML STRUCTURE?

// The DOM is a programming interface for HTML and XML documents.
// It represents your web page so that JavaScript can read, modify, add, or delete elements dynamically.

// In simple words:
// 👉 The DOM is a tree-like structure created by the browser from your HTML code.

// 🔷 How does DOM represent HTML structure?

// When a browser loads your HTML file, it converts it into a tree of objects.
// Each tag becomes a node (object) in the tree.

// 🔷 Types of Nodes in DOM

// Document node → represents the whole page

// Element nodes → HTML tags like <div>, <p>, <h1>

// Text nodes → text inside elements

// Attribute nodes → attributes like class, id

// Why is DOM important?

// Using DOM, JavaScript can:

// Change text

// Change styles

// Add or remove elements

// Handle events (click, scroll, input)

// SO
// tree jaisa structure html mein har likhi jaane wali cheez 
// it represents complete html structure as a tree and everything is a node the tags and everything 







// WHAT IS THE DIFFERENCE BETWEEN ELEMENT NODE AND TEXT NODE 

//  eg
// humne ek p tag banaya 
// {/* <p> lorem ipsum </p> */}
// p tag is the element node and the text inside is child node ya phir text node 
// element node html tag rehta hai aur text node uske andar ka content 
// ho sakta hai ki p tag ka koi child node ho b tag but text node ka koi child node nhi hoga 
//  <p>lorem <b>ipsum</b> site </p>





// INSPECT THE FOLLOWING HTML IN THE BROWSER AND IDENTIFY EACH NODE :

//  <div>
//         hello <span>world</span>
//     </div>

// div ke andar ek textnode hai hello and span ek child node hai div ka jsike andar text node hai world





// WHAT IS THE DIFFERENCE BETWEEN GETELEMENTBYID AND QUERYSELECTOR ?

// getelementbyid sirf id se select karta hai no class no name nothing is required 
// queryselector multipurpose hai ism ehum name class id tag attribute  kisise bhi select kar sakte hain 

// document.getElementById("idname") //no # needed because it already knows that an id is being selected 

// document.querySelector("#idname")




// WHAT DOES GETELEMENTSBYCLASSNAME RETURN? IS IT AN ARRAY?

// It is not an array but a very similar looking structure it is a htmlcolloection  which is a list 

// let cl = document.getElementsByClassName("color");
// console.log(cl);

// HTMLCollection(4)0: h1.color1: h1.color2: h1.color3: h1.colorlength: 4[[Prototype]]: HTMLCollection






// USE QUERYSELECTORALL TO SELECT ALL BUTTONS WITH CLASS "BUY-NOW"

// let buynow = document.querySelectorAll(".buy-now");
// console.log(buynow);

// at console
// NodeList(2)
// 0: button.buy-now
// 1: button.buy-now
// length: 2
// [[Prototype]]: NodeList






// TASK 1 )

// SELECT THE HEADING OF A PAGE BY ID AND CHANGE ITS TEXT TO "WELCOME TO SHERIYANS!"

// document.querySelector("#heading");
// heading.textContent = "welcome to sheryians!";




// SELECT ALL <LI> ELEMENTS AND PRINT THEIR TEXT USING A LOOP

// let lis = document.querySelectorAll("li");
// // ye ek array jaisa structure dega tohispe hum loop laga sakte hain 

// lis.forEach(function(val){
//     // console.log(val);
//     console.log(val.textContent);
// });
// toh lis mein har baar loop chalega har ek li ke liye 
// toh console.log(val) se li print hoga hume uske andar ki text print karani hai


// if you dont want to solve this way we have another way 

// let lis = document.querySelectorAll("li");
// for(let i =0 ;i<lis.length;i++){
//     console.log(lis[i].textContent);
//     // ye aisa aayega ki lis ke 1st bande ka textcontent phir 2nd ka phir 3rd ka 
// };






// WHAT IS THE DIFFERENCE BETWEEN INNERTEXT TEXTCONTENT AND INNERHTML ?

// innertext and textcontent are very similar and they sre used to change the text 
// innerhtml puts the html tag 
// 1️⃣ innerText

// 🔹 Returns only the visible text inside an element
// 🔹 Respects CSS styles like display: none
// 🔹 Triggers reflow (so it's slower)

// Example:
// <div id="box">
//   Hello <span style="display:none">World</span>
// </div>

// document.getElementById("box").innerText

// Output:
// Hello


// 👉 Because World is hidden, it is NOT included.

// 2️⃣ textContent

// 🔹 Returns all text, even hidden text
// 🔹 Ignores CSS styles
// 🔹 Faster than innerText

// document.getElementById("box").textContent

// Output:
// Hello World


// 👉 It includes everything — visible or hidden.

// 3️⃣ innerHTML

// 🔹 Returns the HTML content inside an element
// 🔹 Includes tags
// 🔹 Can be used to insert HTML

// document.getElementById("box").innerHTML

// Output:
// Hello <span style="display:none">World</span>

// jaise 
// h1.innertext = "<i>" toh ye aisa print hojayega ye tag mein convert nhi hoga 
// h1.innerHTML = "<i>" toh ye tag mein convert hoga 







// WHEN SHOULD YOU USE TEXTCONTENT INSTEAD OF INNERTEXT?

// textcontent is a new and very faster way of chnaging the text and innertext is comparatively slower 
// textcontent saara text change karta hai chahe hidden ho ya visible 
// maanlo humne li ke andar ek span tag banaya aur display hidden kardiya 
// toh textcontent uss text ko bhi nikaalke dega irrespective ki wo hidden hai ya nhi 

// innertext sirf wo niaalke dega jo visible hai 








// TASK3
// SELECT A PARAGRAPH AND REPLACE ITS CONTENT WITH 
// <b>updated<b> by javascript

// let p = document.querySelector("p");
// p.innerHTML = "<b>updated<b> by javascript"; //innerhtml isliye kyuki isme tags hain textcontent ka use karliya toh ye nhi hoga isme bold hojayega updated 





// HOW DO YOU GET SRC OF A IMAGE using js ?

// let img = document.querySelector("img");
// console.log(img.src);
// // ya phir 
// console.log(img.getAttribute("src"));





// WHAT DOES SETATTRIBUTE DO ?

// kisi b hi element ke attribute ko cvhange karta hai 
// document.querySelector("img").setAttribute("src","https://plus.unsplash.com/premium_photo-1717529137998-14eb452fe28e?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXBhZ2V8MXxvVjE0UV9ENEsxMHx8ZW58MHx8fHx8");





// SELECT A LINK AND UPDATE ITS HREF to point to https://sheryians.com.

// let a  = document.querySelector("a");
// a.href = "https://www.sheryians.com";




// ADD A TITLE ATTRIBUTE TO A DIV DYNAMICALLY 

// let div = document.querySelector("div");
// div.setAttribute("title","some info");
// hover karne pe ye title dikhega cursor pe





// REMOVE THE DISABLED ATTRIBUTE FROM A BUTTON 

// let btn = document.querySelector("button");
// // button already disabled hai 

// btn.removeAttribute("disabled");

// agar nhi lagaya hai remove toh button pe click kar sakte hain warna nhi 





// WHAT DOES CREATEELEMENT() DO? WHAT'S RETURNED?

// aapko elelemnt create karke deta hai jo bhi aap pass kardoge

// let h1 = document.createElement("h1");
// h1.textContent = "hello world";
// console.log(h1);

// let h1 = document.createElement("h1");
// console.log(h1); isme hum bracket ke andar toh "" use karhe hain but console log mein nhi toh ye dono h1 alag alag hain kya 

// Great catch 👀 — ye confusion bahut common hai, aur tum bilkul sahi jagah doubt kar rahi ho 👍
// Short answer: ❌ nahi, ye alag-alag h1 nahi hain.
// Ab simple language mein samajhte hain 👇

// Code:
// let h1 = document.createElement("h1");
// console.log(h1);

// 🔍 "h1" (quotes ke andar) ka matlab kya hai?
// document.createElement("h1");


// 👉 Yahan "h1" string hai, jo browser ko batati hai:

// “Mujhe ek <h1> HTML element banana hai”

// So "h1" = instruction / tag name, NOT element itself.

// 🧠 h1 (without quotes) kya hai?
// let h1 = ...


// 👉 Ye h1 variable ka naam hai
// 👉 Is variable ke andar actual HTML element object store hota hai

// 🖥️ console.log(h1) mein quotes kyun nahi?
// console.log(h1);


// 👉 Yahan hum variable ko log kar rahe hain
// 👉 Isliye quotes nahi lagte
// 👉 Output mein browser dikhata hai:

// <h1></h1>


// Ye same element hai jo createElement se bana tha.

// ❌ Agar ye likho:
// console.log("h1");


// Output hoga:

// h1


// 👉 Kyunki "h1" sirf ek string text hai, HTML element nahi.

// 🔑 One-line rule yaad rakhna:

// 🔸 "h1" → tag ka naam (string)
// 🔸 h1 → variable jisme actual <h1> element hai

// 🎯 Analogy (easy example)
// let bottle = "Water";


// "Water" → naam / description

// bottle → actual cheez jo paani hold kar rahi hai

// Same logic here 💡

// Agar chaho toh main ye bhi dikha sakti hoon:

// DOM ke andar ye h1 kab dikhega?

// innerText vs textContent iske saath kaise use hota hai?

// Interview trick questions related to this

// Bas bolo 😄

// toh jab hum h1 ke andar kuch content likhenge toh wo console log h1 karne pe console pe dikhega kya 

// Perfect follow-up 👌
// Short answer: 👉 Haan, dikhega — lekin kaise likha hai us par depend karta hai.

// Chalo step-by-step dekhte hain 👇

// Case 1️⃣: innerText se content add kiya
// let h1 = document.createElement("h1");
// h1.innerText = "Hello World";

// console.log(h1);

// Console output:
// <h1>Hello World</h1>


// 👉 Matlab jo content tumne dala, wo console mein bhi dikhega ✅

// Case 2️⃣: textContent se content add kiya
// let h1 = document.createElement("h1");
// h1.textContent = "I am learning JS";

// console.log(h1);

// Output:
// <h1>I am learning JS</h1>


// 👉 Same result — text visible hoga

// Case 3️⃣: innerHTML se content add kiya
// let h1 = document.createElement("h1");
// h1.innerHTML = "<span>Hello</span> JS";

// console.log(h1);

// Output:
// <h1><span>Hello</span> JS</h1>


// 👉 HTML tags ke saath dikhega 🔥

// ⚠️ Important baat (exam + interview)
// console.log(h1.innerText);


// Output:

// Hello World

// console.log(h1);


// Output:

// <h1>Hello World</h1>


// 🔹 console.log(h1) → poora element object
// 🔹 console.log(h1.innerText) → sirf text

// ❗ Ek aur common doubt

// Agar tumne sirf ye kiya:

// let h1 = document.createElement("h1");
// h1.innerText = "Hello";


// 👉 Page par kuch bhi dikhega? ❌ Nahi

// Kyunki abhi tak DOM mein add hi nahi kiya.

// DOM mein add karne ke liye:

// document.body.appendChild(h1);

// 🧠 Final yaad rakhne wali line:

// ✅ Console pe dikhega agar content add kiya hai
// ❌ Page pe tab dikhega jab DOM mein append karoge

// Agar chaho toh main:

// append vs appendChild

// createElement ka full flow

// Interview trick questions

// bhi kara sakti hoon 😄

// maanlo maine textcontent add kiya h1 ke andar hello world and maine console.log(h1) likha toh kya hoga 

// Bilkul clear kar dete hain 💯
// Answer: 👉 Hello World console mein dikhega, <h1> ke andar wrapped hoke.

// Code:
// let h1 = document.createElement("h1");
// h1.textContent = "Hello World";

// console.log(h1);

// ✅ Console output:
// <h1>Hello World</h1>


// 👉 console.log(h1) pure element ko print karta hai,
// isliye text uske andar dikh jaata hai.

// ❌ Agar tum ye log karti:
// console.log(h1.textContent);


// Output:

// Hello World


// 👉 Sirf text aayega, tag nahi.

// ❌ Agar ye log karti:
// console.log("h1");


// Output:

// h1


// 👉 Sirf string hai, element nahi.

// 🔑 Ek sentence mein:

// textContent se jo bhi text add hota hai,
// console.log(h1) karne par <h1> ke andar dikhega.

// 🧠 Interview-style trick question (yaad rakhna)

// Q: console.log(h1) aur console.log(h1.textContent) mein difference?
// A:

// h1 → poora DOM element

// h1.textContent → sirf uska text

// Agar chaho toh next main ye bhi dikha sakti hoon:

// console mein element expandable view kaise kaam karta hai

// innerText vs textContent ka live DOM effect

// common JS DOM mistakes

// Bas bolo 😊

// pura dom element matlab tag along with uske andar ka text?

// 💯 Haan, bilkul sahi samjhi ho.
// Chalo thoda aur crystal clear kar dete hain 👇

// ✅ “Pura DOM element” ka matlab

// Jab tum likhti ho:

// console.log(h1);


// Aur h1 ke andar text hai:

// h1.textContent = "Hello World";


// 👉 Console mein jo dikhega:

// <h1>Hello World</h1>

// Iska matlab:

// DOM element =

// ✅ Tag (<h1>)

// ✅ Uske andar ka content (Hello World)

// ✅ Aur uski properties & methods (internally)

// 🔍 Visual breakdown
// <h1>Hello World</h1>

// Part	Kya hai
// <h1>	Opening tag
// Hello World	Text node
// </h1>	Closing tag

// 👉 Ye sab milkar ek DOM element banate hain.

// ❌ Sirf text kab milega?
// console.log(h1.textContent);


// Output:

// Hello World


// 👉 Tag gayab, sirf text bacha.

// ❌ Sirf tag ka naam kab milega?
// console.log("h1");


// Output:

// h1


// 👉 Ye DOM se koi relation hi nahi rakhta.

// 🧠 One-line yaad rakhne wali baat

// console.log(h1) → pura DOM element (tag + content)
// console.log(h1.textContent) → sirf andar ka text

// Tumhari understanding ab bilkul correct direction mein hai 👏
// Agar chaho toh next hum:

// DOM tree diagram

// text node vs element node

// browser console ke expand view ka logic

// bhi dekh sakte hain 






// WHATS THE DIFFERENCE BETWEEN APPENDCHILD AND PREPEND 

// append last mein element ko add karega 
// prepend saare child ek ek aage khisak jayenge aur sabse aage wo aayega 





// CAN YOU REMOVE AN ELEK=MENT USING REMOVECHILD

// document.querySelector("div").removeChild(elementNode)
// parent ke andar se jo bhi child remove karna hai wo remove ho jata hai 





// CREATE A NEW LIST ITEM <li> NEW TASK </li> and add it to the end of a <ul>

// hume ul mein ek naya list item add karna hai 

// let ul = document.querySelector("ul");
// let li = document.createElement("li");
// li.textContent = "new task";
// ul.appendChild(li);
// ab 4 apple ke niche ek new task add hogya hoga 






// // // create a new image element with a placeholder source and add it at the top of a div 

// let img = document.createElement("img");
// img.setAttribute("src", "https://plus.unsplash.com/premium_photo-1683134142499-106e9bc22098?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");

// document.querySelector("div").prepend(img);
// // agar aapko chahiye ki image thodi chhoti rhe 

// img.classList.add("placeholder");
// humne ek class add kari 







// SELECT THE FIRST ITEM IN A  LIST AND DELETE IT FROM THE DOM

// let ul = document.querySelector("ul");
// let li = document.querySelector("li"); //queryselector koi bhi element select karta hai toh pehla wala hi karta hai 

// ul.removeChild(li);
// isse grapes hat jayega kyuki pehla wala wahi tha 






// HOW DO YOU CHANGE THE BG COLOR OF AN ELEMENT 

// Element.style.backgroundcolor = "red";





// WHAT IS THE DIFFERENCE BETWEEN CLASSLIST.ADD AND CLASSLIST.TOGGLE ?

// classlist add jo hai wo class ko add karta hai agar already added hogi toh kuch nhi hoga 
// toggle jo hai wo agar added hogi toh remove kardega aur nhi hogi toh add kardega 






// ADD A HIGHLIGHT CLASS TO EVERY EVEN ITEM IN A LIST 

// ek se zada element honge toh query selectorall

// let li = document.querySelectorAll("ul li:nth-child(2n)"); //isse har dusra select hojayega  isme hum ul ke andar li lerhe hain aur kaunse har dusra li le rhe hain isliye 2n and not 2 
// // abhi li jo mila wo ek array jaisa structure hona chaiye 
// console.log(li);

// NodeList(4)
// 0
// : 
// li
// 1
// : 
// li
// 2
// : 
// li
// 3
// : 
// li
// length
// : 
// 4
// ye aayega console pe 

// ab hume highlight add karna hai toh li ek nodelist hai toh foreach chala sakte hain 


// li.forEach(function(elem){
//     elem.classList.add("highlight");
// });






// TOGGLE A CLASS ACTIVE ON A BUTTON WHEN CLICKED (HINT: USE CLASSLIST.TOGGLE()).
// baadme karenge jab click seekh lenge 






// SET THE FONT SIZE OF ALL ELEMENTS TO 18PX USING STYLE.

// let p = document.querySelectorAll("p");
// // p ek array jaisa stricture hoga toh hum foreach chala sakte hain 
// p.forEach(function(elem){
//     elem.style.fontSize = "8px";
// })





// COMMON CONFUSION 

// classlist vs style property 
// kisi bhi css property ko hum change kar sakte hain do tareeke se 
// hum straightaway element.style.property mein directly change kar sakte hain eg. h1.style.color = red
// and 
// hum actually css mein jaake ek class banaoge aur classlist ke through add kar sakte ho uss class ko element mein ek class add kar sakte hain jisme kuch property hogi 

// which one to prefer 
// classlist kyuki isse hum ek se zada properties ko ek saath change kar sakte hain  
// aap classes create karo aur unko remove ya add kardo 




























