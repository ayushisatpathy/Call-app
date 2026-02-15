// WRITE A BMI CALCULATOR 
function bmi(weight, height){
    return weight/ (height * height);
}
console.log(bmi(69,1.7).toFixed(2));
// tofixed se precision fix karte hain jaise point ke baad kitna points chahiye 



//Create a reusable discount calculator (HOF)

function discountcalculator(discount){
    return function(price){
        return price - price * (discount/100);
    }
}

// let discounter = discountcalculator(10);
// console.log(discounter(200));

let ten = discountcalculator(10);
let twenty = discountcalculator(20);

console.log(ten(1200));
console.log(twenty(1200));

// hume jitna percent off karana hoga utna kara sakte hain making it reusable 
// humne ek function banaya jisme hum koi value pass kar sakte hain aur wo ek naya function dega ten mein aur twenty mein aur jab bhi aap ten mein aur twenty mein khudki ek value pass karoge toh wo uss  purani value pe kaam karega 



// eg.
function counter(){
    let count = 0;
    return function(){
        count++;
        return count;
    };
}

let c = counter(); 
// c jo hai wo andar wala function chalayega jis function ko counter return karha hai 
console.log(c()); //ye dega 1 
console.log(c()); //2
console.log(c());//3
console.log(c());//4

// har baar jab hum counter chalate hain top level wala function wo har baar ek naye count ko janam deta hai jo ki 0 se start hota hai 
// aur counter se nikla hua function jab chalate ho toh count apni value yaad rakh pata hai 

let d = counter(); // ye humne counter ko call kiya toh waaps ek count ka janam hua 
// jiski value 0 hai 
console.log(d()); //ye dega 1 
console.log(d()); //2
console.log(d());//3
console.log(d());//4

// jab jab counter chalaoge toh count ki ek copy dega jiski value 0 hai jaise ki d ko chalaya toh uski ek copy hai aur c ki apni copy hogi 
// aur jab jab d ko chalaya toh andar ka function chala 

// these are closures 




// Create a pure function to transform a value 
function double(val){
    return val*2;
}
console.log(double(5));




// Create IIFE to isolate variables
(function(){
    const password = "secret password";
    console.log(password);
    // humne ek variable banadiya andar jisko hum sirf andar access kar sakte hain bahr nhi 
}
)();

console.log(password); //bahr wali value print karane pe error aayega 
// IIFE  se hum private variables create kar sakte hain 


// COMMON CONFUSIONS 
// 1) arrow vs regular functions 
// puraane js versions mein function keyword exist karta hai and new js mein fat arrow function exist karta hai 
// this keyword se samajh aayega 
// jab bhi functions bana rhe ho aap fat arrow use kar sakte ho sivaye object banane time 
// objects ke andar jab bhi aapke pass ek key hogi jiski value ek function hogi yahan pe aap fat arrow function ka use nhi kar sakte kyuki isse this keyword apna value lose kardega 

const obj = {
    value: 42,
    regular : function(){ return this.value;},
    arrow: ()=> this.value

};




// 2) Functions hoisting and temporal dead zone 
 greet ();
 function greet() {} //works

 greet ();
 const greet = () => {}; //error dega 
// yahan par humne function keyword use karne ke wajaye ek fat arrow banaya jo asa function expression banaya hai and that will give you error 
// kyuki jab bhi aap koi const variable, let var ka use karte ho wahan hoisting perform hoti hai hoisting aapke variable mein agar aap var ka istemaal karhe ho toh value undefined deti hai 
// ya phir aap let ya const ka istemaal karhe ho toh value tdz mein rehti hai aur aap usse tab tak use nhi kar sakte jab tak aap uss const ki value define na kardo 

// iss case mein kya horha tha 
// const baadme define horha hai toh error dega 
// when we use function keyword use karoge toh hoiting hoti hai and function baadm edeclare karo toh bhi koi dikkat nhi hai but jab aap const let ya var ka use karoge you cannot call the function before creating it 





//  Closures aur hof mein kya farak hai 
// hof bhi functions ko return karte hain and closures bhi 
// ek function agar andar se return karha hai ek function toh ye function hof hai 
// closure hamesha returning function ke andar ek variable ka use karega jo parent function mein hona chahiye 
function abcd(){
    let a = 0;
    return function(){
        console.log(a);
    }
} //isme hum parent function ke variable a ka use returning function mein karhe hain 

// Closures simple bhasha mein function returning function hai but returning function jo hai it will use some variable of the parent function 



