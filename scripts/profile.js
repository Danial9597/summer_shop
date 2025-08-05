let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");
let fullName = document.getElementById("fullName");
let userId = null;
let avatar = document.getElementById("avatar");
let spanUser = document.getElementById("user_span");

//lấy currentuser tuef localStorage điền vào các ô iput trên form
function loadUser() {
  const userData = JSON.parse(localStorage.getItem("currentUser")) || {};

  userId = userData.id ?? null;

  username.value = userData.username ?? "";
  email.value = userData.email ?? "";
  password.value = userData.password ?? "";
  fullName.value = userData.fullname ?? "";

  avatar.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
    userData.username ?? ""
  )}`;

  const strong = document.createElement("strong");
  strong.textContent = userData.username ?? "";
  spanUser.appendChild(strong);
}

//lưu dữ liệu chỉnh sửa
function saveUser() {
  // if (userId === null) {
  //   alert("User ID not found.");
  //   return;
  // }

  const updatedUser = {
    // id: userId,
    username: username.value.trim(),
    email: email.value.trim(),
    password: password.value,
    fullname: fullName.value.trim(),
  };

  // Cập nhật currentUser
  localStorage.setItem("currentUser", JSON.stringify(updatedUser));

  // Cập nhật users
  let users = JSON.parse(localStorage.getItem("users")) || [];

  const index = users.findIndex((user) => user.email === email.value);
  if (index !== -1) {
    localStorage.setItem("users", JSON.stringify(users));
    alert("User info saved successfully!");
  } else {
    alert("User not found");
  }
}
//mockUserData();
function logoutUser() {
  // Xóa thông tin người dùng khỏi localStorage
  localStorage.removeItem("currentUser");

  // Chuyển hướng về trang đăng nhập
  window.location.href = "../html/dangnhap.html"; // đổi lại đường dẫn phù hợp
}
