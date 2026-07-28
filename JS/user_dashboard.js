const CurrentUser = JSON.parse(localStorage.getItem("CurrentUser"));
const tableBody = document.getElementById("tableBody");
const logout = document.getElementById("logout");
const User_Data = JSON.parse(localStorage.getItem("User_Data")) || [];

function DisplayData() {
    tableBody.innerHTML = "";


    const row = document.createElement("tr");

    const td1 = document.createElement("td");
    td1.textContent = CurrentUser.Name;
    row.appendChild(td1);


    const td2 = document.createElement("td");
    td2.textContent = CurrentUser.Email;
    row.appendChild(td2);


    const td3 = document.createElement("td");
    td3.textContent = CurrentUser.Password;
    row.appendChild(td3);


    const td4 = document.createElement("td");

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.dataset.id = CurrentUser.id;
    editBtn.dataset.action = "edit";
    editBtn.classList.add("edit-btn");


    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.dataset.id = CurrentUser.id;
    deleteBtn.dataset.action = "delete";
    deleteBtn.classList.add("delete-btn");

    td4.appendChild(editBtn);
    td4.appendChild(deleteBtn);

    row.appendChild(td4);

    tableBody.append(row);


};

DisplayData();

logout.addEventListener("click", function () {
    localStorage.removeItem("CurrentUser");
    window.location.href = "login.html";

});

tableBody.addEventListener("click", function (e) {

    // ===========================
    // EDIT BUTTON
    // ===========================

    const editbtn = e.target.closest(".edit-btn");

    if (!editbtn) {

        const id = Number(editbtn.dataset.id);

        if (CurrentUser.id === id) {
            window.location.href = "update.html";
        }

        return;
    }

    // ===========================
    // DELETE BUTTON
    // ===========================

    const deletebtn = e.target.closest(".delete-btn");

    if (!deletebtn) {
        return;
    }

    const id = Number(deletebtn.dataset.id);

    if (CurrentUser.id === id) {

        const check = confirm("Are you sure you want to delete your account?");

        if (!check) {
            return;
        }

        // Current User ku User_Data ru remove kariba
        const NewUserData = User_Data.filter(function (item) {
            return item.id !== id;
        });

        // LocalStorage Update
        localStorage.setItem("User_Data", JSON.stringify(NewUserData));

        // Current User Delete
        localStorage.removeItem("CurrentUser");

        alert("Account Deleted Successfully");

        window.location.href = "sign_up.html";
    }

});


