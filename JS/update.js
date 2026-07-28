const CurrentUser = JSON.parse(localStorage.getItem("CurrentUser"));
const User_Data = JSON.parse(localStorage.getItem("User_Data")) || [];

const Name = document.getElementById("Name");
const Email = document.getElementById("Email");
const Password = document.getElementById("Password");
const ConfirmPassword = document.getElementById("ConfirmPassword");
const CancelBtn = document.getElementById("CancelBtn");

const UpdateForm = document.getElementById("UpdateForm");

// Error
const NameError = document.getElementById("NameError");
const EmailError = document.getElementById("EmailError");
const PasswordError = document.getElementById("PasswordError");
const ConfirmPasswordError = document.getElementById("ConfirmPasswordError");

// Toggle
const TogglePassword = document.querySelector("#togglePassword i");
const ToggleConfirmPassword = document.querySelector("#toggleConfirmPassword i");

const NameBox = Name.parentElement;
const EmailBox = Email.parentElement;
const PasswordBox = Password.parentElement;
const ConfirmPasswordBox = ConfirmPassword.parentElement;

// =========================
// Auto Fill
// =========================

Name.value = CurrentUser.Name;
Email.value = CurrentUser.Email;
Password.value = CurrentUser.Password;
ConfirmPassword.value = CurrentUser.Password;


// =========================
// Validation
// =========================

function NameValidation() {

    const value = Name.value.trim();

    if (value === "") {

        NameError.textContent = "Please Enter Your Name";

        NameBox.classList.add("input-error");
        NameBox.classList.remove("input-success");

        return false;
    }

    if (value.length <= 3) {

        NameError.textContent = "Name Must Be Greater Than 3 Characters";

        NameBox.classList.add("input-error");
        NameBox.classList.remove("input-success");

        return false;
    }

    NameError.textContent = "";

    NameBox.classList.add("input-success");
    NameBox.classList.remove("input-error");

    return true;
}

function EmailValidation() {

    const value = Email.value.trim();

    const EmailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (value === "") {

        EmailError.textContent = "Please Enter Your Email";

        EmailBox.classList.add("input-error");
        EmailBox.classList.remove("input-success");

        return false;
    }

    if (!EmailPattern.test(value)) {

        EmailError.textContent = "Please Enter Valid Email";

        EmailBox.classList.add("input-error");
        EmailBox.classList.remove("input-success");

        return false;
    }

    EmailError.textContent = "";

    EmailBox.classList.add("input-success");
    EmailBox.classList.remove("input-error");

    return true;
}
function PasswordValidation() {

    const value = Password.value.trim();

    const PasswordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (value === "") {

        PasswordError.textContent = "Please Enter Your Password";

        PasswordBox.classList.add("input-error");
        PasswordBox.classList.remove("input-success");

        return false;
    }

    if (!PasswordPattern.test(value)) {

        PasswordError.textContent =
            "Password must contain Uppercase, Lowercase, Number & Special Character";

        PasswordBox.classList.add("input-error");
        PasswordBox.classList.remove("input-success");

        return false;
    }

    PasswordError.textContent = "";

    PasswordBox.classList.add("input-success");
    PasswordBox.classList.remove("input-error");

    return true;
}

function ConfirmPasswordValidation() {

    if (ConfirmPassword.value.trim() === "") {

        ConfirmPasswordError.textContent = "Please Enter Confirm Password";

        ConfirmPasswordBox.classList.add("input-error");
        ConfirmPasswordBox.classList.remove("input-success");

        return false;
    }

    if (Password.value.trim() !== ConfirmPassword.value.trim()) {

        ConfirmPasswordError.textContent = "Password Does Not Match";

        ConfirmPasswordBox.classList.add("input-error");
        ConfirmPasswordBox.classList.remove("input-success");

        return false;
    }

    ConfirmPasswordError.textContent = "";

    ConfirmPasswordBox.classList.add("input-success");
    ConfirmPasswordBox.classList.remove("input-error");

    return true;
}


// =========================
// Toggle Password
// =========================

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

}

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

function CheckDuplicateEmail() {
    for (item of User_Data) {
        if(item.Email === Email.value.trim() && item.id !== CurrentUser.id) {
            EmailError.textContent = "Email Already Exists";
            EmailBox.classList.add("input-error");
            EmailBox.classList.remove("input-success");

            return false;
        }

    }
    EmailError.textContent = "";
    EmailBox.classList.add("input-success");
    EmailBox.classList.remove("input-error");
    return true;
};


// =========================
// Event Listener
// =========================

Name.addEventListener("input", NameValidation);
Email.addEventListener("input", EmailValidation);
Password.addEventListener("input", PasswordValidation);
ConfirmPassword.addEventListener("input", ConfirmPasswordValidation);
CancelBtn.addEventListener("click",function(){
    window.location.href = "user_deshboard.html";
})

document
    .getElementById("togglePassword")
    .addEventListener("click", TogglePasswordValidation);

document
    .getElementById("toggleConfirmPassword")
    .addEventListener("click", ToggleConfirmPasswordValidation);


// =========================
// Submit
// =========================

UpdateForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const IsNameValid = NameValidation();
    const IsEmailValid = EmailValidation();
    const IsPasswordValid = PasswordValidation();
    const IsConfirmPasswordValid = ConfirmPasswordValidation();

    if (
        !IsNameValid ||
        !IsEmailValid ||
        !IsPasswordValid ||
        !IsConfirmPasswordValid
    ) {

        return;

    } else {

        const check = CheckDuplicateEmail();

        if (!check) {
            return;
        };

        for (item of User_Data) {

            if (item.id === CurrentUser.id) {

                item.Name = Name.value;
                item.Email = Email.value;
                item.Password = Password.value;
                item.ConfirmPassword = ConfirmPassword.value;

                CurrentUser.Name = Name.value;
                CurrentUser.Email = Email.value;
                CurrentUser.Password = Password.value;
                CurrentUser.ConfirmPassword = ConfirmPassword.value;

                localStorage.setItem("User_Data", JSON.stringify(User_Data));

                localStorage.setItem("CurrentUser", JSON.stringify(CurrentUser));

                alert("Profile Updated Successfully");

                window.location.href = "user_deshboard.html";

                break;
            }

        }

    }

});