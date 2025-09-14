// lay list POST tu JSONPlaceholder

async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = res.json();
  console.log(data);
}
getPosts();

async function getFirstUser() {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/1`);
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    const nameUser1 = data.name;
    const emailUser1 = data.email;
    console.log(`Name: ${nameUser1} - Email: ${emailUser1}`);
  } catch (error) {
    console.error("Error fetching user:", error.message);
  }
}

getFirstUser();

// async function createPost() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       title: "hello world",
//       body: "this is my first post",
//       userId: 1,
//     }),
//   });
//   const data = await res.json();
//   console.log(data);
// }

// createPost();

async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    data.forEach((user) => {
      console.log(`Name: ${user.name} - Email: ${user.email}`);
    });
  } catch (error) {
    console.error("Error fetching users:", error.message);
  }
}
