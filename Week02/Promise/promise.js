// const { error } = require("console");

// // basic promise
// const myPromise = new Promise((resolve, reject) => {
//   const success = true;
//   if (success) {
//     resolve("success");
//   } else {
//     reject("false");
//   }
// });

// myPromise
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error))
//   .finally(() => console.log("done"));

//FAKE API trả về một Promise
// function fakeApi() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const ok = Math.random() > 0.5;
//       if (ok) {
//         resolve({ id: 1, name: "Alice" });
//       } else {
//         reject("loading failed");
//       }
//     }, 1500);
//   });
// }

// fakeApi()
//   .then((data) => console.log("detail:", data))
//   .catch((err) => console.log("error:", err))
//   .finally(() => console.log("COMPLETE"));

// function getDataFromServer(callback) {
//   setTimeout(() => {
//     const data = { id: 1, name: "Alice" };
//     callback(data);
//   }),
//     2000;
// }

// function displayData(data) {
//   console.log("detail:", data);
// }

// getDataFromServer(displayData);

// ===================================================================
function login(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "admin" && password === "123456") {
        resolve({ id: 1, name: "admin " });
      } else {
        reject("login failed");
      }
    }, 2000);
  });
}

function getProduct() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["iphone", "ipad", "macbook"]);
    }, 1500);
  });
}

function makePayment(order) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`${order} - payment success`);
    }, 1000);
  });
}

function placeOrder(product) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`${product} - order success`);
    });
  });
}
// 🔥 Viết lại bằng Promise chaining
login("admin", "123456")
  .then((user) => {
    return getProduct();
  })
  .then((products) => {
    return placeOrder(products[3]);
  })
  .then((order) => {
    return placeOrder(order);
  })
  .then((order) => {
    return makePayment(order);
  })
  .then((result) => {
    console.log("final result:", result);
  })
  .catch((error) => {
    console.error("error:", error);
  });
