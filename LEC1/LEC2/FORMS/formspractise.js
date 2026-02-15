let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("form");

form.addEventListener("submit",function(dets){
    dets.preventDefault();
    const result = document.querySelector("#resultmessage");
    result.textContent = "";
    result.style.display = "none";

    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";
    // pehle blank kardo 
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

   let emailans =  emailRegex.test(email.value);
   let passwordans =  passwordRegex.test(password.value);

   let isValid = true;//by default true rhega aur koi condition false hoti hai toh isko false kardenge 

//    ab jo bhi fail hua 
// ya chal gya 
// false aane pe ye code chalega 
if(!emailans){
    document.querySelector("#emailError").textContent = "Email is incorrect";
    document.querySelector("#emailError").style.display = "initial";
    isValid =  false;  
}

if(!passwordans){
    document.querySelector("#passwordError").textContent = "Password is incorrect";
    document.querySelector("#passwordError").style.display = "initial";
    isValid = false;
    

}

if(isValid){
    // na email galat na password
     result.textContent = "Everything is correct";
        result.style.display = "block";
        result.style.color = "green";
}
// I chose field-level validation feedback instead of a global error message to reduce redundancy and improve user clarity.

})


// value vs textcontent 
// .value hamesha input ke liye use hota hai 
// textcontent kisi element ka text bahr nikaalne ke liye use hota hai 
