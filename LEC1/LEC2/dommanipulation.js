// DOM : DOCUMENT OBJECT MODEL 
// apne pure webpage par jitna kuch aap dekhte ho sab dom hai 
// jitne hamare tags hain ye sab nodes hote hain 
// and dom manipulation is the tgopic 
// dom hamara webpage jisme hum changes karte hain 
// saara html ek tree jaise structure mein rehta hai 
// DOM tree structure : node, element,text,comment 
// maanlo dom = body 
// hume dom ko manipulate karna hai kyun?
// hum jab kisi webpage pe download ka button dbaate hain toh your download will be done in 10 secs aata hai toh wo kaise hota hai manipulate hua na 


// DOM manipulation mein kya kya seekhenge 
// html se element select karna 
// text badalna
// html badalna
// css badalna 
// attribute 
// event listeners 


// SELECTING ELEMENTS
// getElementById, getelementbyclassname,queryselector,queryselectorall
// last ke do hi ab use hote hain majorly 

// ab hum dekhenge kisi bhi cheez ko kaise change karte hain 
// css mein hum h1{
// }
// aise karte the 
// in javascript
// document.querySelector
// document.getElementsByClassName //elements hai element nhi 

// let abcd=document.getElementById("abcd");
// console.log(abcd);
// dom tree mein har element ek node hota hai 
// toh ye hume h1 node nikalke dega 
// kai baar hume console.log karne pe wo ek tag ki trah milega wo open nhi hoga 
// toh hum use karenge 
// console.dir(abcd); // ye ek opening tag ke saath aayega jo saari properties show karega uski 
// let abcd = document.getElementsByClassName("abcd");
// abcd
// HTMLCollection [h1#abcd.abcd, abcd: h1#abcd.abcd]
// ye ek array jaisa structure hota hai 


// aisa ho sakta hai na ki class same ho elements ki 
// isliye elements likhte hain 
// ek se zada elements ke pass same class ho sakai 
// abcd
// HTMLCollection(3) [h1.abcd, h1.abcd, h1.abcd]
// 0
// : 
// h1.abcd
// 1
// : 
// h1.abcd
// 2
// : 
// h1.abcd
// length
// : 
// 3
// [[Prototype]]
// : 
// HTMLCollection
// ﻿



// ye wo tareeka hai jo aap hamesha use karoge 

// let abcd = document.querySelector("h1"); //aap kisi bhi ek element ko select kar sakte ho 
// question hai ki kaunsa 
// queryselector hamesha pehla element select karta hai

// jo bhi body ke andar pehla h1 hoga wo select hojayega 

// console.dir(abcd);

// iske khulne pe jo sab cheezein aati hai bas wahi hum dekhenge 

// agar queryselectorall likh diya toh ek array jaisa structure milega 

// let abcd = document.querySelectorAll("h1");

// abcd
// NodeList(3) [h1.abcd, h1.abcd, h1.abcd]
// array jaisa dikhrta hai lekin hai nhi 




// dom mein manipulation kaise hota hai hum ek element ko pakadte hain aur usme changes karte hain na 
// toh selecting elements mein hum element ko pakad rhe the 
// yahan se actual manipulation shuru hoga 
// pehla manipulation ye hota hai ki aap text ko badaldo 

// lets manipulate the text

// let h1 = document.querySelector("h1");
// h1 matlab ye element jisko humne pakda issse hume yaad reh jayega kaunse ka hai 

// console.dir(h1);
// ab kholo uske niche jo bhi aata hai open karne pe 

// innerHTML: 
// "hey hey kaise ho "
// innerText: 
// "hey hey kaise ho"
// textContent: 
// "hey hey kaise ho "

// in teeno mein se kisime bhi change karenge toh ye change hojayega 


// accessKey: 
// ""
// align: 
// ""
// hume pta hai ki jab key aur colon lagke value hoti hai toh wo ek object hota hai 
// matlab h1 ek object hai 
// iss object ke andar move karne ke liye hum . ka use karte hain 




// TEXT/CONTENT ACCESS

// let h1 = document.querySelector("h1");
// console.dir(h1);

// h1.innerText = " hello kaise ho ";

// element ko pakdo jo property change karni hai wo kari aur bas hogya manipulate 

// innertext aur textcontent text badalta hai 
// innerhtml text nhi badalta html daalta hai 
// h1.innerhtml matlab h1 ke andar wala html 

// h1.innerHTML = "<i>hey</>";
// aise hi abcd ko open karne ke baad jo bhi properties hume change karni hai wo hum kar sakte hain 

// eg.
// h1.hidden = true;
// isse ye text dikhega nhi and inspect karte hi jo html khulta hai usme bhi h1 class abcd ke aage hidden likha aayega 

// {/* <h1 class="abcd" hidden=""><i>hey</i></h1> */}




// ATTRIBUTE MANIPULATION

// tag ke alava uske andar jo likha rehta hai wo sab attribute hote hain jaise html ke andar lang ek attribute hai meta ke andar name aur charset ek attribute hai 

// attribute manipulation kya hai 
// html file mein href mein koi value nhi likhi hai 
// wo blank hai 
// ab hum javascript ke through href ki value update kardete hain yhi hai manipulation


// let a = document.querySelector("a");
// console.dir(a);

// href: 
// "http://127.0.0.1:5500/LEC1/LEC2/lec2.html"
// ye hai value jo href mein hai ye url hai 
// agar humne href ko koi value nhi di hai toh jo uss page ka url hota hai wahi href ban jata hai 

// lets change it now 

// let a = document.querySelector("a");
// a.href = "https://www.google.com";

// aise hum kisi bhi a tag ki href ko directly change kar sakte hain 

// sirf ye tareeka nhi hai setattribute and getattribute bhi kaam aa sakta hai 

// a.setAttribute("href","https://www.google.com");
// pehle href matlab jo attribute change karna hai aur coma ke baad uski value kya rakhn achahte ho 

// nhi bhi aata toh you can google it bro itna stress lene ki zarurat nhi hsi 
// you dont remember setattribute 
// just search how to set an attribute with js 
// coding kisiko yaad nhi hai sab dhund lete hain 
// hum bas basics dekhrhe hain 



// now assume we have an img jiska src humne nhi diya 

// let img = document.querySelector("img");
// img.setAttribute("src","https://images.unsplash.com/photo-1768076644388-b42d2e7aea16?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEwfHhIeFlUTUhMZ09jfHxlbnwwfHx8fHw%3D");

// kisi bhi element ko select karte ho uske attribute ko  change kar sakte ho naam btate ho aur jo value change karni hai karte ho 


// GETATTRIBUTE
// maanlo a tag hai 

// let a = document.querySelector("a");

// a.getAttribute("href");
// ye uss attribute ki value nikal degi 
// ye href ki value bahr nikalegi 
// ab humne console.log toh likha ni toh print kahan hogi 

// console.log(a.getAttribute("href"));
// console pe https://www.google.com likha aayega 


// REMOVEATTRIBUTE 

// let a = document.querySelector("a");
// a.removeAttribute("href");

// by default a tag ke pass apna href tha lekinisse hat gya 




// DYNAMIC DOM MANIPULATION

// html mein jo element nhi hai usse bhi bana dena - createelement

// ek element pe ek extra element add karna - appendchild
// ek element se element hata dena - removechild
// kisis elelemnt ki shuruuat mein kuch add karna 


// CREATEELEMENT 

// kya abhi filhaal koi h1 hai dom mein ?
// nhi hai 

// let h1 = document.createElement("h1");
// h1.textContent = " hello ji";
// kya ye screen pe aajayega? nhi 

// console.log(h1);
// isse console pe aagya ab screen pe kaise laaye 
// tabhi aayega jab screen pe laane ka kuch code likhenge 


// document.body.append(h1);

// hello ji likha aarha hai 

// abhi html file mein script ke baad aarha hai ye text 

// document.body.prepend(h1);
// ab pehle aarha hai script se 


// 1 create element 
// append/prepend karo jahan bhi element chahiye wahan 

// document.createElement("h1"); 
// isse ek blank h1 bangya 
// isko kahan dekhenge 
// toh isko ek variable mein save karlo aur console pe dekhlo 


// let h1 = document.createElement("h1"); 
// console.log(h1);
// ek blank h1 dikh jayega console pe

// h1.textContent = "hello ji kaise ho";
// still aap kuch ni dekh paoge kyuki abhi tak na h1 console pe likha hai aur na screen pe attach kiya hai 
// screen pe kahan attach karna hai? body ke andar
// console.log se console pe aagya 
// screen pe 

// document.querySelector("body").prepend(h1);

// prepend se body ke andar ekdyum top pe judega matlab pehla element yhi hoga 
// append matlab aakhri element ye hoga 

// "" mein isliye nhi likha kyuki h1 as a variable liya hai jiske andar element create hoke gya tha 
// ab ye screen pe dikhega 



// APPENDCHILD

// let h1 = document.querySelector("h1");
// maanlo i want to remove h1 

// h1.remove();
// iske andar hey kaise ho likha tha par wo gayab ho chuka hai 
// kyuki h1 ab exist nhi karta 


// hamare pass abhi 4 h1 hai aur hume ek aur add karna hai 

// let h1 = document.createElement("h1");
// h1.textContent = " hey main bahr se aaya hu ";

// abhi tak ye h1 hamare dom mein add nhi hua hai 
// toh hum div ko select karenge 

// ya toh isko variable mein save karlo aur baadme variable ka naam use karo ya phir dot lagake aage hi likhdo 

// document.querySelector("div").appendChild(h1);

// append karne pe bhi same result and prepend karne pe start mein add hojayega 





// STYLE UPDATES via .style and classlist 

// jaise hume h1 ke style mein change karna hai jaise color and all
// ye hai JS SE CSS BADALNA 

// let h1 = document.querySelector("h1");
// console.dir(h1);
// h1.style.color = "blue";
// h1.style.backgroundColor = "yellow";
// h1.style.fontFamily = "Gilroy";
// h1.style.textTransform = "capitalize";

// ek aur tareeka hai class lagana 

let h1 = document.querySelector("h1");
console.dir(h1);
h1.classList.add("hulu");

// tum 700 css ki property likhne ke wajay html pe style tag lagake class ki property wahi likhdo aur yahan bas wo class add kardo 

// incase we want to remove the class

h1.classList.remove("hulu");

// TOGGLE - hati hoti hai toh laga deta hai lagi hoti hai toh hata deta hai 

h1.toggleAttribute("hulu");

// now the actual game will start now we will practise 













































