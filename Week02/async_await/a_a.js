// function fakeApi() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve({ message: "Success" });
//     }, 1000);
//   });
// }

// async function fetchFakeApi() {
//   try {
//     const data = await fakeApi();
//     console.log("detail:", data);
//   } catch (e) {
//     console.error("error", e);
//   }
// }

// fetchFakeApi();

// ==================================================================
async function loadUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const user = await res.json();
    console.log("LIST OF USER", user);
    console.log("FIRST USER", user[0]);
  } catch (error) {
    console.error(error);
  }
}
loadUsers();
