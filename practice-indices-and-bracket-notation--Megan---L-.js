// Task 1: Create a multi-dimensional array (3 shelves x 3 items each)
let library = [
  ["The Hobbit", "1984", "Inception"],
  ["Pride and Prejudice", "The Matrix", "Interstellar"],
  ["Moby Dick", "Avatar", "The Great Gatsby"]
];

// Task 2: Access and log all elements using bracket notation with numbers
console.log(library[0][0]);
console.log(library[0][1]);
console.log(library[0][2]);
console.log(library[1][0]);
console.log(library[1][1]);
console.log(library[1][2]);
console.log(library[2][0]);
console.log(library[2][1]);
console.log(library[2][2]);

// Task 3: Access and log all elements using variables as indices
for (let row = 0; row < library.length; row++) {
  for (let item = 0; item < library[row].length; item++) {
    console.log(library[row][item]);
  }
}

// Task 4: Print all items on the second shelf (index 1)
for (let i = 0; i < library[1].length; i++) {
  console.log(library[1][i]);
}
