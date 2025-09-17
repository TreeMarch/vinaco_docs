import axios from "axios";

// async function getPost() {
//   try {
//     const res = await axios.get("https://jsonplaceholder.typicode.com/posts/1");
//     const { title, body } = res.data;
//     console.log(`Title: ${title}`);
//     console.log(`Body: ${body}`);
//     console.log(res.data);
//   } catch (error) {
//     console.log("Error fetching posts:", error.message);
//   }
// }
// getPost();

// async function createPost() {
//   try {
//     const res = await axios.post("https://jsonplaceholder.typicode.com/posts", {
//       title: "hello world",
//       body: "this is my first post",
//       userId: 1,
//     });
//     console.log("Post created", res.data);
//   } catch (error) {
//     console.log("Error creating post:", error.message);
//   }
// }
// createPost();

// async function updatePost() {
//   try {
//     const res = await axios.put(
//       "https://jsonplaceholder.typicode.com/posts/1",
//       {
//         id: 1,
//         title: "Updated Title",
//         body: "Updated Body",
//         userId: 1,
//       }
//     );
//     console.log("post updated", res.data);
//   } catch (e) {
//     console.log("Error updating post:", e.message);
//   }
// }

// updatePost();

// async function deletePost() {
//   try {
//     const res = await axios.delete(
//       "https://jsonplaceholder.typicode.com/posts/1"
//     );
//     console.log("Post deleted", res.data);
//   } catch (error) {
//     console.log("Error deleting post:", error.message);
//   }
// }
// deletePost();

// ============

async function getUsers() {
  let isLoading = true;
  console.log("🔄 Đang tải dữ liệu...");
  try {
    const res = await axios.get("https://jsonplaceholder.typicode.com/users");
    console.log("✅ Dữ liệu nhận được:", res.data.slice(1, 3));
  } catch (error) {
    console.log("❌ Lỗi khi GET dữ liệu:", error.message);
  } finally {
    isLoading = false;
    console.log("⏹️ Kết thúc tải dữ liệu");
  }
}
getUsers();

async function createUser() {
  try {
    const res = await axios.post("https://jsonplaceholder.typicode.com/users", {
      name: "John Doe",
      username: "johndoe",
      email: "email@gmail.com",
    });
    console.log(res.data);
  } catch (error) {
    console.log("send error", error);
  }
}


