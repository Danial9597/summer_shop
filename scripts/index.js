// 👉 Gắn sự kiện cho liên kết "MY ACCOUNT"
const accountLink = document.getElementById("accountLink");

accountLink.addEventListener("click", function (e) {
  e.preventDefault(); // Ngăn trình duyệt chuyển trang mặc định

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (currentUser) {
    // Nếu đã đăng nhập → chuyển sang trang hồ sơ
    window.location.href = "../html/profile.html";
  } else {
    // Nếu chưa đăng nhập → chuyển sang trang đăng ký
    window.location.href = "../html/dangky.html";
  }
});


// 👉 Hàm gọi API để lấy danh sách sản phẩm từ server

async function fetchProducts() {
  try {
    const response = await fetch("https://sonnguyen2005.pythonanywhere.com/api/summer/categories");
    const data = await response.json();
    console.log("Dữ liệu API:", data);

    const productList = document.getElementById("product-list");
    productList.innerHTML = "";

    data.categories.forEach((category) => {
      if (category.products && category.products.length > 0) {
        category.products.forEach((product) => {
          const productItem = document.createElement("div");
          productItem.classList.add("product");

          productItem.innerHTML = `
            <a href="product.html?id=${product.id}" class="product-link" data-product='${JSON.stringify(product)}'>
              <img src="${product.image || 'images/default.jpg'}" alt="${product.name}">
              <h3>${product.name}</h3>
            </a>
            <p>${product.description || ''}</p>
            <strong>${product.price || 0}₫</strong>
          `;
          productList.appendChild(productItem);// thêm phần tử HTML (productItem) vào trong phần tử cha (productList).
        });
      }
    });

    // ✅ Gắn sự kiện click lưu vào localStorage
    document.addEventListener("click", (e) => {
      const link = e.target.closest(".product-link");
      if (link) {
        const data = link.dataset.product;
        if (data) {
          localStorage.setItem("selectedProduct", data);
        }
      }
    });

  } catch (error) {
    console.error("Lỗi khi gọi API:", error);
  }
}

// 👉 Gọi hàm lấy sản phẩm khi trang được tải xong
window.addEventListener("DOMContentLoaded", fetchProducts);

//chatbox
 const chatbox = document.getElementById("chatbox");
  const chatForm = document.getElementById("chatForm");
  const closeChat = document.getElementById("closeChat");
  const sendChat = document.getElementById("sendChat");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  // Mở form
  chatbox.addEventListener("click", () => {
    chatForm.style.display = "flex";
  });

  // Đóng form
  closeChat.addEventListener("click", () => {
    chatForm.style.display = "none";
  });

  // Gửi tin nhắn
  sendChat.addEventListener("click", () => {
    const message = chatInput.value.trim();
    if (!message) return;

    // Hiển thị tin nhắn người dùng
    const userMsg = document.createElement("div");
    userMsg.className = "chat-msg user";
    userMsg.textContent = message;
    chatMessages.appendChild(userMsg);

    // Xoá input
    chatInput.value = "";

    // Cuộn xuống tin nhắn mới
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Giả lập phản hồi sau 1s
    setTimeout(() => {
      const botMsg = document.createElement("div");
      botMsg.className = "chat-msg bot";
      botMsg.textContent = "💁 Cảm ơn bạn! Chúng tôi sẽ phản hồi sớm nhất.";
      chatMessages.appendChild(botMsg);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
  });