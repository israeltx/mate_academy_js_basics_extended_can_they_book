function canTheyBook(adultsCount = 0, childrenCount = 0) {
 if (adultsCount === 0) { return false }
 
 if (childrenCount > 0) {
   if (childrenCount / adultsCount !== 2) { return false}
 }

 if (adultsCount + childrenCount > 8) { return false }

 return true
}

//Test cases
console.log(canTheyBook(0, 2)); // false - 0 adultos, 2 crianças. Violação das regras.
console.log(canTheyBook(2, 4)); // true - 2 adultos, 4 crianças. A reserva é permitida.
console.log(canTheyBook(2));    // true - 2 adultos. A reserva é permitida.
console.log(canTheyBook(9));    // false - 9 adultos. Violação das regras.
