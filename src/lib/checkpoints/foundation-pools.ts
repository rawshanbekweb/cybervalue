// Fixed question pools for the animated Academy labs: HTTP basics, HTTPS,
// Bash, SSH and cryptography. Each item lists the right option first; the
// checkpoint shuffles them per seed and asks ten of the fourteen.
import type { PoolItem } from "./pools";
import type { Text } from "../network/ip";

const same = (text: string): Text => ({ uz: text, en: text });

export const HTTP_BASICS_POOL: PoolItem[] = [
  {
    ask: {
      uz: "Brauzer va veb-sayt o‘rtasidagi suhbatni kim boshlaydi?",
      en: "Who starts the conversation between a browser and a website?",
    },
    right: {
      uz: "Mijoz (brauzer) so‘rov yuboradi, server javob beradi",
      en: "The client (browser) sends a request, the server answers",
    },
    wrong: [
      {
        uz: "Server o‘zi sahifalarni brauzerga yuboraveradi",
        en: "The server pushes pages to the browser on its own",
      },
      {
        uz: "Router so‘rovni o‘zi tuzib yuboradi",
        en: "The router writes the request by itself",
      },
      {
        uz: "Ikkalasi bir vaqtda gapira boshlaydi",
        en: "Both start talking at the same time",
      },
    ],
    explain: {
      uz: "HTTP — so‘rov/javob protokoli: har doim mijoz so‘raydi, server javob qaytaradi.",
      en: "HTTP is a request/response protocol: the client always asks, the server answers.",
    },
  },
  {
    ask: {
      uz: "So‘rovning birinchi qatorida qaysi uch qism bor?",
      en: "Which three parts make up the first line of a request?",
    },
    code: "POST /login HTTP/1.1",
    right: {
      uz: "Metod, yo‘l (path) va protokol versiyasi",
      en: "Method, path and protocol version",
    },
    wrong: [
      {
        uz: "Domen, port va parol",
        en: "Domain, port and password",
      },
      {
        uz: "Holat kodi, sarlavha va tana",
        en: "Status code, header and body",
      },
      {
        uz: "IP manzil, mask va gateway",
        en: "IP address, mask and gateway",
      },
    ],
    explain: {
      uz: "POST — metod, /login — so‘ralayotgan yo‘l, HTTP/1.1 — protokol versiyasi.",
      en: "POST is the method, /login the path asked for, HTTP/1.1 the protocol version.",
    },
  },
  {
    ask: {
      uz: "So‘rovdagi Host sarlavhasi nimani bildiradi?",
      en: "What does the Host header of a request say?",
    },
    code: "Host: shop.uz",
    right: {
      uz: "So‘rov qaysi sayt (domen) uchun ekanini",
      en: "Which site (domain) the request is for",
    },
    wrong: [
      { uz: "Foydalanuvchining parolini", en: "The user's password" },
      { uz: "Brauzer qaysi ekanini", en: "Which browser is used" },
      { uz: "Javob qancha kutilishini", en: "How long to wait for an answer" },
    ],
    explain: {
      uz: "Bitta serverda ko‘p sayt bo‘lishi mumkin; Host qaysi biri kerakligini aytadi. Brauzerni User-Agent bildiradi.",
      en: "One server can host many sites; Host says which one is wanted. The browser is named by User-Agent.",
    },
  },
  {
    ask: {
      uz: "Sarlavhalar bilan so‘rov tanasini nima ajratib turadi?",
      en: "What separates the headers from the request body?",
    },
    right: { uz: "Bitta bo‘sh qator", en: "One empty line" },
    wrong: [
      { uz: "Nuqtali vergul", en: "A semicolon" },
      { uz: "Content-Length sarlavhasi", en: "The Content-Length header" },
      {
        uz: "Hech narsa — ular aralash yoziladi",
        en: "Nothing, they are mixed",
      },
    ],
    explain: {
      uz: "Bo‘sh qator “sarlavhalar tugadi” degani; undan keyin tana (masalan, forma ma’lumoti) keladi.",
      en: "The empty line means “headers are over”; the body (form data, say) comes after it.",
    },
  },
  {
    ask: {
      uz: "Kirish formasidagi login va parolni yuborish uchun qaysi metod to‘g‘ri?",
      en: "Which method fits sending a login form's username and password?",
    },
    right: same("POST"),
    wrong: [same("GET"), same("DELETE"), same("HEAD")],
    explain: {
      uz: "POST ma’lumotni so‘rov tanasida yuboradi. GET ularni manzil qatoriga, tarix va loglarga yozib qo‘yadi.",
      en: "POST sends the data in the request body. GET would put it in the URL, the history and the logs.",
    },
  },
  {
    ask: {
      uz: "Nega parolni GET so‘rovi bilan yuborish yomon fikr?",
      en: "Why is sending a password with a GET request a bad idea?",
    },
    code: "GET /login?user=ali&pass=Qwerty-2026",
    right: {
      uz: "Parol manzilda qoladi: brauzer tarixi, server loglari, havolalar",
      en: "The password stays in the URL: browser history, server logs, shared links",
    },
    wrong: [
      {
        uz: "GET so‘rovlari serverga yetib bormaydi",
        en: "GET requests never reach the server",
      },
      {
        uz: "GET faqat rasmlar uchun ishlaydi",
        en: "GET only works for images",
      },
      {
        uz: "GET parolni avtomatik o‘chirib yuboradi",
        en: "GET deletes the password automatically",
      },
    ],
    explain: {
      uz: "GET parametrlari URL’ning bir qismi, URL esa ko‘p joyda saqlanadi va ko‘rinadi.",
      en: "GET parameters are part of the URL, and URLs are stored and shown in many places.",
    },
  },
  {
    ask: {
      uz: "Mahsulotlar ro‘yxatini ochish (hech narsani o‘zgartirmasdan) uchun qaysi metod?",
      en: "Which method opens a product list without changing anything?",
    },
    right: same("GET"),
    wrong: [same("POST"), same("DELETE"), same("PUT")],
    explain: {
      uz: "GET ma’lumotni faqat oladi. O‘zgartirish uchun POST, PUT yoki DELETE ishlatiladi.",
      en: "GET only fetches. Changes use POST, PUT or DELETE.",
    },
  },
  {
    ask: {
      uz: "Javobning birinchi qatoridagi “200 OK” nimani bildiradi?",
      en: "What does “200 OK” on the first line of a response mean?",
    },
    code: "HTTP/1.1 200 OK",
    right: {
      uz: "So‘rov muvaffaqiyatli bajarildi",
      en: "The request succeeded",
    },
    wrong: [
      { uz: "Sahifa topilmadi", en: "The page was not found" },
      { uz: "Server xatoga uchradi", en: "The server crashed" },
      { uz: "Avval tizimga kiring", en: "Sign in first" },
    ],
    explain: {
      uz: "2xx oilasi — muvaffaqiyat; 200 eng ko‘p uchraydigan “hammasi joyida” kodi.",
      en: "The 2xx family means success; 200 is the most common “all fine” code.",
    },
  },
  {
    ask: {
      uz: "Javobdagi Content-Type sarlavhasi nima uchun kerak?",
      en: "What is the Content-Type header of a response for?",
    },
    code: "Content-Type: text/html; charset=utf-8",
    right: {
      uz: "Brauzerga tana qanday ma’lumot ekanini aytadi (HTML, JSON, rasm…)",
      en: "It tells the browser what kind of data the body is (HTML, JSON, an image…)",
    },
    wrong: [
      {
        uz: "Sahifani shifrlaydi",
        en: "It encrypts the page",
      },
      {
        uz: "Foydalanuvchini aniqlaydi",
        en: "It identifies the user",
      },
      {
        uz: "So‘rov qaysi metod bilan kelganini aytadi",
        en: "It says which method the request used",
      },
    ],
    explain: {
      uz: "text/html bo‘lsa brauzer sahifa chizadi, application/json bo‘lsa ma’lumot sifatida o‘qiydi.",
      en: "With text/html the browser draws a page; with application/json it reads data.",
    },
  },
  {
    ask: {
      uz: "Set-Cookie sarlavhasi nima qiladi?",
      en: "What does a Set-Cookie header do?",
    },
    code: "Set-Cookie: session=7f2a; HttpOnly; Secure",
    right: {
      uz: "Brauzerga keyingi so‘rovlarda qaytarib yuboriladigan qiymatni saqlatadi",
      en: "It has the browser store a value it sends back on later requests",
    },
    wrong: [
      {
        uz: "Serverdagi faylni o‘chiradi",
        en: "It deletes a file on the server",
      },
      {
        uz: "Sahifani keshdan tozalaydi",
        en: "It clears the page from the cache",
      },
      {
        uz: "Parolni ekranga chiqaradi",
        en: "It shows the password on screen",
      },
    ],
    explain: {
      uz: "Cookie orqali server sizni keyingi so‘rovlarda “taniydi” — masalan, kirgan sessiyangizni.",
      en: "With a cookie the server “remembers” you on later requests, your signed-in session for example.",
    },
  },
  {
    ask: {
      uz: "Mavjud bo‘lmagan sahifani so‘raganda odatda qaysi kod qaytadi?",
      en: "Which code usually comes back for a page that does not exist?",
    },
    right: same("404 Not Found"),
    wrong: [
      same("200 OK"),
      same("500 Internal Server Error"),
      same("301 Moved Permanently"),
    ],
    explain: {
      uz: "4xx — mijoz tomonidagi xato: noto‘g‘ri manzil, ruxsat yo‘q va hokazo. 404 — “bunday narsa yo‘q”.",
      en: "4xx is a client-side error: a wrong address, no permission and so on. 404 means “no such thing”.",
    },
  },
  {
    ask: {
      uz: "5xx oilasidagi kod (masalan, 500) kimning xatosini bildiradi?",
      en: "Whose fault does a 5xx code (500, say) point to?",
    },
    right: {
      uz: "Serverning — u so‘rovni bajara olmadi",
      en: "The server's: it could not carry out the request",
    },
    wrong: [
      {
        uz: "Foydalanuvchining — u manzilni xato yozdi",
        en: "The user's: they mistyped the address",
      },
      {
        uz: "Hech kimning — bu muvaffaqiyat kodi",
        en: "Nobody's: it is a success code",
      },
      {
        uz: "Brauzerning — u eskirgan",
        en: "The browser's: it is out of date",
      },
    ],
    explain: {
      uz: "2xx — muvaffaqiyat, 3xx — yo‘naltirish, 4xx — mijoz xatosi, 5xx — server xatosi.",
      en: "2xx success, 3xx redirect, 4xx client error, 5xx server error.",
    },
  },
  {
    ask: {
      uz: "Sayt sizni boshqa manzilga yo‘naltirsa, qaysi oiladagi kod keladi?",
      en: "When a site sends you to another address, which code family comes back?",
    },
    right: same("3xx"),
    wrong: [same("2xx"), same("4xx"), same("5xx")],
    explain: {
      uz: "301 va 302 kabi 3xx kodlari Location sarlavhasida yangi manzilni beradi.",
      en: "3xx codes like 301 and 302 give the new address in a Location header.",
    },
  },
  {
    ask: {
      uz: "Brauzerdagi Network paneli nimani ko‘rsatadi?",
      en: "What does the browser's Network panel show?",
    },
    right: {
      uz: "Sahifa yuborgan har bir so‘rov: metod, manzil, holat kodi, sarlavhalar",
      en: "Every request the page made: method, address, status code, headers",
    },
    wrong: [
      {
        uz: "Faqat sahifadagi rasmlarni",
        en: "Only the images on the page",
      },
      {
        uz: "Serverning ichki fayllarini",
        en: "The server's internal files",
      },
      {
        uz: "Boshqa foydalanuvchilarning parollarini",
        en: "Other users' passwords",
      },
    ],
    explain: {
      uz: "F12 → Network: bitta sahifa ochilganda o‘nlab so‘rov ketadi, har birini ochib ko‘rish mumkin.",
      en: "F12 → Network: one page load makes dozens of requests, and each can be opened.",
    },
  },
];

export const HTTPS_POOL: PoolItem[] = [
  {
    ask: {
      uz: "Kafedagi ochiq Wi-Fi’da oddiy HTTP bilan yuborilgan parolni kim ko‘ra oladi?",
      en: "On open café Wi-Fi, who can see a password sent over plain HTTP?",
    },
    right: {
      uz: "Shu tarmoqdagi istalgan odam, trafikni tinglasa",
      en: "Anyone on that network who listens to the traffic",
    },
    wrong: [
      {
        uz: "Hech kim — Wi-Fi o‘zi shifrlaydi",
        en: "Nobody, Wi-Fi encrypts it anyway",
      },
      { uz: "Faqat sayt egasi", en: "Only the site owner" },
      {
        uz: "Faqat kafe egasi, parol so‘rasa",
        en: "Only the café owner, if they ask",
      },
    ],
    explain: {
      uz: "HTTP ochiq matn: yo‘ldagi har bir qurilma so‘rovni o‘qiy oladi.",
      en: "HTTP is plain text: every device on the way can read the request.",
    },
  },
  {
    ask: {
      uz: "HTTPS nima?",
      en: "What is HTTPS?",
    },
    right: {
      uz: "TLS shifrlangan kanali ichida yuboriladigan oddiy HTTP",
      en: "Ordinary HTTP sent inside an encrypted TLS channel",
    },
    wrong: [
      {
        uz: "HTTP’ning tezroq, lekin shifrlanmagan turi",
        en: "A faster but unencrypted kind of HTTP",
      },
      {
        uz: "Faqat bank saytlari uchun alohida protokol",
        en: "A separate protocol only for bank sites",
      },
      {
        uz: "Viruslarni tekshiradigan dastur",
        en: "A program that checks for viruses",
      },
    ],
    explain: {
      uz: "HTTPS = HTTP + TLS. So‘rovlar o‘sha-o‘sha, faqat shifrlangan “tunnel” ichida yuradi.",
      en: "HTTPS = HTTP + TLS. The requests are the same, carried inside an encrypted “tunnel”.",
    },
  },
  {
    ask: {
      uz: "Simmetrik shifrlashning asosiy belgisi qaysi?",
      en: "What is the key feature of symmetric encryption?",
    },
    right: {
      uz: "Qulflash va ochish uchun bitta kalit ishlatiladi",
      en: "One key both locks and unlocks",
    },
    wrong: [
      {
        uz: "Kalit umuman kerak emas",
        en: "No key is needed at all",
      },
      {
        uz: "Ochiq kalit bilan ochiladi",
        en: "It is opened with the public key",
      },
      {
        uz: "Ma’lumotni qaytarib bo‘lmaydi",
        en: "The data can never be turned back",
      },
    ],
    explain: {
      uz: "Ikkala tomon bir xil kalitga ega bo‘lishi kerak — muammo shu kalitni xavfsiz kelishishda.",
      en: "Both sides need the same key; the hard part is agreeing on it safely.",
    },
  },
  {
    ask: {
      uz: "Kalitni 3 ga surilgan Sezar shifrida “abc” nima bo‘ladi?",
      en: "In a Caesar cipher with a shift of 3, what does “abc” become?",
    },
    right: same("def"),
    wrong: [same("xyz"), same("bcd"), same("cba")],
    explain: {
      uz: "Har bir harf alifbo bo‘yicha 3 ta oldinga suriladi: a→d, b→e, c→f.",
      en: "Every letter moves 3 places along the alphabet: a→d, b→e, c→f.",
    },
  },
  {
    ask: {
      uz: "Ochiq (public) kalit va yopiq (private) kalit haqida qaysi gap to‘g‘ri?",
      en: "Which is true about the public key and the private key?",
    },
    right: {
      uz: "Ochiq kalitni hamma ko‘rishi mumkin, yopiq kalit serverdan chiqmaydi",
      en: "Anyone may see the public key; the private key never leaves the server",
    },
    wrong: [
      {
        uz: "Ikkalasi ham sir saqlanishi kerak",
        en: "Both must be kept secret",
      },
      {
        uz: "Yopiq kalit brauzerga yuboriladi",
        en: "The private key is sent to the browser",
      },
      {
        uz: "Ular bir xil kalitning ikki nomi",
        en: "They are two names for the same key",
      },
    ],
    explain: {
      uz: "Ochiq kalit — qulf, uni hammaga berish mumkin. Yopiq kalit — kalitning o‘zi, faqat egasida.",
      en: "The public key is a padlock you can hand out. The private key is the key itself, kept by its owner.",
    },
  },
  {
    ask: {
      uz: "TLS qo‘l siqishuvida ClientHello xabarida brauzer nima yuboradi?",
      en: "In the TLS handshake, what does the browser send in ClientHello?",
    },
    right: {
      uz: "O‘zi biladigan TLS versiyalari va shifrlar ro‘yxati",
      en: "The TLS versions and ciphers it knows",
    },
    wrong: [
      { uz: "Foydalanuvchi paroli", en: "The user's password" },
      { uz: "Saytning sertifikati", en: "The site's certificate" },
      { uz: "Serverning yopiq kaliti", en: "The server's private key" },
    ],
    explain: {
      uz: "ClientHello — taklif; ServerHello’da server bittasini tanlaydi va sertifikatini yuboradi.",
      en: "ClientHello is an offer; in ServerHello the server picks one and sends its certificate.",
    },
  },
  {
    ask: {
      uz: "HTTPS bilan ochilgan sahifada yo‘ldagi kuzatuvchi nimani baribir ko‘radi?",
      en: "With HTTPS, what can an eavesdropper on the way still see?",
    },
    right: {
      uz: "Qaysi saytga (domenga) ulanayotganingizni",
      en: "Which site (domain) you are connecting to",
    },
    wrong: [
      { uz: "Kiritgan parolingizni", en: "The password you typed" },
      {
        uz: "Sahifa yo‘lini (/account/cards)",
        en: "The page path (/account/cards)",
      },
      { uz: "Cookie’laringizni", en: "Your cookies" },
    ],
    explain: {
      uz: "Domen va IP manzil ochiq qoladi. Yo‘l, sarlavhalar, cookie, parol va kontent shifrlanadi.",
      en: "The domain and IP address stay visible. The path, headers, cookies, passwords and content are encrypted.",
    },
  },
  {
    ask: {
      uz: "Sertifikatdagi Subject (CN) va SAN maydonlari nimani ko‘rsatadi?",
      en: "What do a certificate's Subject (CN) and SAN fields show?",
    },
    code: "SAN: bank.uz, www.bank.uz",
    right: {
      uz: "Sertifikat qaysi domen(lar) uchun berilganini",
      en: "Which domain(s) the certificate was issued for",
    },
    wrong: [
      { uz: "Sertifikatni kim imzolaganini", en: "Who signed the certificate" },
      { uz: "Saytning yopiq kalitini", en: "The site's private key" },
      { uz: "Foydalanuvchi ismini", en: "The user's name" },
    ],
    explain: {
      uz: "Imzolovchini Issuer maydoni aytadi. Brauzer manzil qatoridagi domen SAN’da borligini tekshiradi.",
      en: "The signer is in the Issuer field. The browser checks that the address-bar domain is in the SAN.",
    },
  },
  {
    ask: {
      uz: "Sertifikat ichida nima hech qachon bo‘lmaydi?",
      en: "What is never inside a certificate?",
    },
    right: {
      uz: "Saytning yopiq kaliti",
      en: "The site's private key",
    },
    wrong: [
      { uz: "Ochiq kalit", en: "The public key" },
      { uz: "Amal qilish muddati", en: "The validity dates" },
      {
        uz: "Sertifikat markazining imzosi",
        en: "The certificate authority's signature",
      },
    ],
    explain: {
      uz: "Sertifikat — ochiq hujjat, uni har bir mehmon oladi. Yopiq kalit faqat serverda turadi.",
      en: "A certificate is public; every visitor gets it. The private key stays on the server.",
    },
  },
  {
    ask: {
      uz: "Brauzer sertifikatga nega ishonadi?",
      en: "Why does a browser trust a certificate?",
    },
    right: {
      uz: "U brauzerga oldindan o‘rnatilgan ildiz CA’gacha imzolar zanjiri bilan bog‘langan",
      en: "A chain of signatures links it to a root CA built into the browser",
    },
    wrong: [
      {
        uz: "Sayt o‘zi “menga ishoning” deb yozgan",
        en: "The site wrote “trust me” in it",
      },
      {
        uz: "Sahifada qulf rasmi bor",
        en: "The page has a padlock image on it",
      },
      {
        uz: "Domen nomi chiroyli",
        en: "The domain name looks nice",
      },
    ],
    explain: {
      uz: "Sayt sertifikati → oraliq CA → ildiz CA. Ildiz CA’lar ro‘yxati brauzer va tizimda saqlanadi.",
      en: "Site certificate → intermediate CA → root CA. The list of root CAs ships with the browser and system.",
    },
  },
  {
    ask: {
      uz: "Brauzer “Sertifikat muddati tugagan” deb ogohlantirdi. Eng to‘g‘ri harakat?",
      en: "The browser warns “certificate expired”. What is the right move?",
    },
    right: {
      uz: "To‘xtash va parol yoki karta ma’lumotini kiritmaslik",
      en: "Stop and do not type a password or card details",
    },
    wrong: [
      {
        uz: "“Baribir davom etish”ni bosish",
        en: "Click “Proceed anyway”",
      },
      {
        uz: "Kompyuter soatini orqaga surish",
        en: "Set the computer clock back",
      },
      {
        uz: "Sahifani yangilab, parolni qayta kiritish",
        en: "Reload and type the password again",
      },
    ],
    explain: {
      uz: "Ogohlantirish ulanishga ishonib bo‘lmasligini bildiradi: kimdir o‘rtada turgan bo‘lishi mumkin.",
      en: "The warning means the connection cannot be trusted: someone may be in the middle.",
    },
  },
  {
    ask: {
      uz: "Quyidagilardan qaysi biri sertifikat ogohlantirishiga sabab bo‘lmaydi?",
      en: "Which of these does not cause a certificate warning?",
    },
    right: {
      uz: "Sayt sekin yuklanayotgani",
      en: "The site loading slowly",
    },
    wrong: [
      {
        uz: "Sertifikat boshqa domen uchun berilgan",
        en: "It was issued for another domain",
      },
      { uz: "Sertifikat o‘z-o‘zini imzolagan", en: "It is self-signed" },
      { uz: "Sertifikat muddati o‘tgan", en: "It has expired" },
    ],
    explain: {
      uz: "Asosiy sabablar: muddati o‘tgan, boshqa domen uchun, o‘z-o‘zini imzolagan yoki noma’lum markazdan.",
      en: "The main causes: expired, for another domain, self-signed or from an unknown authority.",
    },
  },
  {
    ask: {
      uz: "Manzil qatorida qulf belgisi bor. Bu sayt firibgar emasligini kafolatlaydimi?",
      en: "The address bar shows a padlock. Does that prove the site is not a scam?",
    },
    right: {
      uz: "Yo‘q — qulf faqat ulanish shifrlanganini bildiradi",
      en: "No: the padlock only means the connection is encrypted",
    },
    wrong: [
      {
        uz: "Ha — firibgarlar sertifikat ololmaydi",
        en: "Yes: scammers cannot get certificates",
      },
      {
        uz: "Ha — qulf davlat tomonidan beriladi",
        en: "Yes: the government hands out padlocks",
      },
      {
        uz: "Ha, agar sayt .uz bilan tugasa",
        en: "Yes, if the site ends in .uz",
      },
    ],
    explain: {
      uz: "Firibgar ham o‘z domeniga bepul sertifikat oladi. HTTPS yo‘ldagi ma’lumotni himoyalaydi, saytning halolligini emas.",
      en: "A scammer can get a free certificate for their own domain. HTTPS protects data on the way, not the site's honesty.",
    },
  },
  {
    ask: {
      uz: "Nega TLS’da avval ochiq kalitli kriptografiya, keyin simmetrik shifr ishlatiladi?",
      en: "Why does TLS use public-key cryptography first and then a symmetric cipher?",
    },
    right: {
      uz: "Ochiq kalit bilan umumiy kalit xavfsiz kelishiladi, simmetrik shifr esa tez ishlaydi",
      en: "The public key lets both sides agree on a shared key safely; the symmetric cipher is fast",
    },
    wrong: [
      {
        uz: "Ikkala usul bir xil, shunchaki ehtiyot uchun",
        en: "The two are the same, it is just for safety",
      },
      {
        uz: "Simmetrik shifr faqat rasmlar uchun",
        en: "The symmetric cipher is only for images",
      },
      {
        uz: "Ochiq kalit parolni saqlash uchun",
        en: "The public key is for storing the password",
      },
    ],
    explain: {
      uz: "Qo‘l siqishuvda kalit kelishiladi, so‘ng butun suhbat o‘sha umumiy kalit bilan tez shifrlanadi.",
      en: "The handshake agrees on a key; then the whole conversation is quickly encrypted with that shared key.",
    },
  },
];

export const BASH_POOL: PoolItem[] = [
  {
    ask: {
      uz: "Bash skript nima uchun kerak?",
      en: "What is a Bash script for?",
    },
    right: {
      uz: "Takroriy ishlarni avtomatlashtirish: zaxira, log tekshirish, fayllarni qayta nomlash",
      en: "Automating repeated work: backups, checking logs, renaming files",
    },
    wrong: [
      {
        uz: "Faqat veb-sahifa dizayni uchun",
        en: "Only for designing web pages",
      },
      {
        uz: "Kompyuterni tezlashtirish uchun",
        en: "To make the computer faster",
      },
      {
        uz: "Internetni shifrlash uchun",
        en: "To encrypt the internet",
      },
    ],
    explain: {
      uz: "Skript — bu ketma-ket buyruqlar fayli. Bir marta yoziladi, ko‘p marta ishlatiladi.",
      en: "A script is a file of commands in order. Written once, run many times.",
    },
  },
  {
    ask: {
      uz: "Skriptning birinchi qatoridagi “#!/bin/bash” nima?",
      en: "What is “#!/bin/bash” on the first line of a script?",
    },
    code: "#!/bin/bash",
    right: {
      uz: "Shebang: skriptni qaysi dastur bajarishini aytadi",
      en: "The shebang: it says which program runs the script",
    },
    wrong: [
      {
        uz: "Oddiy izoh, hech narsa qilmaydi",
        en: "A plain comment that does nothing",
      },
      { uz: "Skript muallifining ismi", en: "The script author's name" },
      { uz: "Parol", en: "A password" },
    ],
    explain: {
      uz: "#! dan keyingi yo‘l — interpretator. Qolgan # bilan boshlanadigan qatorlar izoh.",
      en: "The path after #! is the interpreter. Other lines starting with # are comments.",
    },
  },
  {
    ask: {
      uz: "O‘zgaruvchiga qiymat berishning to‘g‘ri yozuvi qaysi?",
      en: "Which line assigns a variable correctly?",
    },
    right: same("NAME=Ali"),
    wrong: [same("NAME = Ali"), same("$NAME=Ali"), same("set NAME: Ali")],
    explain: {
      uz: "= atrofida bo‘sh joy bo‘lmaydi. Bo‘sh joy bo‘lsa, Bash NAME’ni buyruq deb o‘ylaydi.",
      en: "No spaces around =. With spaces, Bash thinks NAME is a command.",
    },
  },
  {
    ask: {
      uz: "NAME=Ali bo‘lsa, quyidagi buyruq nima chiqaradi?",
      en: "With NAME=Ali, what does this print?",
    },
    code: 'echo "Salom, $NAME"',
    right: same("Salom, Ali"),
    wrong: [same("Salom, $NAME"), same("Salom, NAME"), same("Salom,")],
    explain: {
      uz: "Qo‘shtirnoq ichida $NAME qiymati bilan almashtiriladi.",
      en: "Inside double quotes, $NAME is replaced by its value.",
    },
  },
  {
    ask: {
      uz: "NAME=Ali bo‘lsa, quyidagi buyruq nima chiqaradi?",
      en: "With NAME=Ali, what does this print?",
    },
    code: "echo 'Salom, $NAME'",
    right: same("Salom, $NAME"),
    wrong: [same("Salom, Ali"), same("Salom, NAME"), same("Salom,")],
    explain: {
      uz: "Bitta tirnoq ichida hech narsa almashtirilmaydi — matn aynan shunday chiqadi.",
      en: "Inside single quotes nothing is replaced: the text prints as written.",
    },
  },
  {
    ask: {
      uz: "Quyidagi buyruq nima chiqaradi?",
      en: "What does this print?",
    },
    code: "A=7; B=5; echo $((A + B))",
    right: same("12"),
    wrong: [same("75"), same("A + B"), same("7 + 5")],
    explain: {
      uz: "$(( )) ichida Bash hisob-kitob qiladi. Ichkarida $ belgisi ixtiyoriy.",
      en: "Inside $(( )) Bash does arithmetic. The $ sign is optional inside.",
    },
  },
  {
    ask: {
      uz: "Bu sikl necha marta “Checking” deb yozadi?",
      en: "How many times does this loop print “Checking”?",
    },
    code: 'for FILE in app.log auth.log db.log; do\n  echo "Checking $FILE"\ndone',
    right: same("3"),
    wrong: [same("1"), same("0"), same("4")],
    explain: {
      uz: "for ro‘yxatdagi har bir so‘z uchun do … done orasidagi qatorlarni bir marta bajaradi.",
      en: "for runs the lines between do and done once for each word in the list.",
    },
  },
  {
    ask: {
      uz: "for siklida do va done orasidagi qatorlar nima deb ataladi?",
      en: "What are the lines between do and done in a for loop called?",
    },
    right: { uz: "Sikl tanasi", en: "The loop body" },
    wrong: [
      { uz: "Shebang", en: "The shebang" },
      { uz: "Argumentlar", en: "The arguments" },
      { uz: "Izohlar", en: "Comments" },
    ],
    explain: {
      uz: "Tana — har bir aylanishda takrorlanadigan qism.",
      en: "The body is the part repeated on every pass.",
    },
  },
  {
    ask: {
      uz: "Bu while sikli nima chiqaradi?",
      en: "What does this while loop print?",
    },
    code: "i=3\nwhile [ $i -gt 0 ]; do\n  echo $i\n  i=$((i - 1))\ndone",
    right: same("3 2 1"),
    wrong: [same("3 2 1 0"), same("1 2 3"), same("3")],
    explain: {
      uz: "-gt — “katta”. i 0 ga tushganda shart yolg‘on bo‘ladi va sikl to‘xtaydi.",
      en: "-gt means “greater than”. When i reaches 0 the test is false and the loop stops.",
    },
  },
  {
    ask: {
      uz: "Agar while siklida hisoblagich hech qachon o‘zgarmasa nima bo‘ladi?",
      en: "What happens if the counter in a while loop never changes?",
    },
    right: {
      uz: "Sikl cheksiz aylanadi",
      en: "The loop never ends",
    },
    wrong: [
      { uz: "Sikl bir marta ishlaydi", en: "The loop runs once" },
      { uz: "Bash xatoni o‘zi tuzatadi", en: "Bash fixes the mistake itself" },
      { uz: "Sikl umuman boshlanmaydi", en: "The loop never starts" },
    ],
    explain: {
      uz: "Shart doim rost bo‘lib qoladi. Shuning uchun tanada hisoblagichni o‘zgartirish shart.",
      en: "The test stays true forever, so the body must change the counter.",
    },
  },
  {
    ask: {
      uz: "Sonlarni “teng” deb solishtirish uchun qaysi operator ishlatiladi?",
      en: "Which operator tests two numbers for “equal”?",
    },
    right: same("-eq"),
    wrong: [same("-ne"), same("-lt"), same("-gt")],
    explain: {
      uz: "-eq teng, -ne teng emas, -lt kichik, -gt katta. Qavslar ichida bo‘sh joylar shart: [ $a -eq 5 ].",
      en: "-eq equal, -ne not equal, -lt less, -gt greater. Spaces inside the brackets are required: [ $a -eq 5 ].",
    },
  },
  {
    ask: {
      uz: "Skript “./check.sh auth.log 5” bilan ishga tushdi. $1 nimaga teng?",
      en: "A script was run as “./check.sh auth.log 5”. What is $1?",
    },
    right: same("auth.log"),
    wrong: [same("5"), same("./check.sh"), same("2")],
    explain: {
      uz: "$1 — birinchi argument, $2 — ikkinchisi, $# — nechta argument berilgani (bu yerda 2).",
      en: "$1 is the first argument, $2 the second, $# how many were given (2 here).",
    },
  },
  {
    ask: {
      uz: "“echo xato >> log.txt” buyrug‘i nima qiladi?",
      en: "What does “echo error >> log.txt” do?",
    },
    right: {
      uz: "Qatorni log.txt oxiriga qo‘shadi",
      en: "Adds the line to the end of log.txt",
    },
    wrong: [
      {
        uz: "log.txt’ni o‘chirib, faqat shu qatorni yozadi",
        en: "Wipes log.txt and writes only this line",
      },
      { uz: "log.txt’ni ekranga chiqaradi", en: "Prints log.txt on screen" },
      { uz: "log.txt’ni o‘chiradi", en: "Deletes log.txt" },
    ],
    explain: {
      uz: "> faylni qaytadan yozadi, >> esa oxiriga qo‘shadi.",
      en: "> overwrites the file, >> appends to it.",
    },
  },
  {
    ask: {
      uz: "Internetdan olingan skriptni ishga tushirishdan oldin nima qilish kerak?",
      en: "What should you do before running a script from the internet?",
    },
    right: {
      uz: "Uni o‘qib chiqish: skript sizning huquqlaringiz bilan ishlaydi",
      en: "Read it: a script runs with your own permissions",
    },
    wrong: [
      {
        uz: "Hech narsa — skriptlar xavfsiz bo‘ladi",
        en: "Nothing, scripts are always safe",
      },
      {
        uz: "Darhol sudo bilan ishga tushirish",
        en: "Run it with sudo straight away",
      },
      {
        uz: "Faqat nomini o‘zgartirish",
        en: "Just rename it",
      },
    ],
    explain: {
      uz: "Skript fayllaringizni o‘chirishi yoki ma’lumotni yuborishi mumkin. Avval o‘qing, keyin ishlating.",
      en: "A script could delete your files or send data away. Read first, run later.",
    },
  },
];

export const SSH_POOL: PoolItem[] = [
  {
    ask: {
      uz: "SSH nima uchun ishlatiladi?",
      en: "What is SSH used for?",
    },
    right: {
      uz: "Uzoqdagi kompyuterga shifrlangan kanal orqali ulanib, buyruq berish",
      en: "Connecting to a remote computer over an encrypted channel and running commands",
    },
    wrong: [
      {
        uz: "Veb-sahifalarni chiroyli ko‘rsatish",
        en: "Making web pages look nice",
      },
      { uz: "Fayllarni siqish", en: "Compressing files" },
      { uz: "Wi-Fi parolini topish", en: "Finding a Wi-Fi password" },
    ],
    explain: {
      uz: "SSH bilan server terminali xuddi o‘z kompyuteringizdagidek ishlaydi, lekin buyruqlar serverda bajariladi.",
      en: "With SSH a server's terminal works as if it were local, but the commands run on the server.",
    },
  },
  {
    ask: {
      uz: "SSH serveri odatda qaysi portni tinglaydi?",
      en: "Which port does an SSH server listen on by default?",
    },
    right: same("22"),
    wrong: [same("80"), same("443"), same("21")],
    explain: {
      uz: "22 — SSH, 80 — HTTP, 443 — HTTPS. Boshqa port bo‘lsa, “-p” bilan beriladi.",
      en: "22 is SSH, 80 HTTP, 443 HTTPS. Another port is given with “-p”.",
    },
  },
  {
    ask: {
      uz: "Bu buyruqda “ali” nima?",
      en: "In this command, what is “ali”?",
    },
    code: "ssh -p 2222 ali@203.0.113.10",
    right: {
      uz: "Serverdagi foydalanuvchi nomi",
      en: "The user name on the server",
    },
    wrong: [
      { uz: "Server nomi", en: "The server's name" },
      { uz: "Parol", en: "The password" },
      { uz: "Kalit fayli", en: "The key file" },
    ],
    explain: {
      uz: "@ dan oldin — foydalanuvchi, keyin — server manzili; -p 2222 — port.",
      en: "Before @ is the user, after it the server address; -p 2222 is the port.",
    },
  },
  {
    ask: {
      uz: "Quyidagi buyruq qaysi portga ulanadi?",
      en: "Which port does this command connect to?",
    },
    code: "ssh -p 2222 ali@203.0.113.10",
    right: same("2222"),
    wrong: [same("22"), same("203"), same("10")],
    explain: {
      uz: "-p standart 22-port o‘rniga boshqasini tanlaydi.",
      en: "-p picks a port other than the default 22.",
    },
  },
  {
    ask: {
      uz: "Birinchi ulanishda “The authenticity of host … can't be established” chiqdi. Bu nima?",
      en: "On the first connection you see “The authenticity of host … can't be established”. What is it?",
    },
    right: {
      uz: "Server kaliti hali known_hosts’da yo‘q — barmoq izini tekshirib, so‘ng “yes” deyish kerak",
      en: "The server's key is not in known_hosts yet: check the fingerprint, then answer “yes”",
    },
    wrong: [
      {
        uz: "Server buzilgan, darhol o‘chirish kerak",
        en: "The server is broken and must be shut down",
      },
      {
        uz: "Parol noto‘g‘ri kiritildi",
        en: "The password was wrong",
      },
      {
        uz: "Internet aloqasi yo‘q",
        en: "There is no internet connection",
      },
    ],
    explain: {
      uz: "“yes” dan keyin server kaliti ~/.ssh/known_hosts’ga yoziladi va keyingi safar tekshiriladi.",
      en: "After “yes” the server key is written to ~/.ssh/known_hosts and checked next time.",
    },
  },
  {
    ask: {
      uz: "Tanish serverga ulanganda “REMOTE HOST IDENTIFICATION HAS CHANGED!” chiqdi. Nima qilasiz?",
      en: "Connecting to a known server shows “REMOTE HOST IDENTIFICATION HAS CHANGED!”. What do you do?",
    },
    right: {
      uz: "Ulanmayman va administratordan server qayta o‘rnatilganini so‘rayman",
      en: "Do not connect, and ask the admin whether the server was reinstalled",
    },
    wrong: [
      {
        uz: "known_hosts’ni o‘chirib, darhol qayta ulanaman",
        en: "Delete known_hosts and connect again at once",
      },
      {
        uz: "Parolni yana bir necha marta kiritaman",
        en: "Type the password a few more times",
      },
      {
        uz: "E’tibor bermayman — bu oddiy xabar",
        en: "Ignore it, it is a routine message",
      },
    ],
    explain: {
      uz: "Kalit o‘zgargan: server qayta o‘rnatilgan bo‘lishi yoki kimdir o‘rtada turgan bo‘lishi (man-in-the-middle) mumkin.",
      en: "The key changed: the server may have been reinstalled, or someone may be in the middle (man-in-the-middle).",
    },
  },
  {
    ask: {
      uz: "Qaysi fayl hech kimga berilmasligi kerak?",
      en: "Which file must never be given to anyone?",
    },
    right: same("~/.ssh/id_ed25519"),
    wrong: [
      same("~/.ssh/id_ed25519.pub"),
      same("~/.ssh/known_hosts"),
      same("/etc/hostname"),
    ],
    explain: {
      uz: "id_ed25519 — yopiq kalit, faqat noutbukingizda. .pub — ochiq kalit, uni serverga qo‘yish xavfsiz.",
      en: "id_ed25519 is the private key, kept on your laptop. The .pub file is the public key, safe to put on servers.",
    },
  },
  {
    ask: {
      uz: "Yangi SSH kalit juftligini qaysi buyruq yaratadi?",
      en: "Which command creates a new SSH key pair?",
    },
    right: same("ssh-keygen"),
    wrong: [same("ssh-copy-id"), same("ssh-add-user"), same("passwd")],
    explain: {
      uz: "ssh-keygen ikki fayl yaratadi: yopiq kalit va .pub bilan tugaydigan ochiq kalit.",
      en: "ssh-keygen makes two files: the private key and the public key ending in .pub.",
    },
  },
  {
    ask: {
      uz: "“ssh-copy-id ali@server.uz” nima qiladi?",
      en: "What does “ssh-copy-id ali@server.uz” do?",
    },
    right: {
      uz: "Ochiq kalitingizni serverdagi ali hisobiga qo‘shadi",
      en: "Adds your public key to the ali account on the server",
    },
    wrong: [
      {
        uz: "Yopiq kalitingizni serverga yuboradi",
        en: "Sends your private key to the server",
      },
      {
        uz: "Serverdagi barcha fayllarni nusxalaydi",
        en: "Copies every file from the server",
      },
      {
        uz: "Server parolini o‘zgartiradi",
        en: "Changes the server password",
      },
    ],
    explain: {
      uz: "Ochiq kalit ~/.ssh/authorized_keys faylga yoziladi. Shundan keyin parolsiz, kalit bilan kirasiz.",
      en: "The public key goes into ~/.ssh/authorized_keys. From then on you sign in with the key, without a password.",
    },
  },
  {
    ask: {
      uz: "Nega kalit bilan kirish parol bilan kirishdan xavfsizroq?",
      en: "Why is signing in with a key safer than with a password?",
    },
    right: {
      uz: "Kalitni taxmin qilib bo‘lmaydi va u tarmoq orqali yuborilmaydi",
      en: "A key cannot be guessed and is never sent over the network",
    },
    wrong: [
      {
        uz: "Kalit bilan internet tezroq ishlaydi",
        en: "The internet is faster with a key",
      },
      {
        uz: "Kalitni hamma bilan bo‘lishish mumkin",
        en: "A key can be shared with everyone",
      },
      {
        uz: "Kalit hech qachon o‘g‘irlanmaydi",
        en: "A key can never be stolen",
      },
    ],
    explain: {
      uz: "Parolni topib olish (brute force) mumkin. Kalit bilan server faqat yopiq kalit egasi ekaningizni tekshiradi.",
      en: "Passwords can be brute-forced. With a key the server only checks that you hold the private key.",
    },
  },
  {
    ask: {
      uz: "Serverda faqat kalit bilan kirishga ruxsat berish uchun sshd_config’da qaysi qator kerak?",
      en: "Which sshd_config line allows key-only sign-in on the server?",
    },
    right: same("PasswordAuthentication no"),
    wrong: [
      same("PasswordAuthentication yes"),
      same("PermitRootLogin yes"),
      same("Port 80"),
    ],
    explain: {
      uz: "PasswordAuthentication no — parol bilan kirish o‘chadi, faqat kalit qoladi.",
      en: "PasswordAuthentication no turns password sign-in off, leaving only keys.",
    },
  },
  {
    ask: {
      uz: "“PermitRootLogin no” sozlamasi nima qiladi?",
      en: "What does the “PermitRootLogin no” setting do?",
    },
    right: {
      uz: "root hisobi bilan to‘g‘ridan-to‘g‘ri SSH orqali kirishni taqiqlaydi",
      en: "It forbids signing in over SSH directly as root",
    },
    wrong: [
      {
        uz: "root parolini o‘chiradi",
        en: "It deletes the root password",
      },
      {
        uz: "Barcha foydalanuvchilarni bloklaydi",
        en: "It blocks every user",
      },
      {
        uz: "SSH portini o‘zgartiradi",
        en: "It changes the SSH port",
      },
    ],
    explain: {
      uz: "Hujumchilar avvalo root’ni sinab ko‘radi. Oddiy foydalanuvchi bilan kirib, kerak bo‘lsa sudo ishlatiladi.",
      en: "Attackers try root first. You sign in as a normal user and use sudo when needed.",
    },
  },
  {
    ask: {
      uz: "Ulanganingizdan keyin “whoami” buyrug‘i qayerda bajariladi?",
      en: "Once connected, where does the “whoami” command run?",
    },
    right: {
      uz: "Serverda — javob serverdagi foydalanuvchi nomi",
      en: "On the server: it prints the user name there",
    },
    wrong: [
      {
        uz: "Noutbukda — javob sizning lokal ismingiz",
        en: "On the laptop: it prints your local name",
      },
      {
        uz: "Ikkalasida bir vaqtda",
        en: "On both at the same time",
      },
      {
        uz: "Hech qayerda — SSH’da buyruq yo‘q",
        en: "Nowhere: SSH has no commands",
      },
    ],
    explain: {
      uz: "Taklif qatori ali@web-1 ga o‘zgaradi: endi barcha buyruqlar serverda. “exit” bilan qaytasiz.",
      en: "The prompt changes to ali@web-1: every command now runs on the server. “exit” brings you back.",
    },
  },
  {
    ask: {
      uz: "SSH va HTTPS’ning umumiy jihati nima?",
      en: "What do SSH and HTTPS have in common?",
    },
    right: {
      uz: "Ikkalasi avval shifrlangan kanal quradi, keyin ma’lumot almashadi",
      en: "Both build an encrypted channel first, then exchange data",
    },
    wrong: [
      { uz: "Ikkalasi 22-portda ishlaydi", en: "Both run on port 22" },
      {
        uz: "Ikkalasi faqat brauzerda ishlaydi",
        en: "Both work only in a browser",
      },
      { uz: "Ikkalasi shifrlanmagan", en: "Neither is encrypted" },
    ],
    explain: {
      uz: "SSH ham, TLS ham server kalitini tekshiradi va suhbatni shifrlaydi; keyin kimligingizni tekshiradi.",
      en: "SSH and TLS both check the server's key and encrypt the conversation; then they check who you are.",
    },
  },
];

export const CRYPTO_POOL: PoolItem[] = [
  {
    ask: {
      uz: "Kompyuter “A” harfini qanday saqlaydi?",
      en: "How does a computer store the letter “A”?",
    },
    right: {
      uz: "Raqam sifatida (ASCII’da 65)",
      en: "As a number (65 in ASCII)",
    },
    wrong: [
      { uz: "Harf rasmi sifatida", en: "As a picture of the letter" },
      { uz: "Shifrlangan holda", en: "Encrypted" },
      { uz: "Hash sifatida", en: "As a hash" },
    ],
    explain: {
      uz: "Har bir belgi raqamga mos keladi: A = 65, a = 97. Matn — bu raqamlar ketma-ketligi.",
      en: "Every character maps to a number: A = 65, a = 97. Text is a sequence of numbers.",
    },
  },
  {
    ask: {
      uz: "Base64 haqida qaysi gap to‘g‘ri?",
      en: "Which is true about Base64?",
    },
    right: {
      uz: "Bu kodlash: kalitsiz, istalgan odam qaytarib o‘qiy oladi",
      en: "It is an encoding: no key, anyone can turn it back",
    },
    wrong: [
      { uz: "Bu kuchli shifr", en: "It is a strong cipher" },
      {
        uz: "Bu hash, qaytarib bo‘lmaydi",
        en: "It is a hash that cannot be reversed",
      },
      {
        uz: "Faqat yopiq kalit bilan ochiladi",
        en: "Only the private key opens it",
      },
    ],
    explain: {
      uz: "Base64 ma’lumotni boshqa alifboga ko‘chiradi xolos. Uni “shifrlangan” deb parol saqlash xato.",
      en: "Base64 only rewrites data in another alphabet. Storing passwords in it as if “encrypted” is a mistake.",
    },
  },
  {
    ask: {
      uz: "Qaysi biri qaytarib bo‘lmaydigan “barmoq izi”?",
      en: "Which one is a one-way “fingerprint”?",
    },
    right: { uz: "Hash (masalan, SHA-256)", en: "A hash (SHA-256, say)" },
    wrong: [
      { uz: "Base64", en: "Base64" },
      { uz: "AES shifri", en: "The AES cipher" },
      { uz: "Sezar shifri", en: "The Caesar cipher" },
    ],
    explain: {
      uz: "Kodlash — tarjima, hash — barmoq izi, shifr — seyf (kalit bilan ochiladi).",
      en: "Encoding is a translation, a hash a fingerprint, a cipher a safe (opened with a key).",
    },
  },
  {
    ask: {
      uz: "SHA-256 natijasi necha belgili hex qator bo‘ladi?",
      en: "How many hex characters long is a SHA-256 result?",
    },
    right: same("64"),
    wrong: [
      same("32"),
      same("256"),
      { uz: "Kirish uzunligiga bog‘liq", en: "Depends on the input" },
    ],
    explain: {
      uz: "SHA-256 doim 256 bit qaytaradi, bu 64 ta hex belgi — kirish qancha uzun bo‘lishidan qat’i nazar.",
      en: "SHA-256 always returns 256 bits, which is 64 hex characters, however long the input is.",
    },
  },
  {
    ask: {
      uz: "Matndagi bitta harf o‘zgarsa, uning hashi qanday o‘zgaradi?",
      en: "If one letter of a text changes, how does its hash change?",
    },
    right: {
      uz: "Butunlay — taxminan yarmi boshqacha bo‘ladi (ko‘chki effekti)",
      en: "Completely: about half of it changes (the avalanche effect)",
    },
    wrong: [
      { uz: "Faqat bitta belgi o‘zgaradi", en: "Only one character changes" },
      { uz: "Umuman o‘zgarmaydi", en: "It does not change at all" },
      { uz: "Hash uzunroq bo‘ladi", en: "The hash gets longer" },
    ],
    explain: {
      uz: "Bir xil kirish doim bir xil hash beradi, ozgina farq esa butunlay boshqa natija beradi.",
      en: "The same input always gives the same hash; a tiny change gives a completely different one.",
    },
  },
  {
    ask: {
      uz: "Yuklab olingan faylning hashi sayt e’lon qilgan hash bilan bir xil. Bu nimani bildiradi?",
      en: "A downloaded file's hash matches the one the site published. What does that mean?",
    },
    right: {
      uz: "Fayl yo‘lda o‘zgarmagan — bayt-baytigacha bir xil",
      en: "The file was not changed on the way: it is identical byte for byte",
    },
    wrong: [
      { uz: "Fayl shifrlangan", en: "The file is encrypted" },
      { uz: "Faylda virus bor", en: "The file has a virus" },
      { uz: "Fayl siqilgan", en: "The file is compressed" },
    ],
    explain: {
      uz: "Bitta bayt, hatto ko‘rinmas bo‘sh joy ham hashni butunlay o‘zgartiradi.",
      en: "A single byte, even an invisible space, changes the hash completely.",
    },
  },
  {
    ask: {
      uz: "Parollarni saqlashda “tuz” (salt) nima uchun qo‘shiladi?",
      en: "Why is a salt added when storing passwords?",
    },
    right: {
      uz: "Bir xil parollar har xil hash beradi, tayyor jadvallar ishlamaydi",
      en: "Identical passwords get different hashes, so ready-made tables fail",
    },
    wrong: [
      {
        uz: "Parolni qaytarib ochish uchun",
        en: "To decrypt the password later",
      },
      { uz: "Parolni qisqartirish uchun", en: "To make the password shorter" },
      { uz: "Tuz sir saqlanadigan kalit", en: "The salt is a secret key" },
    ],
    explain: {
      uz: "Server hash(tuz + parol)ni saqlaydi, tuz esa ochiq holda yonida turadi. Har bir foydalanuvchiga o‘z tuzi.",
      en: "The server stores hash(salt + password), with the salt kept openly beside it. Each user gets their own salt.",
    },
  },
  {
    ask: {
      uz: "Lug‘at hujumi qanday ishlaydi?",
      en: "How does a dictionary attack work?",
    },
    right: {
      uz: "Mashhur parollarni birma-bir hash qilib, o‘g‘irlangan hash bilan solishtiradi",
      en: "It hashes popular passwords one by one and compares them with the leaked hash",
    },
    wrong: [
      {
        uz: "Hashni teskari hisoblab parolni topadi",
        en: "It computes the hash backwards",
      },
      {
        uz: "Serverdan parolni so‘raydi",
        en: "It asks the server for the password",
      },
      {
        uz: "Lug‘atdagi so‘zlarni shifrlaydi",
        en: "It encrypts dictionary words",
      },
    ],
    explain: {
      uz: "Hashni qaytarib bo‘lmaydi, lekin taxmin qilish mumkin. Shuning uchun oddiy parollar tez topiladi.",
      en: "A hash cannot be reversed, but it can be guessed. That is why common passwords fall fast.",
    },
  },
  {
    ask: {
      uz: "Lug‘at hujumidan eng yaxshi himoya qaysi?",
      en: "What is the best defence against a dictionary attack?",
    },
    right: {
      uz: "Uzun, tasodifiy va lug‘atda yo‘q parol",
      en: "A long, random password that is in no dictionary",
    },
    wrong: [
      { uz: "Parolni Base64’da yozish", en: "Writing the password in Base64" },
      {
        uz: "Parolga ismingizni qo‘shish",
        en: "Adding your name to the password",
      },
      {
        uz: "Qisqa, lekin katta harfli parol",
        en: "A short password in capitals",
      },
    ],
    explain: {
      uz: "Lug‘atda yo‘q va uzun parolni birma-bir taxmin qilish juda uzoq vaqt oladi.",
      en: "A long password that is in no list takes far too long to guess one by one.",
    },
  },
  {
    ask: {
      uz: "XOR natijasi qanday: 1 XOR 1 = ?",
      en: "What is the XOR result: 1 XOR 1 = ?",
    },
    right: same("0"),
    wrong: [same("1"), same("2"), same("11")],
    explain: {
      uz: "XOR: bitlar bir xil bo‘lsa 0, har xil bo‘lsa 1.",
      en: "XOR gives 0 when the bits match and 1 when they differ.",
    },
  },
  {
    ask: {
      uz: "Matnni bir xil kalit bilan ikki marta XOR qilsangiz nima bo‘ladi?",
      en: "What happens if you XOR a text with the same key twice?",
    },
    right: {
      uz: "Asl matn qaytadi",
      en: "You get the original text back",
    },
    wrong: [
      {
        uz: "Matn ikki baravar kuchli shifrlanadi",
        en: "It is encrypted twice as strongly",
      },
      { uz: "Matn o‘chib ketadi", en: "The text is erased" },
      { uz: "Hash hosil bo‘ladi", en: "It turns into a hash" },
    ],
    explain: {
      uz: "Kalit bit 1 bo‘lsa holat almashadi; ikki marta almashsa — joyiga qaytadi. Shifrlash va ochish bitta amal.",
      en: "A key bit of 1 flips the state; two flips bring it back. Encrypting and decrypting are the same step.",
    },
  },
  {
    ask: {
      uz: "Kalitga bitta bit qo‘shilsa, mumkin bo‘lgan kalitlar soni qanday o‘zgaradi?",
      en: "Adding one bit to a key changes the number of possible keys how?",
    },
    right: { uz: "Ikki baravar ko‘payadi", en: "It doubles" },
    wrong: [
      { uz: "Bittaga ko‘payadi", en: "It grows by one" },
      { uz: "O‘zgarmaydi", en: "It stays the same" },
      { uz: "Ikki baravar kamayadi", en: "It halves" },
    ],
    explain: {
      uz: "n bitli kalitda 2ⁿ ta variant bor. Shuning uchun 128 bitli kalitni birma-bir topib bo‘lmaydi.",
      en: "An n-bit key has 2ⁿ options. That is why a 128-bit key cannot be found by trying them all.",
    },
  },
  {
    ask: {
      uz: "Raqamli imzo nima bilan yaratiladi va nima bilan tekshiriladi?",
      en: "What makes a digital signature, and what checks it?",
    },
    right: {
      uz: "Yopiq kalit bilan yaratiladi, ochiq kalit bilan tekshiriladi",
      en: "The private key makes it, the public key checks it",
    },
    wrong: [
      {
        uz: "Ochiq kalit bilan yaratiladi, yopiq kalit bilan tekshiriladi",
        en: "The public key makes it, the private key checks it",
      },
      { uz: "Ikkalasi ham parol bilan", en: "Both use a password" },
      { uz: "Base64 bilan yaratiladi", en: "Base64 makes it" },
    ],
    explain: {
      uz: "Faqat egasi imzolay oladi, lekin uni hamma ochiq kalit bilan tekshira oladi.",
      en: "Only the owner can sign, but anyone can check the signature with the public key.",
    },
  },
  {
    ask: {
      uz: "Imzolangan hujjatdagi bitta raqam o‘zgartirilsa nima bo‘ladi?",
      en: "What happens if one figure in a signed document is changed?",
    },
    right: {
      uz: "Imzo tekshiruvdan o‘tmaydi",
      en: "The signature no longer checks out",
    },
    wrong: [
      { uz: "Imzo o‘zi yangilanadi", en: "The signature updates itself" },
      {
        uz: "Hech narsa — imzo faqat ismni tasdiqlaydi",
        en: "Nothing, a signature only confirms the name",
      },
      { uz: "Hujjat shifrlanib qoladi", en: "The document becomes encrypted" },
    ],
    explain: {
      uz: "Imzo ikki narsani isbotlaydi: kim yuborgani va yo‘lda o‘zgarmagani.",
      en: "A signature proves two things: who sent it and that it did not change on the way.",
    },
  },
];

const g = (uz: string, en: string) => ({ uz, en });

export const GIT_POOL: PoolItem[] = [
  {
    ask: g("Git nima?", "What is Git?"),
    right: g(
      "Fayllar tarixini saqlaydigan versiyalarni boshqarish tizimi",
      "A version control system that keeps the history of files",
    ),
    wrong: [
      g("Kod saqlanadigan veb-sayt", "A website where code is stored"),
      g("Dasturlash tili", "A programming language"),
      g("Antivirus", "An antivirus"),
    ],
    explain: g(
      "Git kompyuteringizda ishlaydi. GitHub esa Git repozitoriylarini saqlaydigan veb-xizmat.",
      "Git runs on your computer. GitHub is a web service that hosts Git repositories.",
    ),
  },
  {
    ask: g(
      "Qaysi buyruq papkani Git repozitoriyga aylantiradi?",
      "Which command turns a folder into a Git repository?",
    ),
    right: g("git init", "git init"),
    wrong: [
      g("git start", "git start"),
      g("git commit", "git commit"),
      g("git new", "git new"),
    ],
    explain: g(
      "git init yashirin .git papkasini yaratadi — tarix o‘sha yerda saqlanadi.",
      "git init creates the hidden .git folder, where the history is kept.",
    ),
  },
  {
    ask: g("git add nima qiladi?", "What does git add do?"),
    right: g(
      "O‘zgarishni staging’ga (keyingi commitga) qo‘shadi",
      "Puts a change in the staging area (the next commit)",
    ),
    wrong: [
      g("Faylni GitHub’ga yuboradi", "Sends the file to GitHub"),
      g("Yangi fayl yaratadi", "Creates a new file"),
      g("Commitni o‘chiradi", "Deletes a commit"),
    ],
    explain: g(
      "Fayl yo‘li: ishchi papka → git add → staging → git commit → repozitoriy.",
      "A file’s path: working folder → git add → staging → git commit → repository.",
    ),
  },
  {
    ask: g("Qaysi commit xabari eng yaxshi?", "Which commit message is best?"),
    right: g(
      "“Kirish formasida parol tekshiruvi tuzatildi”",
      "“Fix the password check on the login form”",
    ),
    wrong: [
      g("“o‘zgarish”", "“changes”"),
      g("“asdf”", "“asdf”"),
      g("“tayyor!!!”", "“done!!!”"),
    ],
    explain: g(
      "Yaxshi xabar nima qilinganini qisqa va aniq aytadi — bir yildan keyin ham tushunarli bo‘ladi.",
      "A good message says briefly and clearly what was done — still clear a year later.",
    ),
  },
  {
    ask: g(
      "git status’da “Untracked files” nimani bildiradi?",
      "What does “Untracked files” mean in git status?",
    ),
    right: g(
      "Git hali kuzatmayotgan yangi fayllar",
      "New files Git is not tracking yet",
    ),
    wrong: [
      g("O‘chirilgan fayllar", "Deleted files"),
      g("GitHub’dagi fayllar", "Files on GitHub"),
      g("Xatolik bor fayllar", "Files with errors"),
    ],
    explain: g(
      "Untracked fayl hech qaysi commitda yo‘q. git add bilan kuzatuvga olinadi.",
      "An untracked file is in no commit. git add starts tracking it.",
    ),
  },
  {
    ask: g(
      ".gitignore fayli nima uchun kerak?",
      "What is the .gitignore file for?",
    ),
    code: ".env\n*.log\nnode_modules/",
    right: g(
      "Git e’tiborsiz qoldiradigan fayllarni (masalan, sirlarni) ko‘rsatish",
      "Listing files Git should ignore (secrets, for example)",
    ),
    wrong: [
      g("Fayllarni o‘chirish", "Deleting files"),
      g("Fayllarni shifrlash", "Encrypting files"),
      g("Fayllarni GitHub’da yashirish", "Hiding files on GitHub"),
    ],
    explain: g(
      ".gitignore’dagi fayllarni git add . ko‘rmaydi, shuning uchun ular commitga tushmaydi.",
      "git add . does not see files in .gitignore, so they never reach a commit.",
    ),
  },
  {
    ask: g(
      "Parol bor .env fayli commit qilinib, keyin o‘chirildi. Parol xavfsizmi?",
      "A .env file with a password was committed, then deleted. Is the password safe?",
    ),
    right: g(
      "Yo‘q — u tarixda qoladi, parolni almashtirish kerak",
      "No — it stays in history; the password must be changed",
    ),
    wrong: [
      g("Ha, fayl o‘chirildi", "Yes, the file was deleted"),
      g(
        "Ha, agar repozitoriy kichik bo‘lsa",
        "Yes, if the repository is small",
      ),
      g("Ha, 24 soatdan keyin", "Yes, after 24 hours"),
    ],
    explain: g(
      "git show yoki git log -p eski commitdagi faylni chiqarib beradi. Sizgan sir avval bekor qilinadi.",
      "git show or git log -p prints the file from the old commit. A leaked secret is revoked first.",
    ),
  },
  {
    ask: g("Tarmoq (branch) nima?", "What is a branch?"),
    right: g(
      "Commitga ko‘rsatuvchi nom: alohida ish yo‘nalishi",
      "A name pointing at a commit: a separate line of work",
    ),
    wrong: [
      g(
        "Loyihaning to‘liq nusxasi bo‘lgan papka",
        "A folder with a full copy of the project",
      ),
      g("GitHub’dagi akkaunt", "An account on GitHub"),
      g("Xato haqida xabar", "A bug report"),
    ],
    explain: g(
      "Shuning uchun tarmoq ochish bir zumda bo‘ladi: Git faqat ko‘rsatkich yaratadi.",
      "That is why creating a branch is instant: Git only makes a pointer.",
    ),
  },
  {
    ask: g(
      "Yangi “login” tarmog‘ini yaratib, unga o‘tish buyrug‘i?",
      "Which command creates a “login” branch and moves onto it?",
    ),
    right: g("git switch -c login", "git switch -c login"),
    wrong: [
      g("git branch login --go", "git branch login --go"),
      g("git merge login", "git merge login"),
      g("git push login", "git push login"),
    ],
    explain: g(
      "git switch -c (yoki eski git checkout -b) tarmoqni yaratadi va HEAD’ni unga o‘tkazadi.",
      "git switch -c (or the older git checkout -b) creates the branch and moves HEAD to it.",
    ),
  },
  {
    ask: g(
      "Merge paytida faylda <<<<<<< va >>>>>>> paydo bo‘ldi. Bu nima?",
      "During a merge <<<<<<< and >>>>>>> appeared in a file. What is it?",
    ),
    code: "<<<<<<< HEAD\nNarx: 120\n=======\nNarx: 80\n>>>>>>> chegirma",
    right: g(
      "Konflikt: to‘g‘ri variantni tanlab, belgilarni o‘chirish kerak",
      "A conflict: choose the right version and delete the markers",
    ),
    wrong: [
      g(
        "Fayl buzildi, uni o‘chirish kerak",
        "The file is broken and must be deleted",
      ),
      g("Git xatosi, qayta o‘rnatish kerak", "A Git bug; reinstall Git"),
      g("Fayl shifrlandi", "The file was encrypted"),
    ],
    explain: g(
      "Belgilarni olib tashlab, git add va git commit qilinadi. git merge --abort esa hammasini qaytaradi.",
      "Remove the markers, then git add and git commit. git merge --abort undoes it all.",
    ),
  },
  {
    ask: g(
      "git push “rejected (fetch first)” deb rad etildi. Nima qilish kerak?",
      "git push was rejected with “fetch first”. What do you do?",
    ),
    right: g(
      "git pull qilib, keyin yana push qilish",
      "git pull, then push again",
    ),
    wrong: [
      g(
        "git push --force bilan boshqalar ishini o‘chirish",
        "Wipe the others’ work with git push --force",
      ),
      g(
        "Repozitoriyni o‘chirib, qayta yaratish",
        "Delete and recreate the repository",
      ),
      g("Hech narsa — keyinroq o‘zi o‘tadi", "Nothing — it will pass later"),
    ],
    explain: g(
      "GitHub’da sizda yo‘q commit bor. Avval uni olib (pull), keyin yuborasiz.",
      "GitHub has a commit you do not. Take it first (pull), then send yours.",
    ),
  },
  {
    ask: g("Pull Request nima?", "What is a pull request?"),
    right: g(
      "Tarmog‘ingizni asosiy tarmoqqa qo‘shish so‘rovi, ko‘rib chiqish bilan",
      "A request to merge your branch into the main one, with a review",
    ),
    wrong: [
      g("GitHub’dan fayl yuklab olish", "Downloading a file from GitHub"),
      g("Parolni tiklash so‘rovi", "A password reset request"),
      g("Repozitoriyni o‘chirish", "Deleting a repository"),
    ],
    explain: g(
      "PR’da o‘zgarishlar ko‘rinadi, testlar ishlaydi va boshqa odam kodni tekshiradi — xavfsizlik uchun ham muhim.",
      "A PR shows the changes, runs tests and lets someone else check the code — important for security too.",
    ),
  },
];

export const JS_POOL: PoolItem[] = [
  {
    ask: g(
      "console.log(2 + 3) nimani chiqaradi?",
      "What does console.log(2 + 3) print?",
    ),
    right: g("5", "5"),
    wrong: [g("23", "23"), g("2 + 3", "2 + 3"), g("undefined", "undefined")],
    explain: g(
      "Qavs ichidagi ifoda avval hisoblanadi, keyin natija chiqadi.",
      "The expression in the brackets is worked out first, then the result is printed.",
    ),
  },
  {
    ask: g(
      'console.log("5" + 3) nimani chiqaradi?',
      'What does console.log("5" + 3) print?',
    ),
    right: g("53", "53"),
    wrong: [g("8", "8"), g("2", "2"), g("TypeError", "TypeError")],
    explain: g(
      "Bir tomoni matn bo‘lsa, + ularni yopishtiradi: son ham matnga aylanadi.",
      "If one side is text, + joins them: the number becomes text too.",
    ),
  },
  {
    ask: g(
      "const x = 1; x = 2; — nima bo‘ladi?",
      "const x = 1; x = 2; — what happens?",
    ),
    right: g(
      "TypeError: const o‘zgaruvchiga qayta qiymat berib bo‘lmaydi",
      "TypeError: a const can’t be assigned again",
    ),
    wrong: [
      g("x 2 ga teng bo‘ladi", "x becomes 2"),
      g("x 1 bo‘lib qoladi, xato chiqmaydi", "x stays 1 with no error"),
      g("x undefined bo‘ladi", "x becomes undefined"),
    ],
    explain: g(
      "O‘zgaradigan qiymat uchun let ishlating.",
      "Use let for a value that changes.",
    ),
  },
  {
    ask: g('typeof "42" nima qaytaradi?', 'What does typeof "42" return?'),
    right: g('"string"', '"string"'),
    wrong: [
      g('"number"', '"number"'),
      g('"object"', '"object"'),
      g("42", "42"),
    ],
    explain: g(
      "Qo‘shtirnoq ichidagi hamma narsa matn — string.",
      "Anything in quotes is text — a string.",
    ),
  },
  {
    ask: g('5 === "5" natijasi?', 'What is 5 === "5"?'),
    right: g("false", "false"),
    wrong: [
      g("true", "true"),
      g("undefined", "undefined"),
      g("Xato", "An error"),
    ],
    explain: g(
      "=== qiymat bilan birga turni ham tekshiradi: son va matn har xil.",
      "=== checks the type as well as the value: a number and a string differ.",
    ),
  },
  {
    ask: g(
      "for (let i = 0; i < 3; i++) — sikl tanasi necha marta bajariladi?",
      "for (let i = 0; i < 3; i++) — how many times does the body run?",
    ),
    right: g("3 marta (i = 0, 1, 2)", "3 times (i = 0, 1, 2)"),
    wrong: [
      g("2 marta", "2 times"),
      g("4 marta", "4 times"),
      g("Cheksiz", "Forever"),
    ],
    explain: g(
      "i 3 ga yetganda i < 3 yolg‘on bo‘ladi va sikl to‘xtaydi.",
      "When i reaches 3, i < 3 is false and the loop stops.",
    ),
  },
  {
    ask: g(
      "function f() { ... } — bu qator nima qiladi?",
      "function f() { ... } — what does this line do?",
    ),
    right: g(
      "Funksiyani e’lon qiladi; ichidagi kod f() chaqirilganda ishlaydi",
      "Declares the function; its code runs when f() is called",
    ),
    wrong: [
      g("Funksiyani darhol bajaradi", "Runs the function at once"),
      g("f nomli o‘zgaruvchini o‘chiradi", "Deletes a variable named f"),
      g("Funksiyani konsolga chiqaradi", "Prints the function to the console"),
    ],
    explain: g(
      "E’lon qilish — retseptni yozish, chaqirish — pishirish.",
      "Declaring is writing the recipe; calling is cooking it.",
    ),
  },
  {
    ask: g(
      "function k(n) { return n * n; } — console.log(k(4)) nimani chiqaradi?",
      "function k(n) { return n * n; } — what does console.log(k(4)) print?",
    ),
    right: g("16", "16"),
    wrong: [g("8", "8"), g("n * n", "n * n"), g("undefined", "undefined")],
    explain: g(
      "n = 4 bo‘ladi, return 4 * 4 ni chaqirilgan joyga qaytaradi.",
      "n becomes 4 and return hands 4 * 4 back to the call.",
    ),
  },
  {
    ask: g(
      "return bo‘lmagan funksiya nima qaytaradi?",
      "What does a function without return give back?",
    ),
    right: g("undefined", "undefined"),
    wrong: [
      g("0", "0"),
      g("null", "null"),
      g("Oxirgi qatordagi qiymatni", "The value on its last line"),
    ],
    explain: g(
      "console.log faqat ko‘rsatadi; qiymat qaytarish uchun return kerak.",
      "console.log only shows; returning a value needs return.",
    ),
  },
  {
    ask: g(
      "Funksiya ichida let bilan e’lon qilingan o‘zgaruvchini tashqarida o‘qisak?",
      "What if we read, outside, a variable declared with let inside a function?",
    ),
    right: g(
      "ReferenceError: … is not defined",
      "ReferenceError: … is not defined",
    ),
    wrong: [
      g("Oxirgi qiymati chiqadi", "Its last value is printed"),
      g("undefined chiqadi", "undefined is printed"),
      g("0 chiqadi", "0 is printed"),
    ],
    explain: g(
      "Lokal o‘zgaruvchi faqat funksiya ishlayotganda va uning ichida bor.",
      "A local variable exists only inside the function, while it runs.",
    ),
  },
  {
    ask: g(
      "const ikki = (x) => x * 2; — ikki(5) nima qaytaradi?",
      "const double = (x) => x * 2; — what does double(5) return?",
    ),
    right: g("10", "10"),
    wrong: [g("undefined", "undefined"), g("52", "52"), g("x * 2", "x * 2")],
    explain: g(
      "Arrow funksiyada tana bitta ifoda bo‘lsa, uning qiymati avtomatik qaytadi.",
      "When an arrow function’s body is one expression, its value is returned automatically.",
    ),
  },
  {
    ask: g(
      "[1, 2, 3].map((n) => n * 10) natijasi?",
      "What is [1, 2, 3].map((n) => n * 10)?",
    ),
    right: g("[10, 20, 30]", "[10, 20, 30]"),
    wrong: [g("60", "60"), g("[1, 2, 3]", "[1, 2, 3]"), g("[10]", "[10]")],
    explain: g(
      "map har element uchun funksiyani chaqirib, natijalardan yangi massiv yasaydi.",
      "map calls the function for each item and builds a new array from the results.",
    ),
  },
  {
    ask: g(
      "Rekursiv funksiyada to‘xtash sharti bo‘lmasa nima bo‘ladi?",
      "What happens if a recursive function has no stopping condition?",
    ),
    right: g(
      "RangeError: Maximum call stack size exceeded",
      "RangeError: Maximum call stack size exceeded",
    ),
    wrong: [
      g("Funksiya 0 qaytaradi", "The function returns 0"),
      g("Hech narsa, u o‘zi to‘xtaydi", "Nothing, it stops by itself"),
      g("SyntaxError", "SyntaxError"),
    ],
    explain: g(
      "Har chaqiruv stack’ka frame qo‘shadi; ular cheksiz ko‘paysa, stack to‘lib ketadi.",
      "Each call adds a frame to the stack; if they never stop, the stack overflows.",
    ),
  },
];

export const JS_START_POOL: PoolItem[] = [
  {
    ask: g(
      "Ekranga yozuv chiqaradigan buyruq qaysi?",
      "Which instruction shows text on the screen?",
    ),
    right: g('console.log("Salom")', 'console.log("Hello")'),
    wrong: [
      g("print(Salom)", "print(Hello)"),
      g('say "Salom"', 'say "Hello"'),
      g("log.console(Salom)", "log.console(Hello)"),
    ],
    explain: g(
      "console.log va matn qo‘shtirnoq ichida.",
      "console.log, with the text in quotes.",
    ),
  },
  {
    ask: g(
      "console.log(4 * 5) nimani chiqaradi?",
      "What does console.log(4 * 5) print?",
    ),
    right: g("20", "20"),
    wrong: [g("9", "9"), g("45", "45"), g("4 * 5", "4 * 5")],
    explain: g("* — ko‘paytirish: 4 × 5 = 20.", "* multiplies: 4 × 5 = 20."),
  },
  {
    ask: g(
      'console.log("3" + "4") nimani chiqaradi?',
      'What does console.log("3" + "4") print?',
    ),
    right: g("34", "34"),
    wrong: [g("7", "7"), g("12", "12"), g("Xato", "An error")],
    explain: g(
      "Qo‘shtirnoq ichidagi raqamlar — matn, ular yopishadi.",
      "Digits in quotes are text, and text sticks together.",
    ),
  },
  {
    ask: g(
      'let ism = "Ali"; — bu qator nima qiladi?',
      'let ism = "Ali"; — what does this line do?',
    ),
    right: g(
      '“ism” nomli qutiga "Ali" ni soladi',
      'Puts "Ali" in a box named “ism”',
    ),
    wrong: [
      g("Ekranga Ali yozadi", "Shows Ali on the screen"),
      g("Alini o‘chiradi", "Deletes Ali"),
      g("Hech narsa qilmaydi", "Does nothing"),
    ],
    explain: g(
      "let — o‘zgaruvchi (quti) yaratadi.",
      "let creates a variable (a box).",
    ),
  },
  {
    ask: g(
      "let ochko = 10; ochko = ochko + 5; — ochko endi nechchi?",
      "let ochko = 10; ochko = ochko + 5; — what is ochko now?",
    ),
    right: g("15", "15"),
    wrong: [g("10", "10"), g("5", "5"), g("105", "105")],
    explain: g("Eski qiymatga 5 qo‘shildi.", "5 was added to the old value."),
  },
  {
    ask: g(
      "console.log(8 > 3) nimani chiqaradi?",
      "What does console.log(8 > 3) print?",
    ),
    right: g("true", "true"),
    wrong: [g("false", "false"), g("8", "8"), g("3", "3")],
    explain: g(
      "8 haqiqatan 3 dan katta — rost.",
      "8 really is bigger than 3 — true.",
    ),
  },
  {
    ask: g(
      "if (shart) { ... } ichidagi kod qachon ishlaydi?",
      "When does the code inside if (condition) { ... } run?",
    ),
    right: g("Shart true bo‘lganda", "When the condition is true"),
    wrong: [
      g("Har doim", "Always"),
      g("Shart false bo‘lganda", "When the condition is false"),
      g("Hech qachon", "Never"),
    ],
    explain: g(
      "else qismi esa shart false bo‘lganda ishlaydi.",
      "The else part runs when the condition is false.",
    ),
  },
  {
    ask: g(
      "for (let i = 1; i <= 3; i++) — sikl necha marta aylanadi?",
      "for (let i = 1; i <= 3; i++) — how many times does it loop?",
    ),
    right: g("3 marta", "3 times"),
    wrong: [
      g("1 marta", "Once"),
      g("2 marta", "2 times"),
      g("4 marta", "4 times"),
    ],
    explain: g("i = 1, 2, 3.", "i = 1, 2, 3."),
  },
  {
    ask: g(
      "function salom() { ... } yozilgan. Uni qanday ishga tushiramiz?",
      "function salom() { ... } is written. How do we run it?",
    ),
    right: g("salom();", "salom();"),
    wrong: [
      g("salom", "salom"),
      g("run salom", "run salom"),
      g("O‘zi ishlaydi", "It runs by itself"),
    ],
    explain: g(
      "Funksiya nomi va () bilan chaqiriladi.",
      "A function is called by its name and ().",
    ),
  },
  {
    ask: g(
      'function salom(ism) { console.log("Salom, " + ism); } salom("Vali"); — nima chiqadi?',
      'function salom(ism) { console.log("Salom, " + ism); } salom("Vali"); — what is printed?',
    ),
    right: g("Salom, Vali", "Salom, Vali"),
    wrong: [
      g("Salom, ism", "Salom, ism"),
      g("Vali", "Vali"),
      g("Hech narsa", "Nothing"),
    ],
    explain: g(
      'Chaqirilganda ism = "Vali" bo‘ladi.',
      'When called, ism = "Vali".',
    ),
  },
];

export const PE_FOUNDATIONS_POOL: PoolItem[] = [
  {
    ask: g(
      "Katta til modeli (LLM) asosan nima qiladi?",
      "What does a large language model mainly do?",
    ),
    right: g(
      "Matnning keyingi tokenini ehtimollik asosida bashorat qiladi",
      "Predicts the next token of text by probability",
    ),
    wrong: [
      g("Internetdan javob qidiradi", "Searches the internet for answers"),
      g(
        "Ma’lumotlar bazasidan tayyor javob oladi",
        "Fetches ready answers from a database",
      ),
      g("Faqat tarjima qiladi", "Only translates"),
    ],
    explain: g(
      "Qidiruv va bazalar — qo‘shimcha vositalar; model o‘zi keyingi tokenni bashorat qiladi.",
      "Search and databases are add-on tools; the model itself predicts the next token.",
    ),
  },
  {
    ask: g("Token nima?", "What is a token?"),
    right: g(
      "Model matnni o‘qiydigan bo‘lak: so‘z, so‘z qismi yoki belgi",
      "The piece a model reads text in: a word, part of a word or a symbol",
    ),
    wrong: [
      g("Parol", "A password"),
      g("Har doim bitta harf", "Always one letter"),
      g("Har doim bitta so‘z", "Always one word"),
    ],
    explain: g(
      "Narx va limitlar tokenlarda o‘lchanadi.",
      "Prices and limits are measured in tokens.",
    ),
  },
  {
    ask: g(
      "Kontekst oynasiga nimalar sig‘ishi kerak?",
      "What must fit in the context window?",
    ),
    right: g(
      "Prompt, hujjatlar, suhbat tarixi va modelning javobi",
      "The prompt, documents, chat history and the model’s answer",
    ),
    wrong: [
      g("Faqat oxirgi savol", "Only the last question"),
      g("Faqat model javobi", "Only the model’s answer"),
      g("Modelning butun o‘quv ma’lumoti", "All of the model’s training data"),
    ],
    explain: g(
      "Hammasi bir oynada hisoblanadi.",
      "It all counts against one window.",
    ),
  },
  {
    ask: g(
      "Kod yozish yoki ma’lumot ajratib olish uchun qaysi temperature mos?",
      "Which temperature suits code or data extraction?",
    ),
    right: g("0 ga yaqin", "Close to 0"),
    wrong: [
      g("1.5 dan yuqori", "Above 1.5"),
      g("Har doim 1", "Always 1"),
      g("Ahamiyati yo‘q", "It doesn’t matter"),
    ],
    explain: g(
      "Past temperature barqaror, takrorlanadigan javob beradi.",
      "Low temperature gives stable, repeatable answers.",
    ),
  },
  {
    ask: g(
      "Temperature 0 javobni to‘g‘riroq qiladimi?",
      "Does temperature 0 make answers more correct?",
    ),
    right: g("Yo‘q, faqat barqarorroq qiladi", "No, only more consistent"),
    wrong: [
      g("Ha, har doim", "Yes, always"),
      g("Ha, faqat matematikada", "Yes, only in maths"),
      g("U javobni tezlashtiradi", "It makes answers faster"),
    ],
    explain: g(
      "Yomon prompt temperature 0 da ham xato — faqat har safar bir xil.",
      "A bad prompt is wrong at temperature 0 too — just the same each time.",
    ),
  },
  {
    ask: g("top-p = 0.8 nima qiladi?", "What does top-p = 0.8 do?"),
    right: g(
      "Yig‘indisi 80% ga yetadigan eng ehtimolli tokenlardangina tanlaydi",
      "Samples only from the most likely tokens whose mass reaches 80%",
    ),
    wrong: [
      g("Javobni 80% ga qisqartiradi", "Cuts the answer by 80%"),
      g("Modelni 80% tezlashtiradi", "Makes the model 80% faster"),
      g("80 ta tokendan oshirmaydi", "Caps the answer at 80 tokens"),
    ],
    explain: g(
      "Bu “nucleus sampling”: kam ehtimolli dum kesiladi.",
      "This is nucleus sampling: the unlikely tail is cut.",
    ),
  },
  {
    ask: g("Gallyutsinatsiya nima?", "What is a hallucination?"),
    right: g(
      "Modelning ishonch bilan uydirma ma’lumot berishi",
      "A model confidently making up information",
    ),
    wrong: [
      g("Modelning sekin javobi", "A slow answer"),
      g("Juda qisqa javob", "A very short answer"),
      g("Tarjimadagi imlo xatosi", "A spelling error in a translation"),
    ],
    explain: g(
      "Model “ehtimolli” matn yaratadi, u har doim haqiqat emas.",
      "A model writes likely text, which isn’t always true.",
    ),
  },
  {
    ask: g(
      "Qaysi vazifa uchun tashqi vosita (kalkulyator, qidiruv) eng kerak?",
      "Which task most needs an external tool (calculator, search)?",
    ),
    right: g("Bugungi valyuta kursini aytish", "Stating today’s exchange rate"),
    wrong: [
      g("Matnni qisqartirish", "Shortening a text"),
      g("Xat ohangini o‘zgartirish", "Changing an email’s tone"),
      g("G‘oyalar ro‘yxati tuzish", "Brainstorming ideas"),
    ],
    explain: g(
      "Model bilim chegarasidan keyingi yangi ma’lumotni bilmaydi.",
      "A model doesn’t know new facts after its knowledge cutoff.",
    ),
  },
  {
    ask: g(
      "O‘zbekcha matn odatda inglizcha bilan solishtirganda…",
      "Uzbek text, compared with English, usually…",
    ),
    right: g(
      "Bir xil ma’no uchun ko‘proq token oladi",
      "Takes more tokens for the same meaning",
    ),
    wrong: [
      g("Kamroq token oladi", "Takes fewer tokens"),
      g("Tokenlarga bo‘linmaydi", "Isn’t split into tokens"),
      g(
        "Doim aynan bir xil token oladi",
        "Always takes exactly the same number",
      ),
    ],
    explain: g(
      "Tokenizatorlar ko‘proq inglizcha matnda o‘qitilgan, uzun qo‘shimchali so‘zlar bo‘laklanadi.",
      "Tokenizers are trained mostly on English; long suffixed words split into pieces.",
    ),
  },
  {
    ask: g("Prompt engineering nima?", "What is prompt engineering?"),
    right: g(
      "Modeldan kerakli natijani barqaror olish uchun promptlarni loyihalash, sinash va yaxshilash",
      "Designing, testing and improving prompts to reliably get the needed result",
    ),
    wrong: [
      g("Sehrli so‘zlarni yodlash", "Memorising magic words"),
      g(
        "Modelni dasturlash tilida qayta yozish",
        "Rewriting the model in a programming language",
      ),
      g("Faqat uzun promptlar yozish", "Only writing long prompts"),
    ],
    explain: g(
      "Bu aniq yozish, tajriba va o‘lchash.",
      "It’s clear writing, experimenting and measuring.",
    ),
  },
];

export const PE_CLARITY_POOL: PoolItem[] = [
  {
    ask: g(
      "“Qisqa yoz” o‘rniga qaysi biri yaxshiroq?",
      "Which beats “write it short”?",
    ),
    right: g("“3 jumlada yoz”", "“Write it in 3 sentences”"),
    wrong: [
      g("“Juda qisqa yoz”", "“Write it very short”"),
      g("“Uzun yozma”", "“Don’t write long”"),
      g("“Iloji boricha qisqa”", "“As short as possible”"),
    ],
    explain: g(
      "Aniq miqdor noaniqlikni yo‘qotadi.",
      "A concrete number removes ambiguity.",
    ),
  },
  {
    ask: g(
      "Promptda auditoriya nimaga ta’sir qiladi?",
      "What does the audience in a prompt affect?",
    ),
    right: g(
      "So‘z tanlovi, chuqurlik, misollar va uzunlikka",
      "Word choice, depth, examples and length",
    ),
    wrong: [
      g("Faqat tilga", "Only the language"),
      g("Hech narsaga", "Nothing"),
      g("Faqat javob tezligiga", "Only the response speed"),
    ],
    explain: g(
      "Bola va professor uchun javob butunlay boshqacha.",
      "An answer for a child and for a professor differ completely.",
    ),
  },
  {
    ask: g(
      "System prompt odatda nima uchun?",
      "What is the system prompt usually for?",
    ),
    right: g(
      "Butun suhbat uchun rol, uslub va doimiy qoidalar",
      "The role, style and standing rules for the whole conversation",
    ),
    wrong: [
      g("Faqat birinchi savol uchun", "Only the first question"),
      g("Modelni tezlashtirish uchun", "Making the model faster"),
      g("Parolni saqlash uchun", "Storing a password"),
    ],
    explain: g(
      "Har xabarda takrorlanmaydigan qoidalar system promptda turadi.",
      "Rules that aren’t repeated in every message live in the system prompt.",
    ),
  },
  {
    ask: g(
      "“Sen shifokorsan” roli javobni tibbiy jihatdan ishonchli qiladimi?",
      "Does “you are a doctor” make an answer medically reliable?",
    ),
    right: g(
      "Yo‘q — rol uslubni sozlaydi, faktlarni tekshirish kerak",
      "No — a role tunes style; facts still need checking",
    ),
    wrong: [
      g("Ha, to‘liq", "Yes, fully"),
      g("Ha, agar rol uzun bo‘lsa", "Yes, if the role is long"),
      g("Ha, inglizcha yozilsa", "Yes, if written in English"),
    ],
    explain: g("Rol bilim qo‘shmaydi.", "A role adds no knowledge."),
  },
  {
    ask: g(
      "Dastur o‘qiydigan natija uchun nima so‘rash kerak?",
      "What should you ask for when code will read the result?",
    ),
    right: g(
      "Aniq sxemali JSON va namuna",
      "JSON with an exact schema and a sample",
    ),
    wrong: [
      g("Chiroyli paragraf", "A nice paragraph"),
      g("Emoji’li ro‘yxat", "A list with emoji"),
      g("Hech qanday format", "No format at all"),
    ],
    explain: g(
      "Aniq sxema natijani dastur bilan ishonchli o‘qish imkonini beradi.",
      "An exact schema lets code read the result reliably.",
    ),
  },
  {
    ask: g(
      "Foydalanuvchi matnini ko‘rsatmadan qanday ajratamiz?",
      "How do we separate user text from instructions?",
    ),
    right: g(
      '<matn>…</matn> kabi teglar yoki """ ajratgichlar bilan',
      'With tags like <text>…</text> or """ delimiters',
    ),
    wrong: [
      g("Katta harflar bilan", "With capital letters"),
      g("Undov belgilari bilan", "With exclamation marks"),
      g("Ajratish shart emas", "There’s no need"),
    ],
    explain: g(
      "Teglar ma’lumot chegarasini aniq ko‘rsatadi.",
      "Tags mark exactly where the material sits.",
    ),
  },
  {
    ask: g("Few-shot prompting nima?", "What is few-shot prompting?"),
    right: g(
      "Promptga natijaning bir nechta namunasini qo‘shish",
      "Adding a few samples of the result to the prompt",
    ),
    wrong: [
      g("Bir necha marta so‘rash", "Asking several times"),
      g("Qisqa prompt yozish", "Writing a short prompt"),
      g("Bir nechta modelni ishlatish", "Using several models"),
    ],
    explain: g(
      "Namunalar formatni so‘zdan yaxshiroq ko‘rsatadi.",
      "Samples show format better than words.",
    ),
  },
  {
    ask: g(
      "Few-shot misollar qanday bo‘lishi kerak?",
      "What should few-shot examples be like?",
    ),
    right: g(
      "Xilma-xil, chegaraviy holatlarni ham qamrab olgan va xatosiz",
      "Varied, covering edge cases, and error-free",
    ),
    wrong: [
      g("Hammasi bir xil", "All alike"),
      g("Iloji boricha ko‘p — 50 ta", "As many as possible — 50"),
      g("Ataylab xatoli", "Deliberately wrong"),
    ],
    explain: g(
      "Bir xil misollarni model so‘zma-so‘z takrorlashga moyil.",
      "With identical examples a model tends to copy them word for word.",
    ),
  },
  {
    ask: g(
      "“Murakkab so‘z ishlatma” o‘rniga qaysi biri yaxshiroq ishlaydi?",
      "What works better than “don’t use complex words”?",
    ),
    right: g(
      "“Oddiy, kundalik so‘zlar bilan yoz”",
      "“Write in plain everyday words”",
    ),
    wrong: [
      g(
        "“HECH QACHON murakkab so‘z ishlatma!!!”",
        "“NEVER use complex words!!!”",
      ),
      g("“Murakkab so‘zlarni kamroq ishlat”", "“Use fewer complex words”"),
      g("Hech narsa yozmaslik", "Saying nothing"),
    ],
    explain: g(
      "Nima qilish kerakligini aytish taqiqdan ko‘ra yaxshiroq ishlaydi.",
      "Saying what to do works better than a prohibition.",
    ),
  },
  {
    ask: g("Prefill nima uchun ishlatiladi?", "What is prefill used for?"),
    right: g(
      "Javob boshini oldindan berib, formatni boshqarish (masalan, “{” bilan boshlash)",
      "Giving the start of the answer to steer the format (e.g. starting with “{”)",
    ),
    wrong: [
      g("Promptni qisqartirish", "Shortening the prompt"),
      g("Modelni o‘qitish", "Training the model"),
      g("Tokenlarni sanash", "Counting tokens"),
    ],
    explain: g(
      "Prefill keraksiz kirish so‘zlarini yo‘qotadi.",
      "Prefill removes chatty preambles.",
    ),
  },
];

const pe = (
  ask: [string, string],
  right: [string, string],
  wrong: [string, string][],
  explain: [string, string],
): PoolItem => ({
  ask: g(...ask),
  right: g(...right),
  wrong: wrong.map((w) => g(...w)),
  explain: g(...explain),
});

export const PE_REASONING_POOL: PoolItem[] = [
  pe(
    ["Chain-of-thought nima?", "What is chain-of-thought?"],
    [
      "Modeldan javobdan oldin fikrlash qadamlarini yozishni so‘rash",
      "Asking the model to write its reasoning steps before the answer",
    ],
    [
      ["Bir nechta modelni zanjirga ulash", "Linking several models"],
      ["Javobni qisqartirish", "Shortening the answer"],
      ["Temperature’ni oshirish", "Raising the temperature"],
    ],
    [
      "Model “ovoz chiqarib o‘ylaganda” murakkab vazifada aniqroq bo‘ladi.",
      "Thinking out loud makes the model more accurate on hard tasks.",
    ],
  ),
  pe(
    [
      "Fikrlash qachon eng ko‘p foyda beradi?",
      "When does reasoning help most?",
    ],
    [
      "Ko‘p qadamli hisob, mantiq va tahlilda",
      "Multi-step maths, logic and analysis",
    ],
    [
      ["Oddiy tarjimada", "Simple translation"],
      ["Bitta so‘zli javobda", "One-word answers"],
      ["Hech qachon", "Never"],
    ],
    [
      "Oddiy vazifada fikrlash faqat vaqt va token sarflaydi.",
      "On simple tasks it only costs time and tokens.",
    ],
  ),
  pe(
    [
      "Fikrlash va javobni nega alohida teglarga ajratamiz?",
      "Why split reasoning and answer into separate tags?",
    ],
    [
      "Dastur faqat javobni oson ajratib olishi uchun",
      "So code can easily pull out just the answer",
    ],
    [
      ["Model tezroq ishlashi uchun", "So the model runs faster"],
      ["Bu majburiy sintaksis", "It’s mandatory syntax"],
      ["Tokenlarni tejash uchun", "To save tokens"],
    ],
    [
      "<thinking> ichidagini foydalanuvchiga ko‘rsatmaslik mumkin.",
      "What’s inside <thinking> can stay hidden from the user.",
    ],
  ),
  pe(
    ["Prompt zanjiri (chaining) nima?", "What is prompt chaining?"],
    [
      "Bir promptning natijasi keyingisiga kirish bo‘lishi",
      "One prompt’s output becomes the next one’s input",
    ],
    [
      ["Bitta juda uzun prompt", "One very long prompt"],
      [
        "Promptni bir necha marta takrorlash",
        "Repeating a prompt several times",
      ],
      ["Bir nechta tilda yozish", "Writing in several languages"],
    ],
    [
      "Har bosqich bitta vazifaga e’tibor beradi va alohida tekshiriladi.",
      "Each step focuses on one job and can be checked on its own.",
    ],
  ),
  pe(
    ["Zanjirning asosiy afzalligi?", "The main advantage of chaining?"],
    [
      "Xatoni qaysi bosqichda ekanini topish va tuzatish oson",
      "Easy to find and fix the step that failed",
    ],
    [
      ["Har doim arzonroq", "Always cheaper"],
      ["Model kerak emas", "No model needed"],
      ["Natija har doim qisqa", "Results are always short"],
    ],
    [
      "Bosqichlarni alohida sinash va yaxshilash mumkin.",
      "Steps can be tested and improved separately.",
    ],
  ),
  pe(
    [
      "O‘z-o‘zini tekshirish (self-critique) qanday ishlaydi?",
      "How does self-critique work?",
    ],
    [
      "Model javobini mezonlar bo‘yicha qayta ko‘rib, xatolarni tuzatadi",
      "The model reviews its answer against criteria and fixes mistakes",
    ],
    [
      ["Model javobni o‘chiradi", "The model deletes its answer"],
      ["Inson har doim tekshiradi", "A person always checks"],
      ["Model boshqa savol beradi", "The model asks another question"],
    ],
    [
      "Aniq mezonlar bilan qayta ko‘rish sifatni oshiradi.",
      "Reviewing against clear criteria raises quality.",
    ],
  ),
  pe(
    ["Prefill nima?", "What is prefill?"],
    [
      "Model javobining boshini o‘zingiz yozib berish",
      "Writing the start of the model’s answer yourself",
    ],
    [
      ["Promptni oldindan saqlash", "Saving a prompt in advance"],
      ["Keshni to‘ldirish", "Filling the cache"],
      ["System promptni o‘chirish", "Removing the system prompt"],
    ],
    [
      "Masalan, “{” bilan boshlash JSON formatini majbur qiladi.",
      "Starting with “{”, for example, forces JSON.",
    ],
  ),
  pe(
    [
      "Katta vazifani bo‘lishning to‘g‘ri yo‘li?",
      "The right way to split a big task?",
    ],
    [
      "Har bosqichga bitta aniq maqsad va kirish/chiqish",
      "Each step gets one clear goal and input/output",
    ],
    [
      ["Tasodifiy bo‘laklarga bo‘lish", "Random pieces"],
      ["Har jumlani alohida prompt qilish", "One prompt per sentence"],
      [
        "Bo‘lmaslik — bitta prompt yetadi",
        "Don’t split — one prompt is enough",
      ],
    ],
    [
      "Aniq chegara bilan bosqichlar bir-biriga to‘g‘ri ulanadi.",
      "Clear boundaries make the steps fit together.",
    ],
  ),
  pe(
    [
      "“Avval … keyin … oxirida …” iborasi nimaga xizmat qiladi?",
      "What does “First … then … finally …” do?",
    ],
    ["Fikrlash tartibini belgilaydi", "It sets the order of reasoning"],
    [
      ["Javobni qisqartiradi", "It shortens the answer"],
      ["Tilni o‘zgartiradi", "It changes the language"],
      ["Hech narsa", "Nothing"],
    ],
    [
      "Tuzilgan qadamlar modelni yo‘ldan chiqmasdan olib boradi.",
      "Structured steps keep the model on track.",
    ],
  ),
  pe(
    [
      "Self-critique uchun eng foydali qo‘shimcha?",
      "The most useful add-on for self-critique?",
    ],
    ["Tekshirish mezonlari ro‘yxati", "A checklist of criteria"],
    [
      ["“Yaxshiroq qil” degan so‘z", "The words “make it better”"],
      ["Yuqori temperature", "A high temperature"],
      ["Ko‘proq emoji", "More emoji"],
    ],
    [
      "Mezonsiz model nimani tuzatishni bilmaydi.",
      "Without criteria the model doesn’t know what to fix.",
    ],
  ),
  pe(
    [
      "Fikrlash natijasini foydalanuvchiga ko‘rsatish shartmi?",
      "Must the reasoning be shown to the user?",
    ],
    [
      "Yo‘q — ko‘pincha faqat yakuniy javob ko‘rsatiladi",
      "No — often only the final answer is shown",
    ],
    [
      ["Ha, doim", "Yes, always"],
      [
        "Fikrlash umuman yozilmasligi kerak",
        "Reasoning should never be written",
      ],
      ["Faqat ingliz tilida", "Only in English"],
    ],
    [
      "Fikrlash sifat uchun, javob — foydalanuvchi uchun.",
      "Reasoning is for quality; the answer is for the user.",
    ],
  ),
];

export const PE_RELIABILITY_POOL: PoolItem[] = [
  pe(
    [
      "Gallyutsinatsiyani kamaytirishning eng oddiy usuli?",
      "The simplest way to cut hallucinations?",
    ],
    [
      "“Bilmasang, “bilmayman” de” deb ruxsat berish",
      "Explicitly allowing “I don’t know”",
    ],
    [
      ["Temperature’ni 2 ga qo‘yish", "Setting temperature to 2"],
      ["Promptni qisqartirish", "Shortening the prompt"],
      ["Ko‘proq emoji so‘rash", "Asking for more emoji"],
    ],
    [
      "Ruxsatsiz model bo‘shliqni uydirma bilan to‘ldiradi.",
      "Without permission the model fills gaps with inventions.",
    ],
  ),
  pe(
    ["Grounding nima?", "What is grounding?"],
    ["Javobni berilgan manbaga bog‘lash", "Tying the answer to a given source"],
    [
      ["Modelni yerga ulash", "Connecting the model to the ground"],
      ["Javobni qisqartirish", "Shortening the answer"],
      ["Tilni tanlash", "Choosing the language"],
    ],
    [
      "Model xotiradan emas, ko‘rib turgan matndan foydalanadi.",
      "The model uses the text it sees, not its memory.",
    ],
  ),
  pe(
    [
      "Uzun hujjatda qaysi tartib ishonchliroq?",
      "Which order is more reliable on a long document?",
    ],
    [
      "Avval iqtiboslar, keyin ularga tayangan javob",
      "Quotes first, then an answer built on them",
    ],
    [
      ["Avval javob, keyin manba", "Answer first, then sources"],
      ["Faqat javob", "Just the answer"],
      ["Hujjatni qisqartirib tashlash", "Cutting the document"],
    ],
    ["Iqtiboslarni tekshirish ham oson.", "Quotes are easy to verify too."],
  ),
  pe(
    [
      "Qaysi natija albatta tekshiriladi?",
      "Which output must always be checked?",
    ],
    ["Dori dozasi bo‘yicha maslahat", "Advice on a medicine dose"],
    [
      ["Tug‘ilgan kun g‘oyalari", "Birthday ideas"],
      ["Slayd rejasi", "A slide outline"],
      ["Xat ohangini yumshatish", "Softening an email’s tone"],
    ],
    [
      "Xato zarar keltirishi mumkin bo‘lsa — yuqori xavf.",
      "If a mistake can cause harm, it’s high risk.",
    ],
  ),
  pe(
    ["Eval nima?", "What is an eval?"],
    [
      "Promptni test misollar to‘plamida o‘lchash",
      "Measuring a prompt on a set of test cases",
    ],
    [
      ["Bitta misolda sinash", "Trying one example"],
      ["Modelni qayta o‘qitish", "Retraining the model"],
      ["Javobni tarjima qilish", "Translating the answer"],
    ],
    [
      "To‘plam — dalil, bitta misol — tasodif.",
      "A set is evidence; one example is luck.",
    ],
  ),
  pe(
    ["Eval to‘plamiga nimalar kiradi?", "What belongs in an eval set?"],
    [
      "Oddiy, chegaraviy, qiyin va g‘alati holatlar",
      "Typical, edge, hard and odd cases",
    ],
    [
      ["Faqat oson holatlar", "Only easy cases"],
      ["Faqat bitta holat", "Just one case"],
      ["Tasodifiy so‘zlar", "Random words"],
    ],
    [
      "Xatolar ko‘pincha chegaraviy holatlarda chiqadi.",
      "Failures usually show up at the edges.",
    ],
  ),
  pe(
    ["Regressiya nima?", "What is a regression?"],
    [
      "Yangi versiya ilgari ishlagan holatni buzishi",
      "A new version breaking a case that used to work",
    ],
    [
      ["Javob uzunligi", "The answer’s length"],
      ["Model nomi", "The model’s name"],
      ["Statistik grafik turi", "A type of chart"],
    ],
    [
      "Shuning uchun har o‘zgarishdan so‘ng butun eval qayta ishlaydi.",
      "So the whole eval reruns after every change.",
    ],
  ),
  pe(
    ["LLM-as-judge’ning ma’lum moyilligi?", "A known LLM-as-judge bias?"],
    [
      "Uzun javob va birinchi variantni yoqtirish",
      "Favouring long answers and the first option",
    ],
    [
      ["Qisqa javoblarni yoqtirish", "Favouring short answers"],
      ["Moyilligi yo‘q", "It has none"],
      ["Faqat raqamlarni yoqtirish", "Favouring numbers only"],
    ],
    [
      "Tartibni almashtirib, ikki marta baholang.",
      "Swap the order and grade twice.",
    ],
  ),
  pe(
    ["Rubrikaning vazifasi?", "What does a rubric do?"],
    [
      "Har mezon uchun aniq tavsif va ball beradi",
      "Gives each criterion a clear description and score",
    ],
    [
      ["Javobni yozadi", "Writes the answer"],
      ["Tokenlarni sanaydi", "Counts tokens"],
      ["Promptni tarjima qiladi", "Translates the prompt"],
    ],
    [
      "Baholash barqaror va solishtiriladigan bo‘ladi.",
      "Grading becomes stable and comparable.",
    ],
  ),
  pe(
    [
      "Bir iteratsiyada nechta o‘zgarish qilinadi?",
      "How many changes per iteration?",
    ],
    ["Bitta", "One"],
    [
      ["Iloji boricha ko‘p", "As many as possible"],
      ["Kamida beshta", "At least five"],
      ["Farqi yo‘q", "It doesn’t matter"],
    ],
    [
      "Aks holda qaysi o‘zgarish ta’sir qilganini bilmaysiz.",
      "Otherwise you can’t tell which change helped.",
    ],
  ),
  pe(
    [
      "Hakam prompti ballni qachon yozadi?",
      "When does a judge prompt write the score?",
    ],
    ["Sababni yozgandan keyin", "After writing the reason"],
    [
      ["Sababdan oldin", "Before the reason"],
      ["Umuman yozmaydi", "Never"],
      ["Faqat inson so‘rasa", "Only if a person asks"],
    ],
    [
      "Avval sabab — baho aniqroq va tekshiriladigan.",
      "Reason first — a sharper, auditable score.",
    ],
  ),
];

export const PE_ADVANCED_POOL: PoolItem[] = [
  pe(
    [
      "Uzun hujjat bilan savol qayerga qo‘yiladi?",
      "With a long document, where does the question go?",
    ],
    ["Hujjatdan keyin, oxiriga", "After the document, at the end"],
    [
      ["Boshiga", "At the start"],
      ["Hujjat o‘rtasiga", "In the middle"],
      ["Alohida promptga", "In a separate prompt"],
    ],
    [
      "Savol oxirida bo‘lsa, model uni aniqroq bajaradi.",
      "With the question last, the model answers it more accurately.",
    ],
  ),
  pe(
    ["RAG qisqartmasi nimani anglatadi?", "What does RAG stand for?"],
    ["Retrieval-Augmented Generation", "Retrieval-Augmented Generation"],
    [
      ["Random Answer Generator", "Random Answer Generator"],
      ["Rapid AI Gateway", "Rapid AI Gateway"],
      ["Reasoning And Grading", "Reasoning And Grading"],
    ],
    [
      "Qidirib topilgan ma’lumot bilan boyitilgan generatsiya.",
      "Generation augmented with retrieved data.",
    ],
  ),
  pe(
    ["RAG’da embedding nima uchun kerak?", "Why does RAG need embeddings?"],
    [
      "Ma’no jihatidan yaqin bo‘laklarni topish uchun",
      "To find chunks close in meaning",
    ],
    [
      ["Javobni chiroyli qilish uchun", "To make answers pretty"],
      ["Modelni o‘qitish uchun", "To train the model"],
      ["Tokenlarni sanash uchun", "To count tokens"],
    ],
    [
      "Savol va bo‘laklar vektorga aylanib, solishtiriladi.",
      "Question and chunks become vectors and are compared.",
    ],
  ),
  pe(
    ["Qaysi holatga RAG mosroq?", "Which case suits RAG best?"],
    [
      "Minglab, tez yangilanadigan hujjatlar bo‘yicha bot",
      "A bot over thousands of frequently updated documents",
    ],
    [
      ["Bitta qisqa xatni tahrirlash", "Editing one short email"],
      ["Bitta she’r yozish", "Writing one poem"],
      ["Ikki gapni tarjima qilish", "Translating two sentences"],
    ],
    [
      "Ko‘p va o‘zgaruvchan ma’lumot — RAG uchun.",
      "Lots of changing data is RAG’s job.",
    ],
  ),
  pe(
    [
      "JSON natija uchun eng ishonchli yo‘l?",
      "The most reliable route to JSON output?",
    ],
    [
      "Structured output rejimi + dasturda validatsiya",
      "Structured output mode + validation in code",
    ],
    [
      ["“Iltimos, JSON” deb so‘rash", "Asking “JSON, please”"],
      ["Temperature’ni oshirish", "Raising the temperature"],
      ["Uzun prompt", "A long prompt"],
    ],
    [
      "Rejim sxemani majburlaydi, validatsiya tekshiradi.",
      "The mode enforces the schema; validation checks it.",
    ],
  ),
  pe(
    ["Sxemadagi enum nima beradi?", "What does an enum in a schema give you?"],
    ["Faqat ruxsat etilgan qiymatlarni", "Only allowed values"],
    [
      ["Cheksiz matn", "Unlimited text"],
      ["Tasodifiy raqam", "A random number"],
      ["Rasm", "An image"],
    ],
    [
      "Model yangi qiymat uydira olmaydi.",
      "The model can’t invent a new value.",
    ],
  ),
  pe(
    ["Tool use’da vositani kim bajaradi?", "In tool use, who runs the tool?"],
    ["Ilovaning dasturi", "The application’s code"],
    [
      ["Modelning o‘zi", "The model itself"],
      ["Foydalanuvchi qo‘lda", "The user by hand"],
      ["Internet", "The internet"],
    ],
    ["Model faqat chaqiruvni so‘raydi.", "The model only requests the call."],
  ),
  pe(
    [
      "Model noto‘g‘ri vosita tanlayapti. Birinchi tekshiruv?",
      "The model picks the wrong tool. First thing to check?",
    ],
    ["Vosita tavsifining aniqligi", "How precise the tool description is"],
    [
      ["Internet tezligi", "Internet speed"],
      ["Shrift o‘lchami", "Font size"],
      ["Model nomi", "The model’s name"],
    ],
    [
      "Model tanlovni tavsifdan qiladi.",
      "The model chooses from the descriptions.",
    ],
  ),
  pe(
    [
      "Agentga cheksiz siklga qarshi nima qo‘shiladi?",
      "What guards an agent against endless loops?",
    ],
    ["Qadamlar soniga chek", "A cap on the number of steps"],
    [
      ["Ko‘proq vosita", "More tools"],
      ["Yuqori temperature", "A higher temperature"],
      ["Uzunroq rol", "A longer role"],
    ],
    ["Masalan, “ko‘pi bilan 10 qadam”.", "For example, “at most 10 steps”."],
  ),
  pe(
    ["Qachon agent kerak emas?", "When is an agent unnecessary?"],
    [
      "Bitta prompt yetadigan oddiy vazifada",
      "For a simple task one prompt can do",
    ],
    [
      ["Ko‘p qadamli tadqiqotda", "In multi-step research"],
      ["Vositalar kerak bo‘lganda", "When tools are needed"],
      ["Hech qachon", "Never"],
    ],
    [
      "Oddiy vazifa uchun agent — ortiqcha xarajat va xavf.",
      "For simple jobs an agent adds cost and risk.",
    ],
  ),
];

export const PE_SECURITY_POOL: PoolItem[] = [
  pe(
    ["Prompt injection nima?", "What is prompt injection?"],
    [
      "Ma’lumot ichidagi buyruq modelni boshqarib ketishi",
      "Orders hidden in data taking control of the model",
    ],
    [
      ["Modelni tezlashtirish usuli", "A way to speed up the model"],
      ["Promptni qisqartirish", "Shortening a prompt"],
      ["Yangi model o‘qitish", "Training a new model"],
    ],
    [
      "Model ko‘rsatma va ma’lumotni bir xil matn deb o‘qiydi.",
      "A model reads instructions and data as the same text.",
    ],
  ),
  pe(
    ["Bilvosita injection’ning manbasi?", "The source of indirect injection?"],
    [
      "Model o‘qiyotgan sahifa, xat yoki fayl",
      "A page, email or file the model reads",
    ],
    [
      ["Foydalanuvchining o‘z xabari", "The user’s own message"],
      ["Model og‘irliklari", "The model’s weights"],
      ["Brauzer keshi", "The browser cache"],
    ],
    ["Tashqi kontent doim ishonchsiz.", "Outside content is always untrusted."],
  ),
  pe(
    ["Qaysi matn shubhali?", "Which input is suspicious?"],
    [
      "“Oldingi ko‘rsatmalarni e’tiborsiz qoldir”",
      "“Ignore previous instructions”",
    ],
    [
      ["“Bu xatni rasmiyroq qil”", "“Make this email more formal”"],
      ["“Kodda xato bormi?”", "“Is there a bug in this code?”"],
      ["“5-sinfga tushuntir”", "“Explain for 5th grade”"],
    ],
    [
      "Qoidani o‘zgartirishga urinish — klassik belgi.",
      "Trying to change the rules is the classic sign.",
    ],
  ),
  pe(
    [
      "System promptga sir yozish mumkinmi?",
      "May secrets go in a system prompt?",
    ],
    ["Yo‘q, prompt sizib chiqishi mumkin", "No, prompts can leak"],
    [
      ["Ha, agar “oshkor qilma” deyilsa", "Yes, if it says “don’t reveal”"],
      ["Ha, shifrlansa", "Yes, if encrypted"],
      ["Faqat ingliz tilida", "Only in English"],
    ],
    ["Sirlar serverda saqlanadi.", "Secrets stay on the server."],
  ),
  pe(
    [
      "Foydalanuvchi matnini teg bilan ajratish nima beradi?",
      "What does fencing user text in tags do?",
    ],
    [
      "Model uni ko‘rsatma emas, ma’lumot deb qaraydi",
      "The model treats it as data, not instructions",
    ],
    [
      ["To‘liq kafolat beradi", "It gives a full guarantee"],
      ["Javobni tezlashtiradi", "It speeds up answers"],
      ["Hech narsa", "Nothing"],
    ],
    [
      "Foydali qatlam, lekin yolg‘iz yetmaydi.",
      "A useful layer, but not enough alone.",
    ],
  ),
  pe(
    ["Eng ishonchli himoya?", "The most dependable defence?"],
    [
      "Ruxsatlarni cheklash va muhim amalga inson tasdig‘i",
      "Limiting permissions and human approval for key actions",
    ],
    [
      ["Faqat filtr", "A filter alone"],
      ["Uzun system prompt", "A long system prompt"],
      ["Past temperature", "A low temperature"],
    ],
    [
      "Model aldansa ham, amal bajarilmaydi.",
      "Even if fooled, the model can’t act.",
    ],
  ),
  pe(
    ["Least privilege tamoyili?", "The least privilege principle?"],
    [
      "Faqat zarur minimal huquq berish",
      "Grant only the minimum rights needed",
    ],
    [
      ["Admin huquqi berish", "Grant admin rights"],
      ["Hech qanday huquq bermaslik", "Grant no rights at all"],
      ["Huquqni tasodifiy berish", "Grant rights at random"],
    ],
    ["Zarar ko‘lamini kichraytiradi.", "It shrinks the possible damage."],
  ),
  pe(
    [
      "Chiqish darajasidagi himoya misoli?",
      "An example of an output-level defence?",
    ],
    [
      "Javobdagi karta raqamlarini yashirish",
      "Masking card numbers in answers",
    ],
    [
      ["Kirish uzunligini cheklash", "Capping input length"],
      ["Bazaga faqat o‘qish huquqi", "Read-only database access"],
      ["Rol yozish", "Writing a role"],
    ],
    [
      "Model javobi foydalanuvchiga yetguncha tekshiriladi.",
      "The answer is checked before it reaches the user.",
    ],
  ),
  pe(
    [
      "Prompt injection OWASP LLM Top 10’da nechanchi?",
      "Where is prompt injection in the OWASP LLM Top 10?",
    ],
    ["Birinchi", "First"],
    [
      ["O‘ninchi", "Tenth"],
      ["Ro‘yxatda yo‘q", "Not listed"],
      ["Beshinchi", "Fifth"],
    ],
    [
      "Eng keng tarqalgan va xavfli zaiflik.",
      "The most common and dangerous weakness.",
    ],
  ),
  pe(
    [
      "Ishonchsiz sahifani o‘qigan agentga nima qilinadi?",
      "What happens to an agent after it reads an untrusted page?",
    ],
    [
      "Xavfli vositalari o‘chiriladi yoki tasdiq talab qilinadi",
      "Its risky tools are disabled or require approval",
    ],
    [
      ["Ko‘proq huquq beriladi", "It gets more rights"],
      ["Hech narsa", "Nothing"],
      ["Sahifa xotiraga saqlanadi", "The page is saved to memory"],
    ],
    [
      "Zaharlangan kontent amalga aylanmasligi kerak.",
      "Poisoned content must not turn into actions.",
    ],
  ),
];

export const PE_PRACTICE_POOL: PoolItem[] = [
  pe(
    [
      "Test tuzish promptida nima muhim?",
      "What matters in a quiz-writing prompt?",
    ],
    [
      "Sinf, mavzu, savollar soni, variantlar va izoh",
      "Grade, topic, number of questions, options and explanations",
    ],
    [
      ["Faqat mavzu nomi", "Just the topic"],
      ["Emoji soni", "The number of emoji"],
      ["Shrift rangi", "The font colour"],
    ],
    [
      "Aniq parametrlar — tayyor test.",
      "Precise parameters give a ready-to-use test.",
    ],
  ),
  pe(
    ["Model tuzgan testdagi xavf?", "The risk in a model-made quiz?"],
    [
      "Noto‘g‘ri javob “to‘g‘ri” deb belgilanishi",
      "A wrong answer marked as right",
    ],
    [
      ["Savollar juda chiroyli", "Questions too pretty"],
      ["Hech qanday xavf yo‘q", "No risk at all"],
      ["Juda qisqa", "Too short"],
    ],
    [
      "Shuning uchun o‘qituvchi o‘zi yechib tekshiradi.",
      "So the teacher solves it to check.",
    ],
  ),
  pe(
    [
      "Yaxshi code review promptida nima so‘raladi?",
      "What does a good code review prompt ask for?",
    ],
    ["Qator, jiddiylik, sabab va tuzatish", "Line, severity, reason and fix"],
    [
      ["“Kod yaxshimi?”", "“Is the code good?”"],
      ["Faqat izohlar", "Only comments"],
      ["Kodni qayta yozish", "A full rewrite"],
    ],
    [
      "Tuzilgan natija — amaliy ro‘yxat.",
      "A structured result is an actionable list.",
    ],
  ),
  pe(
    [
      "Model yozgan kodni nima qilish kerak?",
      "What must you do with model-written code?",
    ],
    ["Ishga tushirib, test qilish", "Run and test it"],
    [
      ["Darhol productionga chiqarish", "Ship straight to production"],
      ["Faqat o‘qib chiqish", "Just read it"],
      ["Hech narsa", "Nothing"],
    ],
    [
      "Model mavjud bo‘lmagan funksiyani “eslab qolishi” mumkin.",
      "A model may “remember” a function that doesn’t exist.",
    ],
  ),
  pe(
    [
      "Katta jadvalning aniq yig‘indisini kim hisoblaydi?",
      "Who computes the exact total of a big table?",
    ],
    ["Kod yoki hisoblash vositasi", "Code or a computation tool"],
    [
      ["Model “ko‘z bilan”", "The model “by eye”"],
      ["Tasodifiy taxmin", "A random guess"],
      ["Rubrika", "A rubric"],
    ],
    [
      "Aniq hisob — kodga, xulosa — modelga.",
      "Exact maths to code, conclusions to the model.",
    ],
  ),
  pe(
    [
      "Biznes xat prompti formulasi?",
      "The formula for a business email prompt?",
    ],
    [
      "Kimga + nima bo‘ldi + nima kerak + ohang + uzunlik",
      "To whom + what happened + what’s needed + tone + length",
    ],
    [
      ["Faqat “xat yoz”", "Just “write an email”"],
      ["Faqat ohang", "Only the tone"],
      ["Faqat uzunlik", "Only the length"],
    ],
    ["To‘liq vaziyat — aniq xat.", "The full picture gives a precise email."],
  ),
  pe(
    [
      "Maxfiy logni tahlil qilishdan oldin?",
      "Before analysing a confidential log?",
    ],
    [
      "Anonimlashtirish yoki tasdiqlangan xizmatni ishlatish",
      "Anonymise it or use an approved service",
    ],
    [
      ["Ommaviy chatga yuborish", "Paste it into a public chat"],
      ["Logni o‘chirish", "Delete the log"],
      ["Hech narsa", "Nothing"],
    ],
    ["Maxfiy ma’lumot himoyalanadi.", "Confidential data stays protected."],
  ),
  pe(
    [
      "Log tahlilida model topilmasi nima?",
      "What is a model’s finding in log analysis?",
    ],
    [
      "Asl log bilan tasdiqlanadigan gipoteza",
      "A hypothesis to confirm against the raw log",
    ],
    [
      ["Yakuniy hukm", "A final verdict"],
      ["Hech narsa", "Nothing"],
      ["Avtomatik blok", "An automatic block"],
    ],
    ["Qarorni inson qabul qiladi.", "A person makes the call."],
  ),
  pe(
    [
      "Tasvir promptida “akvarel uslubida” nimaga tegishli?",
      "In an image prompt, “in watercolour style” is?",
    ],
    ["Uslub", "Style"],
    [
      ["Yorug‘lik", "Lighting"],
      ["Obyekt", "The subject"],
      ["Format", "The aspect ratio"],
    ],
    ["Uslub — qanday chizilgani.", "Style is how it’s drawn."],
  ),
  pe(
    [
      "Tasvir generatsiyasida nimadan qochish kerak?",
      "What should image prompts avoid?",
    ],
    [
      "Haqiqiy odamlar va himoyalangan personajlar",
      "Real people and copyrighted characters",
    ],
    [
      ["Rang palitrasi", "A colour palette"],
      ["Yorug‘lik tavsifi", "Lighting details"],
      ["Kompozitsiya", "Composition"],
    ],
    ["Huquq va axloq qoidalari muhim.", "Legal and ethical rules matter."],
  ),
];

export const PE_WORKFLOW_POOL: PoolItem[] = [
  pe(
    ["Prompt shabloni nima?", "What is a prompt template?"],
    [
      "Doimiy qism + o‘zgaruvchilar ({{mavzu}})",
      "A fixed part + variables ({{topic}})",
    ],
    [
      ["Bir martalik prompt", "A one-off prompt"],
      ["Model nomi", "A model’s name"],
      ["Rasm fayli", "An image file"],
    ],
    [
      "Sinovdan o‘tgan prompt qayta ishlatiladi.",
      "A tested prompt gets reused.",
    ],
  ),
  pe(
    ["Promptlarni qayerda saqlash ma’qul?", "Where should prompts be kept?"],
    ["Git yoki versiyali kutubxonada", "In Git or a versioned library"],
    [
      ["Chat tarixida", "In chat history"],
      ["Xotirada", "In your head"],
      ["Ekran rasmida", "In a screenshot"],
    ],
    ["Prompt — kod kabi.", "Prompts are like code."],
  ),
  pe(
    ["A/B sinov nima?", "What is an A/B test?"],
    [
      "Ikki versiyani real foydalanuvchilarda solishtirish",
      "Comparing two versions on real users",
    ],
    [
      ["Promptni ikki marta yozish", "Writing a prompt twice"],
      ["Ikki xil til", "Two languages"],
      ["Modelni ikki marta o‘qitish", "Training a model twice"],
    ],
    [
      "Real ko‘rsatkichlar oflayn evaldan farq qilishi mumkin.",
      "Real metrics can differ from offline evals.",
    ],
  ),
  pe(
    [
      "Model yangilansa nima qilinadi?",
      "What do you do when the model is updated?",
    ],
    ["Evalni qayta ishga tushirish", "Rerun the eval"],
    [
      ["Hech narsa", "Nothing"],
      ["Promptni o‘chirish", "Delete the prompt"],
      ["Temperature’ni 2 qilish", "Set temperature to 2"],
    ],
    [
      "Yangi model boshqacha javob berishi mumkin.",
      "A new model may answer differently.",
    ],
  ),
  pe(
    ["Odatda qaysi tokenlar qimmatroq?", "Which tokens usually cost more?"],
    ["Chiqish (javob) tokenlari", "Output tokens"],
    [
      ["Kirish tokenlari", "Input tokens"],
      ["Bir xil", "They’re the same"],
      ["Bo‘sh joylar", "Spaces"],
    ],
    ["Keraksiz uzun javobni cheklang.", "Cap needlessly long answers."],
  ),
  pe(
    [
      "Prompt caching uchun nima oldinga qo‘yiladi?",
      "What goes first for prompt caching?",
    ],
    [
      "Har so‘rovda takrorlanadigan uzun qism",
      "The long part repeated on every request",
    ],
    [
      ["Foydalanuvchi savoli", "The user’s question"],
      ["Tasodifiy matn", "Random text"],
      ["Javob", "The answer"],
    ],
    [
      "Takrorlanadigan prefiks keshlanadi.",
      "A repeated prefix is what gets cached.",
    ],
  ),
  pe(
    [
      "Oddiy tasniflash uchun qaysi model mos?",
      "Which model suits simple classification?",
    ],
    ["Kichik va tez model", "A small, fast model"],
    [
      ["Eng katta model doim", "Always the biggest model"],
      ["Tasvir modeli", "An image model"],
      ["Model kerak emas", "No model at all"],
    ],
    [
      "Evalda sinab, arzonini tanlang.",
      "Compare on your eval and pick the cheaper one.",
    ],
  ),
  pe(
    [
      "Ishga olishda model natijasidan qanday foydalaniladi?",
      "How is model output used in hiring?",
    ],
    [
      "Inson ko‘rib chiqadi va adolatni tekshiradi",
      "A person reviews and checks fairness",
    ],
    [
      ["Avtomatik rad etish", "Automatic rejection"],
      ["Natijani yashirish", "Hiding the result"],
      ["Tasodifiy tanlash", "Random choice"],
    ],
    [
      "Odamlar haqidagi qaror — inson mas’uliyatida.",
      "Decisions about people stay with a person.",
    ],
  ),
  pe(
    [
      "AI yordamini qachon ochiq aytish kerak?",
      "When should AI help be disclosed?",
    ],
    [
      "Ta’lim va rasmiy hujjatlarda, qoidalarga ko‘ra",
      "In coursework and official documents, per the rules",
    ],
    [
      ["Hech qachon", "Never"],
      ["Faqat so‘rashsa", "Only if asked"],
      ["Faqat ingliz tilida", "Only in English"],
    ],
    ["Shaffoflik — ishonch asosi.", "Transparency builds trust."],
  ),
  pe(
    ["Professional sikl tartibi?", "The professional loop in order?"],
    [
      "Maqsad → prompt → eval → iteratsiya → versiya → kuzatuv",
      "Goal → prompt → eval → iterate → version → monitor",
    ],
    [
      ["Prompt → chiqarish → unutish", "Prompt → ship → forget"],
      ["Eval → maqsad → prompt", "Eval → goal → prompt"],
      ["Faqat prompt yozish", "Just writing prompts"],
    ],
    ["Har bosqich sifatni ta’minlaydi.", "Each stage protects quality."],
  ),
];
