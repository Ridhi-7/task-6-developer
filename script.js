const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("messageError").textContent = "";
    document.getElementById("successMessage").textContent = "";

    if(name === ""){
        document.getElementById("nameError").textContent = "Name is required";
        valid = false;
    }

    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

    if(email === ""){
        document.getElementById("emailError").textContent = "Email is required";
        valid = false;
    } else if(!emailRegex.test(email)){
        document.getElementById("emailError").textContent = "Enter a valid email";
        valid = false;
    }

    if(message === ""){
        document.getElementById("messageError").textContent = "Message is required";
        valid = false;
    }

    if(valid){
        document.getElementById("successMessage").textContent = "Form submitted successfully!";
        form.reset();
    }
});
