const cat = "=^.^=";

let n = +prompt("Скільки котиків?");
// let i = 0;
// while (i < n) {
//   document.writeln(cat);
//   // i = i + 1; // по-шкільному
//   // i += 1; // по-programmer
//   i++; // у циклах
//   //   alert(i);
// }

// do {
//   document.writeln(cat);
//   // i = i + 1; // по-шкільному
//   // i += 1; // по-programmer
//   i++; // у циклах
//   //   alert(i);
// } while (i < n);

for (let i = 1; i <= n; i++) {
  document.writeln(`<span>${cat}</span>`);
  if (i % 4 == 0) {
    document.writeln(`<br>`);
  }
}

alert(`Приїхали! ${n}`);
