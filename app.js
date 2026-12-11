// // For1
// function oraliq(a, b) {
//   let k = 0;
//   for (let i = a; i <= b; i++) {
//     console.log(i);
//     k++;
//   }
//   console.log("Soni:", k);
// }

// // For2
// function kamayish(a, b) {
//   let k = 0;
//   for (let i = b - 1; i > a; i--) {
//     console.log(i);
//     k++;
//   }
//   console.log("Soni:", k);
// }

// // For3
// function narx1(n) {
//   for (let kg of [1, 2, 10]) console.log(kg, "kg =", n * kg);
// }

// // For4
// function narx2(n) {
//   for (let kg = 1.2; kg <= 2.01; kg += 0.2)
//     console.log(kg.toFixed(1), "kg =", (n * kg).toFixed(2));
// }

// // For5
// function yigindi(a, b) {
//   let s = 0;
//   for (let i = a; i <= b; i++) s += i;
//   return s;
// }

// // For6
// function kopaytma(a, b) {
//   let p = 1;
//   for (let i = a; i <= b; i++) p *= i;
//   return p;
// }

// // For7
// function kvadrat(a, b) {
//   let s = 0;
//   for (let i = a; i <= b; i++) s += i * i;
//   return s;
// }

// // For8
// function garmonik(n) {
//   let s = 0;
//   for (let i = 1; i <= n; i++) s += 1 / i;
//   return s;
// }

// // For9
// function onlik(n) {
//   let p = 1,
//     x = 1;
//   for (let i = 1; i <= n; i++) {
//     x += 0.1;
//     p *= x;
//   }
//   return p;
// }

// // For10
// function toqYigindi(n) {
//   let s = 0;
//   for (let i = 1; i <= n; i++) {
//     s += 2 * i - 1;
//     console.log(i + "^2 =", s);
//   }
// }

// // For11
// function daraja(a, n) {
//   let r = 1;
//   for (let i = 0; i < n; i++) r *= a;
//   return r;
// }

// // For12
// function darajalar(a, n) {
//   let r = 1;
//   for (let i = 1; i <= n; i++) {
//     r *= a;
//     console.log(a + "^" + i + " =", r);
//   }
// }

// // For13
// function darajaYigindi(a, n) {
//   let r = 1,
//     s = 1;
//   for (let i = 1; i <= n; i++) {
//     r *= a;
//     s += r;
//     console.log(a + "^" + i + " =", r);
//   }
//   return s;
// }

// // For14
// function faktorial(n) {
//   let f = 1,
//     s = 0;
//   for (let i = 1; i <= n; i++) {
//     f *= i;
//     s += f;
//   }
//   return s;
// }

// // For15
// function darajaK(n, k) {
//   let s = 0;
//   for (let i = 1; i <= n; i++) s += i ** k;
//   return s;
// }

// // For16
// function ozDaraja(n) {
//   let s = 0;
//   for (let i = 1; i <= n; i++) s += i ** i;
//   return s;
// }

// // For17
// function marta(a, b) {
//   for (let i = a; i <= b; i++) {
//     let q = "";
//     for (let j = 0; j < i - a + 1; j++) q += i + " ";
//     console.log(q);
//   }
// }

// // For18
// function boluvchi(n) {
//   let q = "",
//     k = 0,
//     s = 0;
//   for (let i = 1; i <= n; i++) {
//     if (n % i === 0) {
//       q += i + " ";
//       k++;
//       s += i;
//     }
//   }
//   console.log("Bo'luvchilar:", q);
//   console.log("Soni:", k);
//   console.log("Yig'indisi:", s);
// }

// // For19
// function tub(n) {
//   if (n < 2) return false;
//   for (let i = 2; i * i <= n; i++) {
//     if (n % i === 0) return false;
//   }
//   return true;
// }

// // For20
// function uchburchak(n) {
//   for (let i = 1; i <= n; i++) {
//     let q = "";
//     for (let j = 1; j <= i; j++) q += j + " ";
//     console.log(q);
//   }
// }
