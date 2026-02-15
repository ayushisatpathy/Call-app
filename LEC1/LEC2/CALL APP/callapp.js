// 1) new cards create karne hain 
// 2)data localstorage mein save karna hai 
// 3) localstorage se hi cards ko show karna hai 
// 4)buttons ko handle karna hai 
// 5)filters ko handle karna hai


// ALL VARIABLES AND DOC SELECTIONS
// let addNote = document.querySelector("#add-note");
// let formContainer = document.querySelector(".form-container");
// let closeForm = document.querySelector(".closeForm");


// // we marked all the inputs required so it will ask ki kuch na kuch toh likho 

// // we made queryselector for all the fields in the form 
// // FORM
// const form = document.querySelector("form");

// // INPUT FIELDS
// const imageURLInput = document.querySelector('input[type="url"]');
// const fullNameInput = document.querySelector('input[placeholder="Enter full name"]');
// const homeTownInput = document.querySelector('input[placeholder="Enter home town"]');
// const purposeInput = document.querySelector('input[placeholder="e.g., Quick appointment note"]');

// // RADIO BUTTONS (Category)
// const categoryRadios = document.querySelectorAll('input[name="category"]');

// // SUBMIT BUTTON
// const submitBtn = document.querySelector(".submit-btn");


// // CODE STARTS HERE 

// function savetolocalstorage(obj){
//     // aisa ho sakta hai localstorage mein already koi cards ho 
//     // toh hum array save karne ke wajay ek obj save karte hain 
//     // tasks hatado we dont need it 

//     // sabse pehle purana localstorage data nikaalo 

//     if(localStorage.getItem("tasks") === null){
//         let oldtasks = [];
//         // matlab koi storage nhi hai 
//         // toh old tasks blank hai aur nya task isike top pe daalna hai 
//         // toh hamara array of objects banega and hum usse phir stringify karenge 
//         oldtasks.push(obj);
//         JSON.stringify(oldtasks);
//         // then hum isse localstorage mein save karenge 
//         localStorage.setItem("tasks",JSON.stringify(oldtasks) );
//     }
//     else{
//         // agar wo null nhi hua toh uske top pe new tasks add karne hain 
//         let oldtasks = localStorage.getItem("tasks");
//         oldtasks = JSON.parse(oldtasks);
//         // toh ab ye ek actual array ban chuka hai 
//         oldtasks.push(obj);
//         localStorage.setItem("tasks", JSON.stringify(oldtasks));
//     }



// }


// addNote.addEventListener("click",function(){
//     formContainer.style.display = "initial";
//     // isse mera form dikhne lagega 

// });

// // now we want that close click ho aur form close hojaye 
// closeForm.addEventListener("click", function(){
//     formContainer.style.display = "none";
// });

// // now we need a function which checks that all the fields are validated or not 

// form.addEventListener("submit",function(evt){
//     evt.preventDefault();
//     // form jab submit ho toh page reload nhi ho 

//     // we check that the image url input is not blank 
//     // trim saare blank spaces ko trim kardeta hai matlab hata deta hai 
//   const imageURL = imageURLInput.value.trim();
//   const fullName = fullNameInput.value.trim();
//   const homeTown = homeTownInput.value.trim();
//   const purpose = purposeInput.value.trim();
//   let selected = false; //by default 
//   categoryRadios.forEach(function(cat){
//       // hume har baar ek category milegi
//       console.dir(cat);//dir mein jaake dekho toh checked naam ki property true hogi 
//       // toh jispe checked true aayega wahi hamara selected hai category 
//       if(cat.checked){
//           selected = cat.value;
//       }
  
//   });

//   if(imageURL === ""){
//     alert("Please enter an Image URL ");
//     return;
//   }
//   if (fullName === "") {
//   alert("Please enter Full Name");
//   return;
// }

// // ✅ Home Town validation
// if (homeTown === "") {
//   alert("Please enter Home Town");
//   return;
// }

// // ✅ Purpose validation
// if (purpose === "") {
//   alert("Please enter Purpose");
//   return;
// }
// // so return ke aage ka code nhi dikhega 
// // wo ek blank dekhega toh alert deke wahi se return 

// // category radios include all the categories and hume check karna hai ki wo category selected hai ki nhi so we use foreach 


// if(!selected){
//     alert("please select a category");
//     return;
// }

// savetolocalstorage({
//     imageURL,
//     fullName,
//     purpose,
//     homeTown,
//     selected,
// });

// form.reset();
// formContainer.style.display = "none";
// });


// ab saara data ek array mein daalna padega 
// const tasks = []; //by default koi task nhi hai aur yhi localstorage mein bhi save karna hai 

// abhi blank array hai par kabhi na kabhi kuch dikhane ko hoga , jab kuch dikhane ko hoga wo localstorage mein save karenge 


// now we want to show the cards 

// let stack = document.querySelector(".stack");
//  let upBtn = document.querySelector("#upBtn");
// let downBtn = document.querySelector("#downBtn");













// ===============================
// ELEMENTS
// ===============================
let addNote = document.querySelector("#add-note");
let formContainer = document.querySelector(".form-container");
let closeForm = document.querySelector(".closeForm");

let stack = document.querySelector(".stack");
let upBtn = document.querySelector("#upBtn");
let downBtn = document.querySelector("#downBtn");

const form = document.querySelector("form");

const imgInput = form.querySelector('input[type="url"]');
const nameInput = form.querySelectorAll('input[type="text"]')[0];
const townInput = form.querySelectorAll('input[type="text"]')[1];
const purposeInput = form.querySelectorAll('input[type="text"]')[2];

const categoryRadios = form.querySelectorAll(
  'input[name="category"]'
);

// ===============================
// LOCAL STORAGE SAVE
// ===============================
function saveToLocalStorage(obj) {
  let oldTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  oldTasks.push(obj);
  localStorage.setItem("tasks", JSON.stringify(oldTasks));
}

// ===============================
// SHOW / HIDE FORM
// ===============================
addNote.onclick = () => {
  formContainer.style.display = "flex";
};

closeForm.onclick = () => {
  formContainer.style.display = "none";
};

// ===============================
// FORM SUBMIT
// ===============================
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let selected = null;
  categoryRadios.forEach(r => {
    if (r.checked) selected = r.value;
  });

  const task = {
    imgValue: imgInput.value.trim(),
    nameValue: nameInput.value.trim(),
    townValue: townInput.value.trim(),
    purposeValue: purposeInput.value.trim(),
    selected
  };

  if (!task.imgValue || !task.nameValue || !task.townValue || !task.purposeValue || !selected) {
    alert("Please fill all fields");
    return;
  }

  saveToLocalStorage(task);

  form.reset();
  formContainer.style.display = "none";

  showCards(); // refresh UI
});

// ===============================
// CREATE CARD
// ===============================
function createCard(task) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
      <img src="${task.imgValue}" class="avatar"/>

      <div class="card-info">
        <h3>${task.nameValue}</h3>

        <div class="info-row">
          <span class="label">Home town</span>
          <span class="value">${task.townValue}</span>
        </div>

        <div class="info-row">
          <span class="label">Purpose</span>
          <span class="value">${task.purposeValue}</span>
        </div>
      </div>

      <div class="card-actions">
        <button class="call-btn">
          <i class="ri-phone-fill"></i> Call
        </button>
        <button class="msg-btn">Message</button>
      </div>
  `;

  return card;
}

// ===============================
// SHOW CARDS
// ===============================
function showCards() {
  stack.innerHTML = ""; // clear old cards

  let allTasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

  allTasks.forEach(task => {
    stack.appendChild(createCard(task));
  });

  updateStack();
}

showCards();

// ===============================
// STACK EFFECT (LIKE IMAGE)
// ===============================
function updateStack() {
  const cards = document.querySelectorAll(".stack .card");

  cards.forEach((card, index) => {

    if (index < 3) {
      card.style.display = "block";
      card.style.zIndex = 3 - index;
      card.style.transform =
        `translateY(${index * 10}px) scale(${1 - index * 0.02})`;
      card.style.opacity = `${1 - index * 0.1}`;
    } else {
      card.style.display = "none";
    }

  });
}


// ===============================
// NAVIGATION BUTTONS
// ===============================
upBtn.onclick = () => {
  const last = stack.lastElementChild;
  if (last) {
    stack.insertBefore(last, stack.firstElementChild);
    updateStack();
  }
};

downBtn.onclick = () => {
  const first = stack.firstElementChild;
  if (first) {
    stack.appendChild(first);
    updateStack();
  }
};
