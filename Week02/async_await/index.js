function login(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "admin" && password === "123456") {
        resolve({ id: 1, name: "admin " });
      } else {
        reject("login failed");
      }
    }, 1500);
  });
}

function getProduct() {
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
      resolve(`${product} - order success`);
    }, 500);
  });
}
function makePayment(order) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`${order} - payment success`);
    }, 1000);
  });
}

// 🔥 Viết lại bằng async/await
async function orderProcess() {
  try {
    const user = await login("admin", "123456");
    const products = await getProduct();
    // ============================================================
    const selectProduct = products.filter(() => Math.random() > 0.5);
    if (selectProduct.length === 0) {
      selectedProduct.push(
        products[Math.floor(Math.random() * products.length)]
      );
    }
    for (const product of selectProduct) {
      const order = await placeOrder(product);
      const payment = await makePayment(order);
      console.log(`final payment: ${payment} - (${product})`);
    }
  } catch (error) {
    console.error(error);
  }
}

orderProcess();
