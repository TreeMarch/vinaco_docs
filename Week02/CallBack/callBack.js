function getDbFromServer(callback) {
  setTimeout(() => {
    const data = { id: 1, name: "Alice" };
    callback(data);
  }, 2000);
}

function displayData(data) {
  console.log(data);
}

getDbFromServer(displayData);
