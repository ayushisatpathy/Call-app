// overall progress = 3 sec 
// 100% karwane ke liye 3000 milisec mein se har 30 ms pe progress hona chahiye 




let count =0;
let seconds = 5;
let progress = document.querySelector(".progress-fill");
let percentText = document.querySelector("#percentText");

let int = setInterval(function(){
    if(count<=99){
        count++;
        // ab badhe hue counter ki value mujhe css mein reflect karni hai 
        progress.style.width = `${count}%`;
        percentText.textContent = `${count}%`;
    }
    else{
        document.querySelector(".title").textContent = "Downloaded.";
        clearInterval(int);
    }
    
},(seconds*1000)/100);

let alertBanner = document.createElement("div");
alertBanner.textContent = "Download Started!";
alertBanner.classList.add("alert-banner");

document.body.prepend(alertBanner);

setTimeout(() => {
    alertBanner.remove();
}, 3000);
// uss div ka display none bhi kar sakte the 



