// export function reverse(str) {
//   return str.split("").reverse().join("");
// }

// export function isPalindrome(str) {
//   const reversed = reverse(str);
//   return str === reversed;
// }

// export default function toUpper(str) {
//   return str.toUpperCase();
// }

export class StringUtils {
  toUpper(string) {
    return string.toUpperCase();
  }
  reverse(string) {
    return string.split("").reverse().join("");
  }
  isPalindrome(string) {
    const reversed = this.reverse(string);
    return string === reversed;
  }
}
