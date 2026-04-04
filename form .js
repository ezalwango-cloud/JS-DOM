const signUpForm = document.getElementById("signup-form");

const messageInput = document.getElementById("message-area");

signUpForm.addEventListener("submit",function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = email.value.trim();

    if (name === "") {
        messageArea.textcontent = "please enter your name";
        messageArea.style.color = "Red";
   } else if (email === "") {
    messageArea.textcontent = "please enter your email";
    messageArea.style.color = "Red";
   }else {
    messageArea.textcontent = "Thank you for signing up,"
   }
    
})
