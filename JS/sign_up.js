let User_Data = JSON.parse(localStorage.getItem("User_Data")) || [];

// =====================================================================================================
// DATA GET TO HTML 
// =====================================================================================================

const Name = document.getElementById("name");
const Email = document.getElementById("email");
const Password = document.getElementById("password");
const ConfirmPassword = document.getElementById("confirmPassword");
const Submit = document.getElementById("createAccountBtn");
const Sign_Up_Form = document.getElementById("signupForm");
const TogglePassword = document.getElementById("togglePassword");
const ToggleConfirmPassword = document.getElementById("toggleConfirmPassword");


// ERROR

const NameError = document.getElementById("NameError");
const EmailError = document.getElementById("EmailError");
const PasswordError = document.getElementById("PasswordError");
const ConfirmPasswordError = document.getElementById("ConfirmPasswordError");

// =====================================================================================================
// DATA GET TO HTML  END........................................
// =====================================================================================================


// =====================================================================================================
// VALIDATION FOR ALL INPUT FILEDSSS
// =====================================================================================================


// NAME VALIDATION.....................................

function NameValidation() {
    const value = Name.value.trim();

    if (value === "") {

        NameError.textContent = "Please Enter Your Name";
        Name.closest(".input-box").classList.add("error");
        Name.closest(".input-box").classList.remove("success");

        return false;
    }

    if (value.length <= 3) {

        NameError.textContent = "Name Must Be Grethar Then 3 Character";
        Name.closest(".input-box").classList.add("error");
        Name.closest(".input-box").classList.remove("success");

        return false;
    }

    NameError.textContent = "";
    Name.closest(".input-box").classList.add("success");
    Name.closest(".input-box").classList.remove("error");

    return true;


};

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
    Email.closest(".input-box").classList.remove("error");

    return true;

};

// Password Validation..........................................

function PasswordValidation() {

    const value = Password.value.trim();
    const PasswordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (value === "") {

        PasswordError.textContent = "Please Enter Your Password";
        Password.closest(".input-box").classList.add("error");
        Password.closest(".input-box").classList.remove("success");

        return false;
    }

    if (!PasswordPattern.test(value)) {
        PasswordError.textContent = "Password must be at least 8 characters long and include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character";
        Password.closest(".input-box").classList.add("error");
        Password.closest(".input-box").classList.remove("success");
        return false;
    }

    PasswordError.textContent = "";
    Password.closest(".input-box").classList.add("success");
    Password.closest(".input-box").classList.remove("error");

    return true;

};

// ConfirmPassword Validation..........................................

function ConfirmPasswordValidation() {

    const PasswordValue = Password.value.trim();
    const ConfirmPasswordValue = ConfirmPassword.value.trim();

    if (ConfirmPasswordValue === "") {

        ConfirmPasswordError.textContent = "Please Enter Your ConfirmPassword";
        ConfirmPassword.closest(".input-box").classList.add("error");
        ConfirmPassword.closest(".input-box").classList.remove("success");

        return false;
    }

    if (PasswordValue !== ConfirmPasswordValue) {

        ConfirmPasswordError.textContent = "Password DoesNot Match";
        ConfirmPassword.closest(".input-box").classList.add("error");
        ConfirmPassword.closest(".input-box").classList.remove("success");

        return false;
    }

    ConfirmPasswordError.textContent = "";

    ConfirmPassword.closest(".input-box").classList.add("success");
    ConfirmPassword.closest(".input-box").classList.remove("error");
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

// ToggleConfirmPassword Validation..........................................

function ToggleConfirmPasswordValidation() {

    if (ConfirmPassword.type === "password") {

        ConfirmPassword.type = "text";

        ToggleConfirmPassword.classList.remove("fa-eye");
        ToggleConfirmPassword.classList.add("fa-eye-slash");

    } else {

        ConfirmPassword.type = "password";

        ToggleConfirmPassword.classList.remove("fa-eye-slash");
        ToggleConfirmPassword.classList.add("fa-eye");

    }
};

// CheckDuplicateEmail Validation..........................................

function CheckDuplicateEmail() {
    for (item of User_Data) {
        if (item.Email === Email.value.trim()) {
            EmailError.textContent = "Email Already Exists";
            Email.closest(".input-box").classList.add("error");
            Email.closest(".input-box").classList.remove("success");

            return false;
        }

    }
    EmailError.textContent = "";
    Email.closest(".input-box").classList.add("success");
    Email.closest(".input-box").classList.remove("error");

    return true;
};

// ResetData Validation..........................................

function ResetData() {
    Name.value = "";
    Email.value = "";
    Password.value = "";
    ConfirmPassword.value = "";

    Name.classList.remove("input-success");
    Email.classList.remove("input-success");
    Password.classList.remove("input-success");
    ConfirmPassword.classList.remove("input-success");
}

// =====================================================================================================
// VALIDATION FOR ALL INPUT FILEDSSS  ENDS..........................................
// =====================================================================================================


// =====================================================================================================
// ADD EVENTLISTENER................................
// =====================================================================================================

Name.addEventListener("input", NameValidation);
Email.addEventListener("input", EmailValidation);
Password.addEventListener("input", PasswordValidation);
ConfirmPassword.addEventListener("input", ConfirmPasswordValidation);
TogglePassword.addEventListener("click", TogglePasswordValidation);
ToggleConfirmPassword.addEventListener("click", ToggleConfirmPasswordValidation);

// =====================================================================================================
// ADD EVENTLISTENER ENDS.......................................................
// =====================================================================================================



// =====================================================================================================
// SUBMIT FUNCTION  .......................................................
// =====================================================================================================

Sign_Up_Form.addEventListener("submit", function (e) {
    e.preventDefault();

    const IsNameValid = NameValidation();
    const IsEmailValid = EmailValidation();
    const IsPasswordValid = PasswordValidation();
    const IsConfirmPasswordValid = ConfirmPasswordValidation();

    if (IsNameValid === false || IsEmailValid === false || IsPasswordValid === false || IsConfirmPasswordValid === false) {
        e.preventDefault();

    } else {

        const Check = CheckDuplicateEmail();

        if (Check === false) {
            return
        }

        let id;

        if (User_Data.length === 0) {
            id = 1;
        } else {
            id = User_Data[ User_Data.length - 1 ].id + 1;
        }

        const Data = {
            id: id,
            Name: Name.value,
            Email: Email.value,
            Password: Password.value,
            ConfirmPassword: ConfirmPassword.value,
        }



        User_Data.push(Data);
        localStorage.setItem("User_Data", JSON.stringify(User_Data));
        alert("Form Submit Successfully...")
        ResetData();
        console.log(User_Data);
        window.location.href = "login.html"

    }
})

