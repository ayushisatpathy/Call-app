// hum laptop ke dark mode ya light mode ke basis pe website ko chalana 
// window.matchMedia('(prefers-color-scheme:dark)')
// MediaQueryList {media: '(prefers-color-scheme: dark)', matches: true, onchange: null}matches: truemedia: "(prefers-color-scheme: dark)"onchange: null[[Prototype]]: MediaQueryList

// agar ye true aaya toh hmara system dark mode mein hai false toh light mode mein 





// ab jab bhi website khulrhi hai toh hum ek default theme set karhe hain 


// function setdarkorlight(){

//     if(window.matchMedia('(prefers-color-scheme:dark)').matches){
//         // agar prop true hui toh ye code chalega 
//         document.body.classList.add("dark")

//         // already wahan light class lagi hai toh hatado 
//          document.body.classList.remove("light")


//     }
//     else{
//         document.body.classList.add("light")
//         document.body.classList.remove("dark")
//     }
//     // ye ek object dega jismew matches property hogi 
// }
// setdarkorlight();

// if(localStorage.getItem("theme")){
//     // agar localstrg mein already theme naam ki prop exist karti hai toh hume localstrg se jo value milrhi hai wo set karni hai 
//     document.body.classList.add(localStorage.getItem("theme"));
// }
// else{
//     setdarkorlight();
// }

// window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){
//     if(!localStorage.getItem("theme")){

//         setdarkorlight();
//     }
// })








// // ab hume chahiye ki toggle theme pe dabayein toh theme change hojaye 

// let btn = document.querySelector("button");
// btn.addEventListener("click",function(){
//     if(document.body.classList.contains("dark")){
//         // agar dark class hai toh usse hatado aur light add kardo 
//         document.body.classList.remove("dark");
//         document.body.classList.add("light");

//         // hume chahiye aakhri mein jo theme laga ho wahi save rhe 
//         localStorage.setItem("theme","light");

//     }
//     else{
//         document.body.classList.remove("light");
//         document.body.classList.add("dark");

//         localStorage.setItem("theme","dark");
//     }
// })




// // now we want that when we change the mode of the system on the go and the website change sthe mode 




// // hume chahiye ki jo bhi humne last changes kiyew the wahi se waaps wo theme aaye abhi hume dark hi dikhayi derhe hsi 
// // hume chahiye aakhri mein jo theme laga ho wahi save rhe 






// Select button
const btn = document.querySelector("button");

// Media query object
const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

// Function to apply theme
function applyTheme(theme) {
    document.body.classList.remove("dark", "light");
    document.body.classList.add(theme);
}

// Function to detect system theme
function getSystemTheme() {
    return mediaQuery.matches ? "dark" : "light";
}

// ===== Initial Load =====
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    applyTheme(savedTheme);
} else {
    applyTheme(getSystemTheme());
}

// ===== Listen to OS theme change =====
mediaQuery.addEventListener("change", () => {
    if (!localStorage.getItem("theme")) {
        applyTheme(getSystemTheme());
    }
});

// ===== Toggle Button Click =====
btn.addEventListener("click", () => {
    const currentTheme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
});





// COMMON CONFUSIONS

// why does localstorage only save strings 
// localstorage ki api is built like that 


