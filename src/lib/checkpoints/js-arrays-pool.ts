// The arrays lab's checkpoint: ten questions drawn from this pool. Most show
// code and ask what it prints; tests/js-arrays-exam.test.ts runs each one.
import type { PoolItem } from "./pools";

const g = (uz: string, en: string) => ({ uz, en });
const same = (text: string) => ({ uz: text, en: text });
const PRINTS = g("Konsolda nima chiqadi?", "What does the console print?");

export const JS_ARRAYS_POOL: PoolItem[] = [
  {
    ask: PRINTS,
    code: 'const m = ["olma", "nok", "uzum"];\nconsole.log(m[1]);',
    right: same("nok"),
    wrong: [same("olma"), same("uzum"), same("undefined")],
    explain: g(
      "Indeks 0 dan boshlanadi: m[0] — olma, m[1] — nok.",
      "Indexes start at 0: m[0] is olma, m[1] is nok.",
    ),
  },
  {
    ask: PRINTS,
    code: "const a = [4, 8, 15];\nconsole.log(a[a.length]);",
    right: same("undefined"),
    wrong: [same("15"), same("3"), same("Error")],
    explain: g(
      "length = 3, oxirgi indeks esa 2. 3-indeks yo‘q — undefined.",
      "length is 3, the last index is 2. There is no index 3 — undefined.",
    ),
  },
  {
    ask: PRINTS,
    code: "const a = [1, 2, 3];\nconst b = a;\nb.push(4);\nconsole.log(a.length);",
    right: same("4"),
    wrong: [same("3"), same("1"), same("undefined")],
    explain: g(
      "b = a nusxa emas, o‘sha massivga ikkinchi nom. push ikkalasida ko‘rinadi.",
      "b = a is not a copy but a second name for the same array, so the push shows in both.",
    ),
  },
  {
    ask: PRINTS,
    code: "const a = [1, 2, 3];\nconst b = [...a];\nb.push(4);\nconsole.log(a.length);",
    right: same("3"),
    wrong: [same("4"), same("7"), same("undefined")],
    explain: g(
      "[...a] — haqiqiy nusxa. b ga qo‘shilgani a ga ta’sir qilmaydi.",
      "[...a] is a real copy. What you add to b doesn’t touch a.",
    ),
  },
  {
    ask: PRINTS,
    code: "const s = [5, 6, 7];\nconst x = s.pop();\nconsole.log(x, s.length);",
    right: same("7 2"),
    wrong: [same("5 2"), same("7 3"), same("2 7")],
    explain: g(
      "pop oxirgi elementni olib tashlab qaytaradi: 7; ikkita qoladi.",
      "pop removes and returns the last item, 7; two are left.",
    ),
  },
  {
    ask: PRINTS,
    code: 'const q = ["A", "B"];\nq.unshift("Z");\nq.shift();\nq.push("C");\nconsole.log(q.join(""));',
    right: same("ABC"),
    wrong: [same("ZABC"), same("BC"), same("ZAB")],
    explain: g(
      "unshift Z ni boshiga qo‘ydi, shift uni darhol oldi, push C ni oxiriga qo‘shdi.",
      "unshift put Z at the front, shift took it straight off, push added C at the end.",
    ),
  },
  {
    ask: PRINTS,
    code: 'console.log([10, 9, 1, 100].sort().join(" "));',
    right: same("1 10 100 9"),
    wrong: [same("1 9 10 100"), same("100 10 9 1"), same("10 9 1 100")],
    explain: g(
      "Taqqoslagichsiz sort matn sifatida solishtiradi: “100” “9” dan oldin.",
      "Without a comparator sort compares text: “100” comes before “9”.",
    ),
  },
  {
    ask: PRINTS,
    code: 'console.log([10, 9, 1, 100].sort((a, b) => b - a).join(" "));',
    right: same("100 10 9 1"),
    wrong: [same("1 9 10 100"), same("1 10 100 9"), same("9 100 1 10")],
    explain: g(
      "b − a musbat bo‘lsa b oldinga o‘tadi: kattadan kichikka.",
      "When b − a is positive b moves first: largest to smallest.",
    ),
  },
  {
    ask: PRINTS,
    code: "const a = [1, 2, 3, 4, 5];\nconst b = a.slice(1, 3);\nconsole.log(b.join(), a.length);",
    right: same("2,3 5"),
    wrong: [same("2,3,4 5"), same("2,3 3"), same("1,2,3 5")],
    explain: g(
      "slice(1, 3) — 1 va 2-indekslar (3 kirmaydi). Asl massiv o‘zgarmaydi.",
      "slice(1, 3) takes indexes 1 and 2 (not 3). The original is unchanged.",
    ),
  },
  {
    ask: PRINTS,
    code: "const a = [1, 2, 3, 4, 5];\nconst b = a.splice(1, 3);\nconsole.log(b.join(), a.join());",
    right: same("2,3,4 1,5"),
    wrong: [same("2,3 1,4,5"), same("2,3,4 1,2,3,4,5"), same("1,5 2,3,4")],
    explain: g(
      "splice(1, 3) 1-indeksdan 3 ta elementni o‘chiradi va ularni qaytaradi; asl massivda 1 va 5 qoladi.",
      "splice(1, 3) deletes 3 items from index 1 and returns them; 1 and 5 are left in the original.",
    ),
  },
  {
    ask: PRINTS,
    code: "const r = [1, 2, 3, 4].filter((x) => x % 2 === 0).map((x) => x * 10);\nconsole.log(r.join());",
    right: same("20,40"),
    wrong: [same("10,30"), same("10,20,30,40"), same("2,4")],
    explain: g(
      "filter juftlarni qoldiradi [2, 4], map ularni 10 ga ko‘paytiradi.",
      "filter keeps the even ones [2, 4] and map multiplies them by 10.",
    ),
  },
  {
    ask: PRINTS,
    code: "console.log([3, 5, 7].reduce((acc, x) => acc + x, 10));",
    right: same("25"),
    wrong: [same("15"), same("10"), same("357")],
    explain: g(
      "Boshlang‘ich qiymat 10: 10 + 3 + 5 + 7 = 25.",
      "The start value is 10: 10 + 3 + 5 + 7 = 25.",
    ),
  },
  {
    ask: PRINTS,
    code: "const r = [1, 2, 3].forEach((x) => x * 2);\nconsole.log(r);",
    right: same("undefined"),
    wrong: [same("2,4,6"), same("[2, 4, 6]"), same("6")],
    explain: g(
      "forEach hech narsa qaytarmaydi — natija kerak bo‘lsa map ishlating.",
      "forEach returns nothing — use map when you need the results.",
    ),
  },
  {
    ask: PRINTS,
    code: 'console.log(["a", "b", "c"].indexOf("d"));',
    right: same("-1"),
    wrong: [same("undefined"), same("3"), same("false")],
    explain: g(
      "Topilmasa indexOf −1 qaytaradi.",
      "indexOf returns −1 when the item isn’t found.",
    ),
  },
  {
    ask: PRINTS,
    code: "console.log([4, 9, 16, 25].find((x) => x > 10));",
    right: same("16"),
    wrong: [same("25"), same("2"), same("true")],
    explain: g(
      "find shartga mos BIRINCHI elementni beradi va to‘xtaydi.",
      "find returns the FIRST item that fits and stops.",
    ),
  },
  {
    ask: PRINTS,
    code: "const [a, , b, ...c] = [1, 2, 3, 4, 5];\nconsole.log(a, b, c.length);",
    right: same("1 3 2"),
    wrong: [same("1 2 3"), same("1 3 3"), same("1 2 2")],
    explain: g(
      "Bo‘sh vergul 2 ni o‘tkazib yuboradi: a = 1, b = 3, qolgani c = [4, 5].",
      "The empty slot skips 2: a = 1, b = 3 and the rest c = [4, 5].",
    ),
  },
  {
    ask: PRINTS,
    code: "const t = [[1, 2], [3, 4]];\nconsole.log(t[1][0] + t[0][1]);",
    right: same("5"),
    wrong: [same("3"), same("4"), same("7")],
    explain: g(
      "t[1][0] — 2-qator, 1-katak: 3. t[0][1] — 1-qator, 2-katak: 2. 3 + 2 = 5.",
      "t[1][0] is row 2, box 1: 3. t[0][1] is row 1, box 2: 2. 3 + 2 = 5.",
    ),
  },
  {
    ask: g(
      "Qaysi metod asl massivni o‘zgartiradi?",
      "Which method changes the original array?",
    ),
    right: same("reverse"),
    wrong: [same("slice"), same("map"), same("concat")],
    explain: g(
      "reverse massivni joyida aylantiradi. slice, map va concat yangi massiv qaytaradi.",
      "reverse flips the array in place. slice, map and concat return a new array.",
    ),
  },
  {
    ask: g(
      "Massiv bo‘sh bo‘lishi mumkin bo‘lsa, reduce’da nima qilish kerak?",
      "What should you do with reduce when the array may be empty?",
    ),
    right: g(
      "Ikkinchi argument — boshlang‘ich qiymat berish",
      "Pass a start value as the second argument",
    ),
    wrong: [
      g("reduce o‘rniga forEach yozish", "Use forEach instead of reduce"),
      g("Hech narsa — reduce 0 qaytaradi", "Nothing — reduce returns 0"),
      g("Massivni sort qilish", "Sort the array first"),
    ],
    explain: g(
      "Boshlang‘ich qiymatsiz bo‘sh massivda reduce TypeError beradi.",
      "Without a start value reduce throws a TypeError on an empty array.",
    ),
  },
  {
    ask: g(
      "for (let i = 0; i <= arr.length; i++) siklida qanday xato bor?",
      "What is wrong with for (let i = 0; i <= arr.length; i++)?",
    ),
    right: g(
      "Bir qadam ortiqcha: oxirgi aylanishda arr[i] undefined",
      "One step too many: on the last turn arr[i] is undefined",
    ),
    wrong: [
      g("Hech qanday xato yo‘q", "Nothing is wrong"),
      g("Birinchi element o‘tkazib yuboriladi", "The first item is skipped"),
      g("Sikl cheksiz aylanadi", "The loop never ends"),
    ],
    explain: g(
      "Oxirgi indeks length − 1, shuning uchun shart i < arr.length bo‘lishi kerak — “birga adashish” xatosi.",
      "The last index is length − 1, so the condition must be i < arr.length — the off-by-one bug.",
    ),
  },
];
