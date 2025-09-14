function createCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter());
console.log(counter());
console.log(counter());

function createStorage(intValue) {
  let value = intValue;
  return {
    get: function () {
      return value;
    },
    set: function (newValue) {
      value = newValue;
    },
  };
}

const storage = createStorage(10);
console.log(storage.get());
storage.set(20);
console.log(storage.get());
