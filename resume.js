// Define Variables
let myName = "Brady";
let title = "Student";
let education = "Oral Roberts University";
let experience = "OSSAA Referee, Groundskeeper, and Busboy";
let skills = ["athletics", "Math", "Video Games"];
function showFunFact() {
  alert("Fun Fact: I love playing sports!");
}
// Connect Variables to the HTML (ligaments)
document.getElementById("my-name").textContent = myName;
document.getElementById("title").textContent = title;
document.getElementById("experience").textContent = experience;
document.getElementById("education").textContent = education;
