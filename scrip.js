function signup() {
     let user = document.getElementById("user").value;
     let pass = document.getElementById("pass").value;

     if(user === "" || pass == "") {
         alert("Please fill all fields ❗");
     } else {
         alert("Login Successfully ✅");
     }
 }
