// localstorage browser mein datat save karke rakhta hai chahe browser band bhi hojaye browser ka database hota hai localstorage 
// session storage mein koi data save karo toh wo browser ke band ya tab close hone ke baad chala jata hai 
// cookies can handle less data about 4 kbs or something 
// ye teeno data store karti hai 

// LOCALSTORAGE -> aapke browser ke andar data store karna jo browser band hone par bhi data stored rhega 
// SESSIONSTORAGE -> stores data temporarily mat;ab tab band hua aur data gya 

// COOKIES -> ye bhi data store karta hai and aapka data browser ke ookies naam ki properties mein save hota hai and ye cookie concept kam data ya light data ke liye hota hai 



// LOCALSTORAGE

// store kaise karein - setitem
// data fetch kaise karein - getitem 
// remove kaise karein 
// update kaise kare 


// to store or save something 
// localStorage.setItem("name","harsh");

// on console
// localStorage
// Storage {name: 'harsh', length: 1}
// ye tabhi hategi ab jab hum khud hatayenge 



// nikalte kaise hain koi bhi value 
// let val = localStorage.getItem("name");

// localstorage se name ki value mangwake val mein save kiya 

// val
// 'harsh'


// localStorage.removeItem("name");

// localStorage
// Storage {length: 0}

// update ke liye koi specific element nhi hai setitem hi update karta hai 

// localStorage.setItem("name","harshita");

// setitem agar property nhi hoti hai toh bana deta hai aur ho toh overwrite kardeta hai aur nyi value uzpdate kardeta hai 




// SESSION STORAGE 
// sessionStorage
// Storage {IsThisFirstTime_Log_From_LiveServer: 'true', length: 1}
// koi badi si property hai par wo name nhi hai 

// on console humne data save kiya 
// sessionStorage.setItem("name","harsh");
// undefined
// sessionStorage
// Storage {name: 'harsh', IsThisFirstTime_Log_From_LiveServer: 'true', length: 2}

// tab close karne ke baad ab sessionstorage mein name nhi dikhayega 
// sessionstorage.clear() se sab hat jata hai 

// it is used to keep some auth tokens temporarily 




// COOKIES 
// browser mein chhota data store karne ke liye use hota hai 
// nearly 4 kb ka data store kar sakte 
// localstorage sessionstorage - nearly 5 mb 

// cookies mein jo bhi data store karoge wo data page reload par automatically server pe jayega 

// RELOAD MATLAB KYA?
// reload matlab hum site pe waaps jayenge aur data leke aayenge 
// cookies matlab agar browser pe koi bhi cookie save kari toh jab reload karoge toh ye site pe waaps cookie wala data leke jayega 





// HOW TO SET A COOKIE ON A BROWSER 

// document.cookie = "email = harsh@test.com"
// 'email = harsh@test.com'

// ye cookie browser pe hi rhegi jabtak hum khud na hatayein 

// document.cookie = "age=26"
// 'age=26'
// document.cookie
// ''

// humne browser pe cookie banayi phir editthiscookie pe check kiya toh wo thi cookie wahan phir humne editthiscookie ki help se delete kardi toh wo wahan se hat gyi aur console pe waaps doc.cookie likhne pe kuch nhi aaya 





// AGAR GALTI SE  BHI LOCALSTORAGE MEIN STRINGS KE ALAVA KUCH AUR STORE KARNE KI KOSHISH KARI TOH WO STORE NHI HOGA DHANG SE 

// localStorage.setItem("friends",["akash","jay","joy"]);

// localStorage
// Storage {name: 'harshita', friends: 'akash,jay,joy', length: 2}

// ab console pe jab dekha toh friends ek string ban chuka hai par wo ek array tha 


// lets put it in object 


// localStorage.setItem("friend",{one:"akash",two:"sumit"});

// localStorage
// Storage {friend: '[object Object]', name: 'harshita', friends: 'akash,jay,joy', length: 3}

// ab ye dikkat aagyi object object likha aarha hai 
// but we can do everything 
// what if we make it a string like make the object into a string 

// {} -> "{}"

// JSON.stringify([1,2,3,4,5])
// '[1,2,3,4,5]'



localStorage.setItem("friends",JSON.stringify(["AKASH","SUMIT","AMIT"]));

// Storage {friends: '["AKASH","SUMIT","AMIT"]', length: 1}
// friends
// : 
// "[\"AKASH\",\"SUMIT\",\"AMIT\"]"
// length
// : 
// 1
// [[Prototype]]
// : 
// Storage

// ab friends mein ek array jaisa structure milrha hai although wo string hai 

// localStorage.getItem("friends")
// '["AKASH","SUMIT","AMIT"]'
// string hi mila toh hum isse use kaise karenge 

// now we use json.parse 
// jab localstorage se data bahr nikalte hain toh string milta hai 
// ab string se usse natural form mein laane ke liye json.parse use hota hai 

// JSON.parse('["AKASH","SUMIT","AMIT"]')
// (3) ['AKASH', 'SUMIT', 'AMIT']
// waaps array milgya 



// let fr = JSON.parse(localStorage.getItem("friends"));
// console.log(fr);

// console pe ye milega 
// (3) ['AKASH', 'SUMIT', 'AMIT']























