console.log("STRING METHOD");

function reverseFunction(string) {
  return string.split("").reverse().join("");
}
// console.log(reverseFunction("TRAN TRONG TRINH"));

function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

// console.log(isPalindrome("lady"));
// console.log(isPalindrome("madam"));

function solveQuadratic(a, b, c) {
  if (a === 0) {
    console.log("khong phai? phuong trinh bac hai");
  }
  const delta = b * b - 4 * a * c;
  if (delta < 0) {
    console.log("phuong trinh vo nghiem");
  } else if (delta === 0) {
    const x = -b * (2 * a);
    console.log(`phong trinh co nghiem kep ${x}`);
  } else {
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b + Math.sqrt(delta)) / (2 * a);
    console.log(`Phương trình có 2 nghiệm phân biệt: x1 = ${x1},x2 = ${x2}`);
  }
}
solveQuadratic(1, -3, 2);
