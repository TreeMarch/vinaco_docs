const users = [
  { id: 1, name: "Trình", email: "trinh@example.com" },
  { id: 2, name: "Nam", email: "nam@example.com" },
  { id: 3, name: "Lan", email: "lan@example.com" },
];

const userInfo = users.map((user) => ({
  name: user.name,
  email: user.email,
}));

// console.log(userInfo);

//Lọc mảng theo điều kiện.
// Kết quả là một mảng chỉ chứa phần tử thỏa mãn điều kiện.
const students = [
  { name: "Trình", score: 9 },
  { name: "Nam", score: 7 },
  { name: "Lan", score: 8.5 },
];

const scholarship = students.filter((stu) => stu.score > 7);
console.log(scholarship);

//muốn tính tổng tiền.
const cart = [
  { product: "Laptop", price: 1500, qty: 1 },
  { product: "Chuột", price: 25, qty: 2 },
  { product: "Bàn phím", price: 50, qty: 1 },
];

const number = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const evenNumber = number.filter((nums) => nums % 2 === 0);
console.log("mang bth", number);
console.log("mang da loc", evenNumber);

const mapNum = [1, 4, 5, 3, 2, 4, 5];
const square = mapNum.map((numsMap) => numsMap * numsMap);
console.log("before square", mapNum);
console.log("after square", square);

const randomNum = [23, 34, 65, 85, 234, 3432];
const spliceNum = randomNum.splice(2, 4);
console.log(randomNum);
console.log(spliceNum);
