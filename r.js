let title = document.getElementById('title')
let nameField = document.getElementById('nameFeild')
let signinBtn = document.getElementById('signinBtn')
let signupBtn = document.getElementById('signupBtn')

signupBtn.onclick = function(){
    title.innerHTML = "sign Up"
    nameField.style.display = "black"
}
signinBtn.onclick = function(){
    title.innerHTML = "login"
    nameField.style.display = "none"
}
