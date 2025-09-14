function login(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "admin" && password === "123456") {
        resolve({ id: 1, name: "admin" });
      } else {
        reject("login failed");
      }
    }, 1200);
  });
}

function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        "iphone",
        "ipad",
        "macbook",
        "airpods",
        "apple watch",
        "imac",
        "homepod",
      ]);
    }, 1000);
  });
}

function placeOrder(product) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`${product} - ORDER SUCCESS`);
    }, 1000);
  });
}

function makePayment(order) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`${order} - PAYMENT SUCCESS`);
    });
  });
}

// 🔥 Viết lại bằng async/await và Promise.allSettled
async function orderProcess() {
  try {
    const user = await login("admin", "123456");
    const product = await getProducts();
    const selectedProducts = product.filter(() => Math.random() > 0.5);
    console.log("📦 Các sản phẩm được chọn:", selectedProducts);

    // Nếu không chọn được sản phẩm nào thì chọn ít nhất 1 cái
    if (selectedProducts.length === 0) {
      selectedProducts.push(
        product[Math.floor(Math.random() * product.length)]
      );
    }
    // 🔥 Đặt hàng và thanh toán song song bằng Promise.all
    const payments = await Promise.allSettled(
      selectedProducts.map(async (product) => {
        const order = await placeOrder(product);
        const payment = await makePayment(order);
        return `🎉 Hoàn tất đơn hàng: ${payment} - ${product}`;
      })
    );
    payments.forEach((res, index) => {
      if (res.status === "fulfilled") {
        console.log(res.value);
      } else {
        console.error(
          `❌ Đơn hàng ${selectedProducts[index]} thất bại: ${res.reason}`
        );
      }
    });
  } catch (e) {
    console.error(e);
  }
}

orderProcess();
