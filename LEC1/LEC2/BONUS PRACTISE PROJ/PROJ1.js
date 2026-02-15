// REAL TIME SEARCH FILTER BANAYENGE 

// bht saare users aayenge aur humne koi ek user choose kiya toh sirf uska card aana chahiye 

const users = [
  {
    name: "amisha rathore",
    pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
    bio: "silent chaos in a loud world 🖤🕊 | not for everyone"
  },
  {
    name: "kiara mehta",
    pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
    bio: "main character energy 🎬 | coffee > everything ☕✨"
  },
  {
    name: "isha oberoi",
    pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
    bio: "walking through dreams in doc martens 🖤 | late night thinker"
  },
  {
    name: "Ojin Oklawa",
    pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "lost in pixels & poetry ✨"
  },
 {
  name: "riya kapoor",
  pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500",
  bio: "soft heart, strong mind 🌷 | chasing sunsets & goals"
},
{
  name: "aarav malhotra",
  pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
  bio: "building dreams with code 💻 | midnight hustler"
},
{
  name: "zara khan",
  pic: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=500",
  bio: "art in chaos 🎨 | vibing to lo-fi & life"
}

];

function showusers(arr) {
  const container = document.querySelector(".cards-container");
  container.innerHTML = ""; //pehle jo bhi hai sabko remove kardiya 

  arr.forEach(user => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.className = "bg-img";
    img.src = user.pic;

    const blurredLayer = document.createElement("div");
    blurredLayer.className = "blurred-layer";
    blurredLayer.style.backgroundImage = `url(${user.pic})`;

    const content = document.createElement("div");
    content.className = "content";

    const heading = document.createElement("h3");
    heading.textContent = user.name;

    const paragraph = document.createElement("p");
    paragraph.textContent = user.bio;

    content.appendChild(heading);
    content.appendChild(paragraph);

    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    container.appendChild(card);
  });
}

// showusers(["harsh"]) //isse sirf ek user arr mein aayega 
showusers(users); //arr mein saare users aaye 



// now if we write harsh we should get all the users with name harsh 
let inp = document.querySelector(".search-input");
inp.addEventListener("input",function(){
    // console.log(inp.value);

    // users hamare saare users hain ab humne newusers array mein wo users nikaale hain filter karke jo return true karega agar input kiya user ka starting name users mein se kisise match hota hai toh return hoga true aur wo newusers array mein chala jayega 
    // filter ek blank array banata hai aur jaise return true milta hai wo user uss blank array mein jata rehta hai 
      let newusers = users.filter((user)=>{
    //    return user.name.startsWith(inp.value);

    return user.name.toLowerCase().startsWith(inp.value.toLowerCase());
    // handled the case sensitivity

    });


    // ab har baar jab new users aayenge toh aap showusers mein apne new users pass kardena 
    // showusers(newusers);
    // ab waaps wo pura function chalega aur filtered users show hojayenge 

    // 👇 if no users match
  if (newusers.length === 0) {
    const container = document.querySelector(".cards-container");
    container.innerHTML = "<h2 style='color:white'>Users not found</h2>";
  } 
  else {
    showusers(newusers);
  }
});

// 1) saare users show karana 
// 2) filter karna har baar input karne pe 
// 3) show karna filtered users 

