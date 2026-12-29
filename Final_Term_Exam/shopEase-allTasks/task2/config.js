// Personal numbers from the exam paper.
// CHANGE N to the last two digits of your roll number.
const N = 31;

module.exports = {
  N,
  P: (N % 5) + 8,  // number of products to seed
  Q: (N % 5) + 3,  // max quantity of one product in a cart (Task 4)
  T: N * 100       // free shipping from this amount (Task 5)
};
