// export function add(x, y) {
//   return x + y;
// }

// export function sub(x, y) {
//   return x - y;
// }

// export function multi(x, y) {
//   return x * y;
// }

// export function d(x, y) {
//   if (y === 0) throw new Error("Can not divide by zero");
//   return x / y;
// }
export class MathUtils {
  add(x, y) {
    return x + y;
  }
  sub(x, y) {
    return x - y;
  }
  multi(x, y) {
    return x * y;
  }
  d(x, y) {
    if (y === 0) {
      throw new Error("Can not divide by zero");
    }
    return x / y;
  }
}
