function renderProductDetail(product) {
  const detail = document.getElementById("product-detail");
  detail.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="info">
      <h2>${product.name}</h2>
      <p>${product.description || "Không có mô tả"}</p>
      <strong>${product.price || 0}₫</strong>
      <button id="addToCartBtn">Thêm vào giỏ hàng</button>
    </div>
  `;//Hiển thị chi tiết của một sản phẩm ra giao diện HTML

  // Gắn sự kiện cho nút
  document.getElementById("addToCartBtn").addEventListener("click", () => {
    addToCart(product);
  });
}

function getProductIdFromURL() {// hàm Lấy id của sản phẩm từ URL hiện tại.
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}
//gọi API lấy danh sách các danh mục và sản phẩm.
async function fetchProductById(id) {
  try {
    const response = await fetch("https://sonnguyen2005.pythonanywhere.com/api/summer/categories");
    const data = await response.json();

    for (const category of data.categories) {
      const found = category.products.find((p) => p.id == id);
      if (found) {
        renderProductDetail(found);
        return;
      }
    }

    document.getElementById("product-detail").innerHTML = "Không tìm thấy sản phẩm.";
  } catch (error) {
    console.error("Lỗi tải sản phẩm:", error);
    document.getElementById("product-detail").innerHTML = "Lỗi tải sản phẩm.";
  }
}

function addToCart(product) {
  const currentUser = localStorage.getItem("currentUser");
  if (!currentUser) {
    alert("❌ Bạn cần đăng nhập để thêm sản phẩm vào giỏ!");
    return;
  }

  let allCarts = JSON.parse(localStorage.getItem("cart")) || [];
  let userCartObj = allCarts.find(c => c.user === currentUser);

  if (!userCartObj) {
    userCartObj = {
      user: currentUser,
      cart: []
    };
    allCarts.push(userCartObj);
  }

  const existingProduct = userCartObj.cart.find(p => p.id === product.id);
  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    product.quantity = 1;
    userCartObj.cart.push(product);
  }

  // Cập nhật lại
  allCarts = allCarts.map(c => c.user === currentUser ? userCartObj : c);
  localStorage.setItem("cart", JSON.stringify(allCarts));
  alert("✅ Đã thêm vào giỏ hàng!");
}

const productId = getProductIdFromURL();
const localData = localStorage.getItem("selectedProduct");

if (localData) {
  const product = JSON.parse(localData);
  if (product.id == productId) {
    renderProductDetail(product);
  } else {
    fetchProductById(productId);
  }
} else {
  fetchProductById(productId);
}