// =====================================================================================================
// DATA GET TO HTML 
// =====================================================================================================

const LoginForm = document.getElementById("LoginForm");
const Email = document.getElementById("Email");
const Password = document.getElementById("Password");
const TogglePassword = document.querySelector("#togglePassword i");
const User_Data = JSON.parse(localStorage.getItem("User_Data")) || [];


// ERROR

const EmailError = document.getElementById("EmailError");
const PasswordError = document.getElementById("PasswordError");


// =====================================================================================================
// VALIDATION FOR ALL INPUT FILEDSSS
// =====================================================================================================


// Email Validation..........................................

function EmailValidation() {

    const value = Email.value.trim();
    const EmailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (value === "") {
        EmailError.textContent = "Please Enter Your Email";
        Email.closest(".input-box").classList.add("error");
        Email.closest(".input-box").classList.remove("success");

        return false;

    }

    if (!EmailPattern.test(value)) {

        EmailError.textContent = "Please Enter Your Valid Email";
        Email.closest(".input-box").classList.add("error");
        Email.closest(".input-box").classList.remove("success");

        return false;
    }

    EmailError.textContent = "";
    Email.closest(".input-box").classList.add("success");
    Email.closest(".input-box").classList.remove("error")

    return true;

};


// Password Validation..........................................

function PasswordValidation() {

    const value = Password.value.trim();


    if (value === "") {

        PasswordError.textContent = "Please Enter Your Password";
        Password.closest(".input-box").classList.add("error");
        Password.closest(".input-box").classList.remove("success");

        return false;
    }

    PasswordError.textContent = "";
    Password.closest(".input-box").classList.add("success");
    Password.closest(".input-box").classList.remove("error")

    return true;

};

// TogglePassword Validation..........................................

function TogglePasswordValidation() {

    if (Password.type === "password") {

        Password.type = "text";

        TogglePassword.classList.remove("fa-eye");
        TogglePassword.classList.add("fa-eye-slash");

    } else {

        Password.type = "password";

        TogglePassword.classList.remove("fa-eye-slash");
        TogglePassword.classList.add("fa-eye");

    }

};

function Passwordreset() {
    Password.value = "";
    Password.classList.remove("input-success");
    Password.classList.remove("input-error");
    PasswordError.textContent = "";

}

// =====================================================================================================
// VALIDATION FOR ALL INPUT FILEDSSS ENDS...............................................
// =====================================================================================================



// =====================================================================================================
// ADD EVENTLISTENER................................
// =====================================================================================================


Email.addEventListener("input", EmailValidation);
Password.addEventListener("input", PasswordValidation);
TogglePassword.addEventListener("click", TogglePasswordValidation);


// =====================================================================================================
// ADD EVENTLISTENER ENDS.......................................................
// =====================================================================================================




// =====================================================================================================
// SUBMIT FUNCTION.......................................................
// =====================================================================================================

LoginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const IsEmailValid = EmailValidation();
    const IsPasswordValid = PasswordValidation();

    if (IsEmailValid === false || IsPasswordValid === false) {
        return;
    };

    let EmailFound = false;

    for (let item of User_Data) {
        if (item.Email === Email.value.trim()) {
            EmailFound = true;

            if (item.Password === Password.value.trim()) {

                alert("Login Successfully");
                localStorage.setItem("CurrentUser", JSON.stringify(item));
                window.location.href = "user_deshboard.html";

                return;
            } else {
                PasswordError.textContent = "Incorrect Password";
                Password.closest(".input-box").classList.add("error");
                Password.closest(".input-box").classList.remove("success");

                return;
            };
        };
    };

    if (EmailFound === false) {
        EmailError.textContent = "Email Not Registered";
        Passwordreset();
        Email.closest(".input-box").classList.add("error");
        Email.closest(".input-box").classList.remove("success");
        Password.closest(".input-box").classList.add("error");
        Password.closest(".input-box").classList.remove("success");
    }
});
