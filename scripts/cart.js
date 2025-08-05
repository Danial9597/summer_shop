function loadCart() {
  const currentUser = localStorage.getItem("currentUser");
  const allCarts = JSON.parse(localStorage.getItem("cart")) || [];//Lấy toàn bộ giỏ hàng (của tất cả người dùng) từ localStorage
  const container = document.getElementById("cart-container");// Lấy phần tử HTML (thường là 1 <div>) có id cart-container — nơi sẽ hiển thị nội dung giỏ hàng.

  // Tìm giỏ hàng của người dùng hiện tại
  const userCartObj = allCarts.find(c => c.user === currentUser);
  const cart = userCartObj ? userCartObj.cart : [];

  if (cart.length === 0) {
    container.innerHTML = "<p>🕳️ Giỏ hàng đang trống.</p>";
    return;
  }

  container.innerHTML = "";

  cart.forEach(product => {
    const item = document.createElement("div");//Tạo ra một thẻ <div> mới để chứa 1 sản phẩm
    item.className = "cart-item";

    item.innerHTML = `
      <img src="${product.image || 'images/default.jpg'}" alt="${product.name}">
      <div class="cart-info">
        <h3>${product.name}</h3>
        <p>${product.description || ""}</p>
        <strong>${product.price}₫</strong>
        <p>Số lượng: ${product.quantity}</p>
      </div>
    `;

    container.appendChild(item);
  });// vòng lặp để duyệt qua từng sản phẩm trong mảng cart
}

window.addEventListener("DOMContentLoaded", loadCart);//giúp giỏ hàng hiển thị ngay khi người dùng mở trang.