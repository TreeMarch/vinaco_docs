// import { add, sub, multi, d } from "./math.js";
// import toUpper,{ reverse, isPalindrome } from "./string.js";

// console.log("=== Demo math.js ===");
// console.log("5 + 3 =", add(5, 3));
// console.log("5 - 3 =", sub(5, 3));
// console.log("5 * 3 =", multi(5, 3));
// console.log("6 / 3 =", d(6, 3));

// console.log("\n=== Demo string.js ===");
// console.log("toUpper('hello') =", toUpper("hello"));
// console.log("reverse('hello') =", reverse("hello"));
// console.log("isPalindrome('madam') =", isPalindrome("madam"));
import { MathUtils } from "./math.js";
import { StringUtils } from "./string.js";

const math = new MathUtils();
const stringUtils = new StringUtils();

console.log("=== Demo math.js ===");
console.log("5 + 3 =", math.add(5, 3));
console.log("5 - 3 =", math.sub(5, 3));
console.log("5 * 3 =", math.multi(5, 3));
console.log("6 / 3 =", math.d(6, 3));

console.log("\n=== Demo StringUtils ===");
console.log("toUpper('hello') =", stringUtils.toUpper("hello"));
console.log("reverse('hello') =", stringUtils.reverse("hello"));
console.log("isPalindrome('madam') =", stringUtils.isPalindrome("madam"));
