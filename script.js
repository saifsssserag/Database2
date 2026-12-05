let usernumber
let ii=0
let users = JSON.parse(localStorage.getItem("users")) || [];
let name=document.getElementById("name");
let gmail=document.getElementById("gmail");
let password=document.getElementById("password");
let error1=document.getElementById("error1");
let error2=document.getElementById("error2");
let error3=document.getElementById("error3");
let error4=document.getElementById("error4");
let error5=document.getElementById("error5");
let error6=document.getElementById("error6");
let checkpass=document.getElementById("checkbox");
function datasaver(){
  let haserror = false;
  if (name.value == ""){
    haserror = true;
    error1.innerHTML = "Please fill the name";
    error1.style.color = "red";
    name.style.borderColor = "red";
  } else {
    error1.innerHTML = "";
    name.style.borderColor = "";
  }
  if (name.value.length > 0 && name.value.length < 3){
    haserror = true;
    error2.innerHTML = "Name must contain atleast 3 characters";
    error2.style.color = "red";
    name.style.borderColor = "red";
  } else {
    error2.innerHTML = "";
  }
  if (haserror == false){
    name.style.borderColor=""
  }
  if (gmail.value == ""){
    haserror=true
    error3.innerHTML="Please fill the gmail"
    error3.style.color="red"
    gmail.style.borderColor="red"
  } else {
    error3.innerHTML=""
    gmail.style.borderColor=""
  }
  if (!gmail.value.endsWith("@gmail.com")){
    haserror=true
    error4.innerHTML="Gmail must end with: @gmail.com"
    error4.style.color="red"
    gmail.style.borderColor="red"
  } else {
    error4.innerHTML=""
    gmail.style.borderColor=""
  }
  if (password.value == ""){
    haserror=true
    error5.innerHTML="Please fill the password"
    error5.style.color="red"
    password.style.borderColor="red"
  } else {
    error5.innerHTML=""
    password.style.borderColor=""
  }
  if (password.value.length > 0 && password.value.length < 8){
    haserror=true
    error6.innerHTML="Password must contain atleast 8 characters"
    error6.style.color="red"
    password.style.borderColor="red"
  } else {
    error6.innerHTML=""
  }
  if (haserror==false){
    password.style.borderColor=""
  }
  let result = users.some(function(gmail){
    return users.gmail == gmail.value
  })
  if (result && gmail.value.endsWith("@gmail.com")){
    haserror=true
    error7.innerHTML="This gmail is used"
    error7.style.color="red"
    gmail.style.borderColor="red"
  } else {
    error7.innerHTML=""
    gmail.style.borderColor=""
  }
  if (haserror == true){
    return;
  }
  users.push({
    usernumber:usernumber,
    name:name.value,
    gmail:gmail.value,
    password:password.value
  })
  localStorage.setItem("users", JSON.stringify(users));
  ii++
  usernumber="user number " + ii
  console.log("Name: " + name.value)
  console.log("Gmail: " + gmail.value)
  console.log("Password: " + password.value)
}
function showpassword(){
  checkpass.checked == true ? password.type="text" : password.type="password"
}
console.table(users)