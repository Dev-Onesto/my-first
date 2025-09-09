const adminID = "ADM/000/0470";
const regex = /^(CSC)\/((1[89]|2[0-5])u)\/(0*[1-9][0-9]{0,3}|0*5000)$/;

document.getElementById("login-form").addEventListener("submit", function(e) {
   e.preventDefault();
   const id = document.getElementById("id-space").value.trim();
   
   
   if (id === adminID) {
     alert("Welcome Admin!");
     localStorage.setItem("isAdmin", true);
     window.location.href = "index.html";
     return;
   }

   if (!regex.test(id)) {
     alert("Invalid ID format!\nExample: CSC/20u/0034");
     return;
   }

   alert("Login successful with ID: " + id);
   localStorage.setItem("isAdmin", false);
   window.location.href = "index.html"; 
 });