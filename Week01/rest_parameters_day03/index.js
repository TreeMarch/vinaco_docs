function greeting(greeting, ...names) {
  return names.map((name) => `${greeting}, ${name}!`).join("");
}

console.log(greeting("Hello", "Alice", "Bob", "Charlie"));
console.log(greeting("Hi", "Dave"));

function sumAll(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log(sumAll(1, 2, 3, 4, 5));

function multiply(factor, ...numbers) {
  return numbers.map((num) => num * factor).join(",");
}
console.log(multiply(2, 1, 2, 3));

function joinStrings(separator, ...strings) {
  return strings.join(separator);
}
console.log(joinStrings(", ", "apple", "banana", "cherry"));

function buildUrl(baseUrl, ...paths) {
  return baseUrl + "/" + paths.join("/");
}
console.log(buildUrl("http://example.com", "users", "123", "profile"));

function logMessages(level, ...messages) {
  return messages.forEach((msg) => console.log(`[${level}] ${msg}`));
}
console.log(logMessages("INFO", "Server started", "Listening on port 3000"));

// Tính tổng các số với reduce
const sum = (...numbers) => numbers.reduce((total, num) => total + num, 0);
console.log(sum(1, 3, 1, 2, 123, 12));

