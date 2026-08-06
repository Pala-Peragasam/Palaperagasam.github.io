const navlist = document.querySelector("nav > ul");
const menubtn = document.querySelector(".menu");

menubtn.addEventListener("click",function(){
    navlist.classList.toggle("active");
});


navlist.querySelectorAll("a").forEach(link =>{
    link.addEventListener("click", () =>{
        navlist.classList.remove("active")
    });
});


const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

function showError (input, errorId, message){
    document.getElementById(errorId).textContent = message;
    input.classList.add("invalid");
    input.classList.remove("valid");
}

function clearError(input, errorId){
    document.getElementById(errorId).textContent ="";
    input.classList.remove("invalid")
    input.classList.add("valid")
}

function validateName(){
    if (nameInput.value.trim().length < 2){
        showError(nameInput, "nameError", "Name must be at least 2 characters.")
        return false;
    }
    clearError(nameInput, "nameError")
    return true
}

function validateEmail(){
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(emailInput.value.trim())){
        showError(emailInput, "emailError", "Enter a valid email address.")
        return false
    }
    clearError(emailInput,"emailError")
    return true
}

function validataeMessage(){
    if (messageInput.value.trim().length < 10){
        showError(messageInput, "messageError", "Message must be at least 10 characters.")
        return false;
    }
    clearError(messageInput, "messageError")
    return true
}

nameInput.addEventListener("blur", validateName)
emailInput.addEventListener("blur", validateEmail)
messageInput.addEventListener("blur", validataeMessage)

form.addEventListener("submit", async function(e){
    e.preventDefault();
    const isNamevalid = validateName();
    const isEmailvalid = validateEmail();
    const isMessagevalid = validataeMessage();

    if (isNamevalid && isEmailvalid && isMessagevalid){
        const formData = new FormData(form);
        try{
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {"Accept":"application/json"},
                body: formData
            });
            const result = await response.json();
            if (result.success){
                form.reset();
                document.querySelectorAll("#contactForm input, #contactForm textarea")
                    .forEach(el => el.classList.remove("valid"));
                alert("Thanks! Your Message has been Send.");
            }
            else{
                alert("Something Went Wrong, Please Try Again Later.");
            }
        }
        catch(error){
            alert("Network Error. Please Check Your Internet Connection and Try Again.")
        }
    }
})


const projectCards = document.querySelectorAll(".deepguard");

projectCards.forEach(card => {
    const titleE1 = card.querySelector("h1");
    titleE1.addEventListener("click", () => {
        card.classList.toggle("open");
    })
})


document.getElementById("year").textContent = new Date().getFullYear();