/* ==========================
   TYPING ANIMATION
========================== */

const roles = [
"Frontend Developer",
"Responsive Web Designer",
"JavaScript Developer",
"UI Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

const typing =
document.getElementById("typing");

const current =
roles[roleIndex];

if(!deleting){

typing.textContent =
current.substring(0,charIndex++);

if(charIndex >
current.length){

deleting = true;

setTimeout(
typeEffect,
1500
);

return;

}

}else{

typing.textContent =
current.substring(0,charIndex--);

if(charIndex === 0){

deleting = false;

roleIndex++;

if(
roleIndex >= roles.length
){
roleIndex = 0;
}

}

}

setTimeout(
typeEffect,
deleting ? 50 : 100
);

}

typeEffect();

/* ==========================
   DARK MODE
========================== */

document
.getElementById("darkBtn")
.addEventListener(
"click",
()=>{

document.body
.classList.toggle("dark");

localStorage.setItem(
"theme",
document.body.classList.contains(
"dark"
)
);

}
);

window.addEventListener(
"load",
()=>{

const dark =
localStorage.getItem(
"theme"
);

if(dark === "true"){

document.body.classList.add(
"dark"
);

}

}
);

/* ==========================
   ADMIN LOGIN
========================== */

function openLogin(){

document
.getElementById(
"loginModal"
)
.style.display = "flex";

}

function login(){

const username =
document.getElementById(
"username"
).value;

const password =
document.getElementById(
"password"
).value;

if(
username === "admin" &&
password === "admin123"
){

document.getElementById(
"dashboard"
).style.display = "block";

document.getElementById(
"loginModal"
).style.display = "none";

alert(
"Admin Login Successful"
);

}else{

alert(
"Invalid Username or Password"
);

}

}

/* ==========================
   ADD PROJECT
========================== */
localStorage.clear();
location.reload();
function addProject(){

const title =
document.getElementById(
"projectTitle"
).value;

const desc =
document.getElementById(
"projectDesc"
).value;

if(
title === "" ||
desc === ""
){

alert(
"Fill all fields"
);

return;

}

const card =
document.createElement(
"div"
);

card.className = "card";

card.innerHTML = `
<h3>${title}</h3>
<p>${desc}</p>
`;

document
.getElementById(
"projectContainer"
)
.appendChild(card);

saveProjects();

document.getElementById(
"projectTitle"
).value = "";

document.getElementById(
"projectDesc"
).value = "";

updateStats();

}

/* ==========================
   ADD SKILL
========================== */

function addSkill(){

const skill =
document.getElementById(
"skillName"
).value;

if(skill === ""){

alert(
"Enter skill name"
);

return;

}

const card =
document.createElement(
"div"
);

card.className = "card";

card.innerHTML = skill;

document
.getElementById(
"skillsContainer"
)
.appendChild(card);

localStorage.setItem(
"skills",
document.getElementById(
"skillsContainer"
).innerHTML
);

document.getElementById(
"skillName"
).value = "";

updateStats();

}

/* ==========================
   ADD CERTIFICATE
========================== */

function addCertificate(){

const name =
document.getElementById(
"certificateName"
).value;

const provider =
document.getElementById(
"certificateProvider"
).value;

if(
name === "" ||
provider === ""
){

alert(
"Fill all fields"
);

return;

}

const card =
document.createElement(
"div"
);

card.className = "card";

card.innerHTML = `
<h3>${name}</h3>
<p>${provider}</p>
`;

document
.getElementById(
"certificateContainer"
)
.appendChild(card);

localStorage.setItem(
"certificates",
document.getElementById(
"certificateContainer"
).innerHTML
);

document.getElementById(
"certificateName"
).value = "";

document.getElementById(
"certificateProvider"
).value = "";

updateStats();

}

/* ==========================
   SAVE PROJECTS
========================== */

function saveProjects(){

localStorage.setItem(
"projects",
document.getElementById(
"projectContainer"
).innerHTML
);

}

/* ==========================
   PORTFOLIO STATS
========================== */

function updateStats(){

const projects =
document.querySelectorAll(
"#projectContainer .card"
).length;

const skills =
document.querySelectorAll(
"#skillsContainer .card"
).length;

const certificates =
document.querySelectorAll(
"#certificateContainer .card"
).length;

const stats =
document.getElementById(
"stats"
);

if(stats){

stats.innerHTML = `
<p><strong>Projects:</strong> ${projects}</p>
<p><strong>Skills:</strong> ${skills}</p>
<p><strong>Certificates:</strong> ${certificates}</p>
`;

}

}

/* ==========================
   LOAD SAVED DATA
========================== */

window.onload = () => {

const projects =
localStorage.getItem(
"projects"
);

const skills =
localStorage.getItem(
"skills"
);

const certificates =
localStorage.getItem(
"certificates"
);

if(projects){

document.getElementById(
"projectContainer"
).innerHTML =
projects;

}

if(skills){

document.getElementById(
"skillsContainer"
).innerHTML =
skills;

}

if(certificates){

document.getElementById(
"certificateContainer"
).innerHTML =
certificates;

}

updateStats();

};

/* ==========================
   CLOSE MODAL
========================== */

window.onclick =
function(event){

const modal =
document.getElementById(
"loginModal"
);

if(event.target === modal){

modal.style.display =
"none";

}

};