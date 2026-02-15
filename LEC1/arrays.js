// Arrays loops ke saath kaafi kaam karta hai 
// yt insta whatsapp sab arrays and loops ki wajah se dekh paarhe ho 
// array can hold ek se zada values ko ek saath 
// ek variable ek value hold kar sakta hai 
// arrays kya hai square bracket square bracket aur beech mein jitni values chaho
// arrays baki languages mein alag behave karti hain like agar int toh sirf int type ka data store ho sakta hai 
// js mein araays alag alag values hold kar sakti hai 
// 1-number 2-string 3-boolean 4 - object sab allowed hai 

// use case yhi hai ki aap ek se zada values ek saath rakh sakte ho 

// let marks = [10,20,30,40];
// // bs har mark ke liye alag variable nhi banana pada
// marks[2] //ispe hume 3rd element mil jayega 
// marks[50] //value exist nhi karti toh undefined milega 

// CREATE
// let arr = [];
// let arr = new Array();

// ACCESS
// through index 

// MODIFY
// let arr = [1,2,3,4];
// arr[2]=12;


// // ARRAY METHODS
// let arr = [1,2,3,4,5];
// // ek function hai jo ek object ke dot mein lagrha hai 
// // arr.push() 
// // dot lage kuch likhein aur bracket lage toh wo method hai 
// arr.push(7000);
// console.log(arr);
// arr.pop();
// console.log(arr);

// arr.shift(); //shuru se value hatata hai 
// console.log(arr);

// arr.unshift(0);
// // unshift shuru mein kuch add karta hai 
// console.log(arr);

// arr.splice(2,1);
// // ye beech meinse value hatata hai 
// // 2 bta rha hai ki kahan se value hatani hai
// // 1 bta rha hai ki  kitni values hatani hai 
// console.log(arr);


// // slice

// let newarr = arr.slice(0,3);
// console.log(newarr);
// isme main array as it is rehta hai 
// slice main element ko change kar deta hai 
// jo bhi changes hain wo new element mein milta hai 


// reverse
// let arr = [1,2,3,4,5];
// arr.reverse();
// console.log(arr);
// ye main arr ko change karta hai 


// sort
// sort hamesha ek function accept karta hai jisme hume do values leni hoti hai 
// let arr = [11,62,3,4,25];
//  let sr = arr.sort(function(a,b){
// // iske andar kuch return karna hai
//  return a - b;
// //  a-b se ascending order mein milega 
// });

// b - a se descending order mein arrange hojayega 



// map filter , reduce 
// isse pehle foreach dekhenge 
// ye sab ek function accept karte hain 
// aur sort mein do values lerhe the isme ek hi value lega 

// foreach ahr baar ek ek bande pe jayega aur jo karna hai wo kar sakte ho 

// map ek ek bande pe jata hai aur kuch return karta hai filter aur reduce bhi kuch return karta hai 

// forEach matlab array ke har ek ke liye function chalega aur baar baar val mein ek value aayegi 
// andar likha hua code har ek ke liye ek baar chalega / har baar chalega ek ek ke liye 
// arr.forEach(function(val){
//  console.log(val);
// });

// arr.forEach(function(val){
//  console.log(val+5);
// });



// MAP
// map sirf tab use karna hai jab aapko ek naya array banana hai pichle array ke data ke basis par 

// map dikhte hi saath mann mein ek blank array bana liya karo 

//aur iske andar ka function jo jo return karega  wo uss array mein daalte rehna 

// let arr = [11,62,3,4,25];

// let newarr = arr.map(function(val){
//     return 12;
// });
// console.log(newarr);

// isse arr ke har element ke liye return hoga 12 matlab 5 times return hoga 12 
// aur ye ek new arr mein store hoga 
// map foreach ki tarah hi hai par return karna anivarya hai 
// kuch nhi return kiya toh undefined aayega 5 baar 

// let newarr = arr.map(function(val){
//     if(val>10){
//         return val;
//     }
// });
// console.log(newarr);
// o/p
// [ 11, 62, undefined, undefined, 25 ]

// MAP USE KAB KARNA HAI 
// jab bhi aapko aisa koi  case dikh jaye jahan par ek array se naya array banega and wo naya array kuch values ko rakhega 



// FILTER
// filter kya karta hai ek naya array banata hai map ki tarah aur jab bhi filter dekho toh ek naya array bana lo dimaag mein 
// filter puraane array se kuch members ko new array mein laata hai aur kuch ko chhod deta hai 

// let arr = [1,2,3,4,5,6,7,8];
// let newarr = arr.filter(function(val){
//     if(val>4)
//     return true;
//     // yahan pe map mein jo hum return karwate the wo chala jata tha new array mein 
//     // par yahan filter hai toh hum koi value nhi return karenge ya toh true return karenge ya false 
//     // agar true likha matlab ye jo val hai wo new array mein jayega 
//     // baki skip hojayenge 


// });
// console.log(newarr);
// o/p
// [ 5, 6, 7, 8 ]



// REDUCE
// ek array se ek value banana 
// ek bade array ko reduce kardena ek single value mein 
// jaise ek array hai aur saari calculation karne ke baad aapko ek value nikalni hai eg. adding all the elements in array you get a single value

// isme hum previous value , current value and current index dete hain 
// let arr = [1,2,3,4,5,6];
// arr.reduce(function(accumulator,val){
//     return accumulator + val;
// },0);




// accumulator ek variable hai jiska naam kuch bhi rakh sakte ho 
//ye wo banda hai jiski shuruat mein kya value rhegi hum define karte hain 0 ki jagah jaise isme 0 define kiya hai 
// aur iski value default wo set hojati hai yahan pe 0 
// accumulsator wo banda hai jo baar baar chalne pe apni value yaad rakhta hai 
// return karne ke baad bhi wo apni value function ke next jo jagah hai wahan save  karlega 
// jo bhi return hoga wo value jaake accumulator mein save hojayega 
// dry run 
// 1) accumulator = 0 val = 1 
// return kya hoga 1 jo ab accumulator mein store hogya 
// 2) next acc = 1 val = 2 
// return hoga 3 
// acc mein save 3 
// 3) acc =3 val = 4
// return 7 
// aise karke jitni bhi values hain wo add hoke accumulator mein save hojayega 
 


// FIND
// this accepts a function 
// iss function ke andar return karna hai jo bhi condition match karegi 
// find hume wo banda return karta hai jo sabse pehle wo condition ko satisfy karega 

// let arr = [1,2,3,1,4,5,6];
// let va = arr.find(function(val){
//     return val === 1;
//     // pehli baar jab bhi 1 miljaye return kardo 

// });



// SOME
// maanlete hain bachho ke scores likhe hain yahan pe
 
// let arr = [10,30,32,90];

// // hume btana hai ki koi agar aisa hai jiske 85 ke upar marks aarhe hain toh 

// let any = arr.some(function(val){
//     return val>85;
// });
// // agar hai toh true return hoga 




// EVERY 
// ye check karega ki saare bande iss condition ko pass karhe hain ki nhi 

// let arr = [10,30,32,90];
// let eve = arr.every(function(val){
//     return val>5;
// });
// saare bande pass honge toh ye true dedega ek bhi nhi hua toh false dedega 



// DESTRUCTURING AND SPREAD OPERATOR 
 
// let arr = [1,2,3,4,5];
// // humko pehla aur dusra element bahr variable mein nikalna chAHTE HAIN 
// // baar baar aap arr[0] nhi dikhana chahte 
// let[a,b] = arr;
// // iska matlab ki hum shuruat ke do elements nikalrhe hain arr se a aur b mein resp.

// // maanlete hain c nhi chahiye hume sirf d chahiye 
// let [a,b, ,c]= arr;
// // toh isse 3rd element chhut jayega aur 4 th element c mein AAyega 

// // isko kehte hain destructuring 


// SPREAD OPERATOR

//  ye ek arr hai 
// let arr = [1,2,3,4,5,6,7,8,9];

// // let arr2 = arr;
// // ye aise likhne ka matlab humne arr ka copy nhi banaya reference pass kiya toh jo changes arr2 mein honge wo arr mein bhi ho jayenge 

// let arr2 = [...arr];
// rest aur spread operator same tareeke se use hote hain 
// but jab bhi aap spread operator use karte ho arrays and objects mein use karte ho 
// toh ye kya karta hai ...arr ka matlab hota hai arr ki saari values lo aur yahan bikher do spread kardo
// jab wo values yahan bikhar jayengi toh wo kisse wrapped hain square brackets se matlab ye ek naya array ban gya 
// 
// arr
// (9) [1, 2, 3, 4, 5, 6, 7, 8, 9]
// arr2
// (9) [1, 2, 3, 4, 5, 6, 7, 8, 9]
// arr2.pop()
// 9
// arr2
// (8) [1, 2, 3, 4, 5, 6, 7, 8]
// arr
// (9) [1, 2, 3, 4, 5, 6, 7, 8, 9]



//  QUESTIONS

// 1) CREATE AN ARRAY WITH 3 FRUITS AND PRINT THE SECOND FRUIT 

// let fruit = ["apple","banana","orange"];
// fruit[1] se 2nd fruit print hojayega 



// 2) ADD MANGO AT THE END AND PINEAPPLE AT THE BEGINNING OF THIS ARRAY 

// let fruit = ["apple","banana"];

// // ans
// fruits.push("mango");
// // isse end mein add hojayega 

// fruits.unshift("pineapple");
// isse shuru mein add hojata hai 


// 3) REPLACE BANANA WITH KIWI 

// let fruit = ["apple","banana"];

// fruits.pop();
// fruits.push("kiwi");



// 4) REMOVE THE LAST ELEMENT FROM THIS ARRAY USING A METHOD 
// let numbers = [1,2,3,4];
// numbers.pop();


// 5) INSERT RED AN DBLUE AT INDEX 1 IN THIS ARRAY 

// let colors = ["green", "yellow"];
// colors.splice(1,0,"red","blue");
// console.log(colors);
// toh isse humne 0  elements hataye
// humne btaya ki 1st index se toh kuhc ni hatana but add karna hai red and blue 1st index pe 
// op
// [ 'green', 'red', 'blue', 'yellow' ]


// 6) EXTRACT ONLY THE MIDDLE 3 ELEMENTS FROM THE ARRAY 

// let items = [1,2,3,4,5,6];
// let newarr = items.slice(1,4);
// console.log(newarr);
// [ 2, 3, 4 ]



// 7) SORT THIS ARRAY ALPHABETICALLY AND THEN REVERSE IT :


// let names = ["Zara","arjun","mira","bhavya"];
// names.sort().reverse();
// first we sort it in alphabetical order and then we reverse it  



// 8) Use .map to square each number :

// let arr = [1,2,3,4];
// // hum jo return karenge wahi new array mein jayega 
// let newarr = arr.map(function(val){
//     return val*val;
// });
// console.log(newarr);



// 9) use .filter to keep numbers greater than 10 :

// let arr = [5,12,8,20,3];
// // hum fat arrow function likhre hain 

// let newarr = arr.filter((val)=>{
//     return val>10;
// }); //true hoga toh newarr mein ajyega warna nhi 



// 10) use .reduce() to find the sum of this array :

// let arr = [10,20,30];

// let sum = arr.reduce(function(acc,val){
//     return acc+val;

// },0);
// console.log(sum);


// 12) use .find() to get the first number less than 10

// let arr = [12,15,3,8,20];

// let ans = arr.find(function(val){
//     return val<10;
// });
// console.log(ans);



// 13) Use .some() to check if any student has scored below 35:

// let arr = [45,60,28,90];
// // some hume true ya false dega ki kya koi bhi aisa student hai ya nhi 
// let some = arr.some(function(val){
//     return val<35;

// });
// console.log(some);


// 14) Use .every() to check if all numbers are even 

// let arr = [2,4,6,8,10];
// let eve = arr.every(function(val){
//     return val%2
// ===0;
// });
// console.log(eve);
// kya har banda remainder 0 derha hai 
// agar derha hai toh hi true waaps hoga 



// 15) Destructure this array to get the first name and last name 

// let fullname = ["harsh","sharma"];
// let[firstname,lastname] = fullname;



// MERGE TWO ARRAYS USING SPREAD OPERATOR 
// let a = [1,2];
// let b = [3,4];
// let c = [...a,...b];
// console.log(c);



// ADD INDIA TO THE START OF THIS ARRAY USING SPREAD

// let countries = ["usa", "uk"];
//  countries = ["india",...countries];
// console.log(countries);



// CLONE THIS ARRAY PROPERLY NOT BY REFERENCE 
// let arr = [1,2,3];
// let arr2 = [...arr];




// COMMON CONFUSION 

// splice vs slice 
// agar aapne splice use kiya toh original array ko change kardega and slice mein ek naya array retrun hoga jisme jo value nikaali wo hogi bas 


// map vs foreach
// jab foreach ka use karte ho toh har ek bande pe ja sakte hain array ke aur koi function chala sakte hain isme kuch return nhi karte 
//for each koi naya array nhi banata hai 
// map ek naya array banata hai aur usme jo hum return karwate hain function mein wo return karta hai  



// .sort()  
// .sort jab use kiya numeric array mein usne usko string banadiya 
// agar compare function provide nhi kiya toh 
// sahi tareeka 
// arr.sort((a,b)=> a-b);





// OBJECTS

// WHAT ARE OBJECTS 
// arrays aur objects mein farak 
// sheher ke bht saare dogs array banayenge 
// sheher ke saare ped array banayenge 
// ek harsh ki details chahiye toh object banayenge 
// kisi ek ke baar emein baat toh object 

// hota kya hai object 
// agar square bracket ki jagah curly braces banadiye toh its an object 
// let obj = {};
// ye ek blank object hai 

// let obj = {
//     name:"harsh",
//     age:25,
//     khaana: "dal chawal"
// };
// // ye hai object banane ka tareeka 

// //ab access kaise karenge object ko 
// // obj.name
// // obj.age 
// // obj['age']

// // do tareeke kyu hain

// let aa = "name";
// obj.aa //aisa likhdiya toh wo object ke andar dhundega aa ko uski value ko nhi 
// // isliye we write 
// obj[aa] //isse aa apni value mein convert hojayega
// // ye dom likhne time mak esense karega 


// // key value structure 
// name : "harsh" //isko kehte hain key -> name value->harsh 


// // NESTING AND DEEP OBJECT 
// // deep obj matlab it has many properties 


// const user  = {
//     name:"harsh",
//     address:{
//         city:"bhopal",
//         pin:302028,
//         location:{
//             lat:23.2,
//             lng:77.4,
//         },
//     },

// };
// user.address.location.lng;
// // ab agar locations likha hota lekin wo exist nhi karta toh ek error dega reading karke matlab lng mein nhi usk eek pehle wal emein error hai 


// // nesting means ek ke andar ek jo abhi kiya 


// // deep access
// // user.address.location.lng;


// // OBJECT DESTRUCTURING 
// // maanlete hain aapko ye baar baar deep access nhi likhna eg. 22 baar 

// // we can make it into variables 

// let {lat,lng} = user.address.locations;
// // same likhenge jinko bahr nikalna hai aur wahan pahuncha dena hai jahan se nikalna hai 
// // ab ye do new variables ban gye hain 

// // ab hum lng likhke sirf lng ki value ko access kar sakte hain baar baar toh pura wo likhna nhi padega deep access

// // isse hum kehte hain destructuring 




// // LOOP
// let obj = {
//     name:"harsh",
//     age:25,
//     email:"test@test.com",
// };


// // for in loop 
// for(let key in obj){
//     // aise hum objects pe loop karte hain 
//     // har baar ek ek key ka variable isse ke andar aayega key ki jagah kuch bhi naam rakh skate hain 
//     // har baar ek ek value key ke andar aayegi 
//     // for(variable in obj)

//     // maanlo hume key ki value chahiye 

//     // console.log(key);
//     // isse hume key mil jaati hai har baar key mein name age ye sab values ek ek karke aajati hai 

//     // ab hume value chahiye

//     // console.log(obj[key]);
//     // ab key ki value ek ek karke chnage hogi nam eki value aayegi pehle harsh phir next phir next 

   
//     // console.log(key,obj[key]);
// // dono cheezein saath mein print karwani ho toh 

// // console.log(object.keys(obj)); //ye kyta karta hai 
// // ye hanare obj ki saari keys ko ek array mein daaldeta hai 




// }


// // Object.keys(obj)
// // o/p
// // (3) ['name', 'age', 'email']




// // Object.entries(obj)
// // (3) [Array(2), Array(2), Array(2)]
// // 0: (2) ['name', 'harsh']
// // 1: (2) ['age', 25]
// // 2: (2) ['email', 'test@test.com']
// // length: 3
// // [[Prototype]]: Array(0)

// // ek array bana jiske andar phirse array hai aur isme array of arrays bana hai 


// // COPYING OBJECTS
// let obj2 = {...obj};
// // hum ek naya object create karhe hain aur obj ke saare cheezon ko spread kardega 
// // obj2 ekdum obj ki tarah hai 


// let obj2 = Object.assign({},obj) //basically ek blank object pass karte hain and jisse aapko pass karna hai wo 
// // same cheez hum spread se kar sakte hain toh ab ye use nhi karte 


// let obj2 = Object.assign({price:infinity},obj)
// // agar blank object rakhn eke wajay ye rakha toh 
// // ab obj2 mein ek extra property bhi add hojati hai obj ki props ke saath 


// DEEP CLONING
// agar object galti se bhi nested object ban gya
// let obj = {
//     name:"harsh",
//     age:25,
//     email:"test@test.com",
//     address:{
//         city:"bhopal",
//     },
// };

// ab aap isse copy karoge toh 
// let obj2 = {...obj};

// obj2.address.city = "indore";
// ab sirf obj2 ka city change hona chahiye but obj ka bhi city change hoke indore hogya
// kyun
// kyuki jab nested object hota hai toh sirf jo top level properties hoti hain wo as a copy jati hai and andar ki jo properties hain wo as a reference chali jati hai 
// toh isliye ye ek kharab tareeka hota hai copy karne ka jab nested object ho toh

// nested objects ko hume karna padta hai deep clone 
// hum iss object ko string ki form mein convert kardenge 
// // json string mein 
// JSON.stringify(obj)
// '{"name":"harsh","age":25,"email":"test@test.com","address":{"city":"indore"}}'

// // phir waaps laane ke liye object form  mein 
// JSON.parse('{"name":"harsh","age":25,"email":"test@test.com","address":{"city":"indore"}}')
// {name: 'harsh', age: 25, email: 'test@test.com', address: {…}}


// let obj2 = JSON.parse(JSON.stringify(obj));
// isse humne obj2 naam se obj ki ek copy banadi jisme koi bhi value reference nhi hai jo change ab obj2 mein hoga wo obj mein nhi hoga 


// obj2
// {name: 'harsh', age: 25, email: 'test@test.com', address: {…}}
// obj2.address.city="indore"
// 'indore'
// obj2
// {name: 'harsh', age: 25, email: 'test@test.com', address: {…}}address: {city: 'indore'}age: 25email: "test@test.com"name: "harsh"[[Prototype]]: Object
// obj
// {name: 'harsh', age: 25, email: 'test@test.com', address: {…}}address: {city: 'bhopal'}age: 25email: "test@test.com"name: "harsh"[[Prototype]]: Object




// stringify karne se hamara object string ban jata hai aur kyuki string banke parse hoke aaya object toh wo copy banke aayega 
// toh koi bhi hissa reference ka nhi reh jata reality mein wo include hota hai string ka part ban jata hai aur phir puri string parse hoti hai 
// this is how deep cloning works 




// OPTIONAL CHAINING AND COMPUTER PROPERTIES 

// jaise hum obj.address.city se bhopal ko access karhe hain 
// agar address ko change karke addresses kardiya aur still wahi likha obj.address.city toh error dega 

// obj?.address?.city 
// ab isse hum puch rhe hain agar obj ke andar address hai toh dena warna error mat dena uske andar city hai toh dena warna error mat dena toh wo 'undefined' return kardeta hai agar nhi hota hai 

// obj?.addresses?.city
// undefined


// COMPUTED PROPERTIES
// ek variable hai 
// let role = "admin";
// // aapko apne object mein jo variable ki value  hai uske naam se kuch banana hai 
// let obj = {
//     name:"harsh",
//     age:25,
//     email:"test@test.com",
//     address:{
//         city:"bhopal",
//     },
//     [role]: "harsh",
// };



// obj
// {name: 'harsh', age: 25, email: 'test@test.com', address: {…}, admin: 'harsh'}address: {city: 'bhopal'}admin: "harsh"age: 25email: "test@test.com"name: "harsh"[[Prototype]]: Object




//QUESTIONS 

// CREATE AN OBJECT FOR A STUDENT WITH NAME , AGE AND ISENROLLED 

// let obj = {
//     name:"harsh",
//     age:26,
//     isenrolled:true,
// };


// CAN AN OBJECT KEY BE A NUMBER OR BOOLEAN ? TRY THIS 

// const obj = {
//     true: "yes",
//     42:"answer",
// };
// console.log(obj[true]);


// ACCESS THE VALUE OF FIRSTNAME FRON THIS OBJECT 

// const user ={
//     "first-name":"harsh"
// };

// // user.firstname aise nhi kar sakte hume square bracket lagane padenge 
// user["first-name"];




// GIVEN A DYNAMIC KEY LET KEY = "AGE", HOW WILL YOU ACCESS USER[KEY]?

// let key = "age";
// const user = {
//     age :26,
// };

// aur hume jo bhi dynamicallly iski value hai wo access karni hai 

// user[key];
// key ki value kya hai age aur user mein age ki value kya hai 26 toh hume wo mil jayega 




// FROM THE OBJECT BELOW , PRINT THE LATITUDE :

// const locations = {
//     city:"bhopal",
//     coordinates:{
//         lat:23.2,
//         lng:77.4,
//     },
// };
// ans
// locations?.coordinates?.lat 


// DESTRUCTURE THE CITY AND LAT FROM THE LOCATION OBJECT ABOVE 

// let{city} = locations;
// let {lat} = locations.coordinates;





// DESTRUCTURE THE KEY FIRST-NAME AS A VARIABLE CALLED FIRSTNAME   

// const user ={
//     "first-name":"harsh"
// };

// let {"first-name":firstname} = user;
// hum first-name property ko bahr nikalrhe user se lekin usko firstname naam ke variable mein stor karhe 



// USE FOR IN LOOP TO LOG ALL KEYS IN THIS OBJECT 

// const course ={
//     title:"js",
//     duration:"4weeks",
// };

// for(let key in course){
//     console.log(key);
//     console.log(course[key]);
// }




// USE OBJECT.ENTRIES TO PRINT ALL KEY-VALUE PAIRS 
// title:js
// durstion:4weeks aise peint hona chahiye 

// const course ={
//     title:"js",
//     duration:"4weeks",
// };

// Object.entries(course) // ye aapko ek array dega jiske andar 2 arrays honge 

// Object.entries(course).forEach(function(val){
//     // har baar ek array milega val mein 
//     console.log(val[0]+ ":"+ val[1]);
//     // dusri baar waaps se val ek array hai 
// });




// COPY THI SOBJECT USIN GSPREAD OPERATOR 

// const original = {a:1,b:2};

// const copy = {...original};




// DEEP CLONE 
// const obj1 = {info: {score:80}};


// const clone = {...obj1};
// clone.info.score = 100;
// console.log(obj1.info.score); //?
// isme obj1 mein bhi change aajayega because wo reference pass hui thi value 
// deep cloning karni padegi


// let newobj = JSON.parse(JSON.stringify(obj1));
// newobj.info.score = 100;



// REWRITE THI SAFELY USING OPTIONAL CHAINING 

// const person = {};
// console.log(person.profile.name); // galat error dega 

// console.log(person?.profile?.name);




// USE A VARIABLE TO DYNAMICALLY ASSIGN A PROPERTY 

const key = "role";
let obj = {
    name:"harsh",
    [key]:"admin",
};
// key ke andar value aaygei role 

// DEEP COPY VS SHALLOW COPY 
// nested objects hmesha reference se jaate hain aur usko sirf stringify krke parse karke hi sahi se copy kar sakte hain 





























