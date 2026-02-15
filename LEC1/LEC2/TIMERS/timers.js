// WE ARE STARTING ASYNC JS KINDA 

// when we want ki 5 sec ke baad kuch print ho 
// we use settimeout 

// setTimeout(function(){
//     console.log("hello");

// },5000);

// setinterval mein har 5 sec mein ek hello aayega 
// setinterval baar baar chalta hai 
// timeout ek baar chalta hai 


// let tm = setTimeout(function(){
//     console.log("hello");

// },5000);

// clearTimeout(tm);



// LETS MAKE A COUNTER JISKI VALUE 10 SE LEKE 0 TAK JAYEGI AUR PHIR BAND HOJAYEGI 

let count = 10;
let interval = setInterval(function(){
    if(count>=0){

        console.log(count);
        count--;
    }
    else{
        clearInterval(interval);

    }
},1000);




