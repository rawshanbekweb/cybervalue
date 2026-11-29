'use strict';

function detailedLessons() {
  const units = [];
  const add = (topic, title, lead, points, example, question, answer, note) =>
    units.push({topic, title, lead, points, example, question, answer, note});
  const flow = (...items) => ({kind:'flow', items});
  const rows = (heads, ...items) => ({kind:'table', heads, items});
  const code = text => ({kind:'code', text});

  // 01: Linux nima
  add('01', "How Windows and Linux are built differently",
    "Windows is built around a graphical desktop; Linux around the kernel and the terminal.",
    [["Graphical desktop (GUI)", "On Linux the GUI is optional. Servers usually don't install it at all; only the terminal remains."], ["Everything is a file", "On Linux, devices, processes and network interfaces are read as files too."]],
    rows(["FEATURE", 'WINDOWS', 'LINUX'], ["Main control", 'GUI, Control Panel', "Terminal, files"], ["Devices", "C:\\, D:\\ drives", "/dev/sda files"]),
    "Why don't Linux servers use a graphical screen?", "To save resources, and because text-based remote management over SSH is convenient.",
    "Explain that the terminal isn't just a black window: it is an interface that controls the whole system.");

  add('01', "How do the Shell and the Kernel talk?",
    "A user can't give commands to the kernel directly; the Shell (Bash/Zsh) acts as the go-between.",
    [["The shell as an interpreter", "When you type \"ls\", the shell understands the text and sends the kernel a system call written in C."], ["The kernel controls the hardware", "The kernel asks the CPU for time and reads the file list from the disk."]],
    flow("You type \"ls\"", "The shell (Bash) translates it", "The kernel calls the CPU/disk", "The result comes back to the screen"),
    "If bash (the shell) crashes, does the kernel keep running?", "Yes, the kernel keeps running. Programs and background services carry on; you just can't give commands.",
    "Explain the idea of a system call very lightly.");

  // 02: Nima uchun Linux
  add('02', "What does open source mean?",
    "Open source means a program's source code is open to everyone: you can study it and change it.",
    [["Is it free?", "Often free, but the main point is that the code is open. Enterprise editions may be paid."], ["Security", "Thousands of developers read the code and find bugs, so hidden \"traps\" are hard to plant."]],
    flow("A developer writes the kernel", "The code is published", "The community reviews and improves it", "A new distro is made"),
    "Why do banks use open-source Linux servers?", "Because they can review the code themselves, tune it and trust it fully.",
    "Bust the myth that open source = insecure. Open code strengthens security.");

  add('02', "Where is Linux hiding?",
    "Even if you don't see it, it takes part in your life every day.",
    [["On smartphones", "Android runs entirely on the Linux kernel."], ["In home appliances", "Smart fridges, Wi-Fi routers and TVs have Linux inside."], ["In cars", "The multimedia systems of modern cars (Tesla, for example) run on Linux."]],
    rows(["DEVICE", "LINUX'S ROLE"], ['Wi-Fi Router', "Routing traffic and the firewall"], ["Android phone", "Managing apps, allocating memory"], ["Cloud server (AWS)", "Hosting websites"]),
    "Why do these devices get Linux rather than Windows?", "Because Linux can be cut down, for free, to a tiny version that needs very few resources (minimal).",
    "Help students break the stereotype that Linux is only for hackers.");

  // 03: Distrobyutsiyalar
  add('03', "Distro: same kernel, different clothes",
    "Every Linux distro has the same base (the kernel); they differ in programs and settings.",
    [['Ubuntu / Debian', "The apt package manager. Lots of tutorials. Ideal for beginners."], ['RHEL / CentOS', "dnf / yum. Heavily tested for corporate servers."], ['Kali / Parrot', "For cybersecurity. Hundreds of hacking tools come preinstalled."]],
    rows(['DISTRO', "MANAGER", "WHEN TO CHOOSE IT?"], ['Ubuntu', 'apt', "As a beginner, for a web server"], ['Rocky Linux', 'dnf', "On company and bank servers"], ['Kali Linux', 'apt', "Only for security testing"]),
    "Why isn't Kali recommended for starting to learn?", "Kali isn't optimised for daily work or writing code; it runs as root and invites mistakes. Ubuntu is better.",
    "Stress that Kali is just a toolbox, and that Ubuntu/Debian is better for learning how the OS is built.");

  // 04: Fayl tizimi
  add('04', "The magic of the /etc and /var folders",
    "/etc only stores settings; /var holds files that change over time.",
    [["/etc", "System and program configuration. For example, you change the web server's port here."], ['/var', "Log files, caches, databases. Their size keeps changing."]],
    rows(["FOLDER", "WHAT'S INSIDE?", "DOES IT CHANGE?"], ['/etc/ssh', "SSH server settings", "Rarely (by hand)"], ['/var/log', "The system error journal", "Every second (automatically)"]),
    "If a program starts misbehaving, which folder do you check?", "You check the relevant log files in the /var/log folder.",
    "Explain that configuration and changing state are kept apart.");

  add('04', "~ (tilde) and the home folder",
    "The tilde (~) always means the home folder of the user you are logged in as.",
    [["The user's cage", "/home/ali is the \"private area\" of the user named Ali."], ["Quick jump", "Type cd ~ and you return to your home folder wherever you are."]],
    code('$ whoami\nali\n$ cd ~\n$ pwd\n/home/ali'),
    "Where is the root user's home folder?", "The root user's folder isn't /home/root; it is called /root.",
    "Always compare folders by full path (/home/user) and relative path (~).");

  add('04', "The secrets of /dev and /proc",
    "Practical proof of the rule that on Linux everything is a file.",
    [["/dev (devices)", "Hard disks (/dev/sda), a webcam or a mouse appear here as special files."], ["/proc (processes)", "Information about RAM and running programs lives here as if it were text files. It takes no space on the real disk."]],
    code('$ cat /proc/meminfo\nMemTotal:        8012340 kB\nMemFree:         1203400 kB\n\n$ ls -l /dev/sda\nbrw-rw---- 1 root disk 8, 0 /dev/sda'),
    "Why can't you change the files in /proc with nano?", "They are a read-only virtual window into the system, not real files.",
    "Help them picture /proc as a mirror and /dev as a door.");

  // 05: Terminal buyruqlari
  add('05', "Absolute and relative paths",
    "An absolute path always starts at / (the root). A relative path is counted from where you are.",
    [["Absolute", "/var/log/syslog — an exact address, wherever you are."], ["Relative", "log/syslog — searched from the current folder. It doesn't start with / (slash)."]],
    rows(["WHERE YOU ARE", "COMMAND", "WHERE DID IT GO?"], ['/home/ali', 'cd /etc', "/etc (absolute)"], ['/home/ali', 'cd Desktop', "/home/ali/Desktop (relative)"]),
    "In /home/ali you type \"cd etc\" (no slash). What happens?", "An error (unless the ali folder has a folder named etc), because it searches relatively.",
    "Show with practice that dot (.) and double dot (..) are relative path signs.");

  add('05', "Deleting files and folders safely (rm)",
    "The rm command doesn't send a file to the \"Recycle Bin\". It removes it for good.",
    [['rm fayl.txt', "Deletes one file."], ['rm -r papka', "Deletes the folder and everything in it (recursive)."]],
    code("$ ls\nnotes.txt  project_folder\n$ rm notes.txt\n$ rm -r project_folder"),
    "Why is the rm -rf / command dangerous?", "It force-deletes everything starting from the root of the whole system. The OS stops working.",
    "Insist firmly on care with rm when cleaning up a system.");

  // 06: Qidiruv va tahrirlash
  add('06', "Writing to a file: > versus >>",
    "Redirecting text into a file is one of the terminal's strengths.",
    [["> (overwrite)", "Deletes the old content of the file and writes the new one in its place."], [">> (append)", "Adds to the end of the file; the old text stays."]],
    rows(["COMMAND", "RESULT"], ['echo "A" > fayl', "The file contains only \"A\""], ['echo "B" >> fayl', "The file contains \"A\" with \"B\" below it"]),
    "You want to write to a log file. Which sign do you use?", ">>, because a log file must only be appended to; the old entries must not be deleted.",
    "Explain how a small slip (wiping logs by accident with >) leads to a big problem.");

  add('06', "The hidden power of find",
    "find doesn't just search names: it can search by time, size and type.",
    [["By size", "find / -size +1G (finds files larger than 1 GB)"], ["By time", "find . -mtime -7 (finds files changed in the last 7 days)"]],
    code("$ find /var/log -name \"*.log\" -mtime -3\n/var/log/syslog\n/var/log/auth.log\n\n# files larger than 50MB\n$ find /home -size +50M"),
    "The server's disk is full. How do you find the largest files?", "find / -size +500M finds files larger than half a gigabyte.",
    "find vs grep: find searches the outside (name, size); grep searches the content.");

  // 07: Ruxsatlar
  add('07', "Octal permissions: the secret of chmod 755",
    "Permissions can be worked out quickly with numbers instead of letters (rwx).",
    [["Maths", 'Read (r) = 4, Write (w) = 2, Execute (x) = 1.'], ["The sum", "If you need read and write: 4 + 2 = 6 (rw-). If you need everything: 4 + 2 + 1 = 7 (rwx)."]],
    rows(["FOR WHOM?", "PERMISSION", "SUM"], ["Owner (user)", 'r w x', '4+2+1 = 7'], ["Group", 'r - x', '4+0+1 = 5'], ["Others", 'r - x', '4+0+1 = 5']),
    "What does chmod 400 mean?", "Only the owner can read (r--). The group and others can do nothing. It is used for private SSH keys.",
    "Explain the principle of giving files the minimum permission they need (least privilege) from a security point of view.");

  add('07', "What does execute (x) mean for directories?",
    "For a file, execute means running it as a program. For a directory it means something quite different.",
    [["Read (r)", "You can see the list of files in the directory (ls)."], ["Execute (x)", "You can enter the directory (cd) and read/write the files in it."], ["Write (w)", "You can create or delete files in the directory (but x is required too)."]],
    rows(["PERMISSION", "CAN DO", "CAN'T DO"], ["Only r on the directory", "ls (see the list)", "Can't cd, can't read files"], ["r and x on the directory", "ls, cd, cat a file", "Can't create or delete files"]),
    "If a folder loses its (x) permission, can its files still be read even if they are (r)?", "No. Without entering the directory (x), its files can't be reached at all.",
    "Tell them that x on a directory is the \"entrance / passage door\".");

  // 08: Sudo va foydalanuvchilar
  add('08', "su versus sudo",
    "Both raise your permissions, but in different ways.",
    [['su (substitute user)', "Switch completely to root's (or another user's) profile. You are now that person."], ['sudo (superuser do)', "Runs only the next command as the superuser; your profile doesn't change."]],
    code('$ su -\nPassword: \nroot@server:~# \n\n$ sudo apt update\n[sudo] password for ali:'),
    "Why is sudo safer than su?", "With sudo only one command runs, and the logs record who ran what and when. Good for auditing and security.",
    "Explain why logging in directly as root is blocked on servers.");

  add('08', "The secrets of /etc/passwd and /etc/shadow",
    "Where and how are users and passwords stored?",
    [['/etc/passwd', "The list of all users. An \"x\" is written instead of the password. Everyone can read it."], ['/etc/shadow', "The real passwords are stored encrypted (hashed). Only root can read it."]],
    code('$ cat /etc/passwd | grep ali\nali:x:1000:1000::/home/ali:/bin/bash\n\n$ sudo cat /etc/shadow | grep ali\nali:$6$aBcDeF...:18000:0:99999:7:::'),
    "Why isn't the password stored directly in /etc/passwd?", "Because any program must be able to read /etc/passwd (ls, for example, to know whose file it is), while passwords must stay secret.",
    "Stress that the password isn't stored as text but as its HASH.");

  // 09: Paketlar
  add('09', "Where does apt download from?",
    "apt doesn't just search the internet for packages; it looks them up in a list of \"repositories\".",
    [['/etc/apt/sources.list', "This file holds the URLs of the official Ubuntu/Debian repositories."], ['PPA', "If a program isn't in the official repository, you can add personal package archives (PPA)."]],
    code('$ cat /etc/apt/sources.list\ndeb http://archive.ubuntu.com/ubuntu focal main\n\n$ sudo add-apt-repository ppa:ondrej/php\n$ sudo apt update'),
    "Why is it always recommended to run \"apt update\" before installing a package?", "\"update\" doesn't download new programs; it only refreshes the list of the latest program versions and their addresses from the repositories (it refreshes the catalogue).",
    "Dwell on the difference between apt update (refresh the list) and apt upgrade (update the programs).");

  // 10: Loglar
  add('10', "journalctl and watching services",
    "On modern Linux, systemd-journald collects all the logs centrally.",
    [["Precise search", "No need to search with grep: journalctl filters by service name and time."], ["Time ranges", "Narrow the search with options like --since \"1 hour ago\"."]],
    rows(["COMMAND", "WHICH LOGS?"], ['journalctl -u nginx', "Only those of the nginx web server"], ['journalctl -f', "Follow the latest logs in real time"], ['journalctl --since today', "Every event today"]),
    "If nginx stops working, what is the fastest way to find the error?", "Check only its errors with a command like journalctl -u nginx --since \"10 minutes ago\".",
    "Briefly explain the move from the old /var/log/messages to the newer journalctl approach.");

  // 11: Jarayonlar
  add('11', "Zombie and orphan processes",
    "Processes work like a family: a parent process creates its children and waits for their end (their result).",
    [["Zombie", "The child process has finished, but the parent hasn't read its status. It isn't running, but it takes a slot in the table."], ["Orphan", "If the parent dies while the child is running, the top process of the system (init/systemd) adopts it."]],
    rows(["STATE", "SIGN (STAT)", "IS IT RUNNING?"], ['Running', 'R', "Yes"], ['Sleeping', 'S', "Waiting (in memory)"], ['Zombie', 'Z', "No, a dead leftover"]),
    "Can you kill a zombie process with \"kill -9\"?", "No, a zombie is already dead. To remove it, send kill to its parent process (PPID).",
    "Explain the idea of the process tree (pstree) visually.");

  // 12: Xizmatlar
  add('12', "The secret of systemd unit files",
    "Services don't start by magic: the rules for starting them are kept in a text file.",
    [["The .service file", "Lives in /etc/systemd/system/ or /lib/systemd/system/."], ["Contents", "Where the program is (ExecStart), which user it runs as (User) and what to do if it stops (Restart)."]],
    code("[Unit]\nDescription=My Node.js app\n\n[Service]\nUser=ali\nExecStart=/usr/bin/node /home/ali/app.js\nRestart=always\n\n[Install]\nWantedBy=multi-user.target"),
    "What does Restart=always mean?", "If the program closes unexpectedly with an error (a crash), the system starts it again automatically.",
    "Explain how easy it is to turn your own scripts into always-running services with systemd.");

  // 13: Cron
  add('13', "Cron versus systemd timers",
    "Cron is the classic choice for scheduled tasks, but not the only one.",
    [['Cron', "Plain text rules, very easy to set up. But if the computer was off when the time passed, it won't run the task later."], ['Systemd Timer', "Modern; its logs go to journalctl, and if the system was off, it runs the missed task when it starts (catch-up)."]],
    rows(["FEATURE", 'CRON', 'SYSTEMD TIMER'], ["Syntax", "* * * * * (very easy)", "Unit file + timer file"], ["Watching logs", "Search /var/log/syslog", "Easy with journalctl -u"], ["Missed runs", "Missed", "Persistent mode (they run)"]),
    "Which one should a beginner use?", "For simple jobs (cleaning logs, a basic backup) cron is much handier. In bigger infrastructure systemd timers are safer.",
    "If the cron syntax won't stick, suggest sites like \"crontab guru\".");

  // 14: Tarmoq TCP/UDP
  add('14', "TCP vs UDP: a sealed envelope and an open postcard",
    "Both are transport layer protocols, but their reliability differs.",
    [["TCP (reliable)", "Checks that the message arrived and delivers it in order (3-way handshake). For the web (HTTP) and files."], ["UDP (fast)", "Just sends, without checking. Used for games, video streaming and DNS."]],
    rows(["FEATURE", 'TCP', 'UDP'], ["Connection (handshake)", "Yes (SYN, SYN-ACK, ACK)", "No (sends straight away)"], ["Guarantee", "Resends anything lost", "No guarantee"], ["Speed", "Slower", "Faster"]),
    "Why do video calls usually run over UDP?", "Because if 1–2 frames (packets) are lost, the picture freezes slightly and carries on. Stopping to ask for that frame again, as TCP would, would make the video very slow.",
    "Compare TCP's 3-way handshake to calling a friend (\"Hello? Can you hear me? Yes, go ahead\").");

  // 15: Tarmoq interfeyslari
  add('15', "What is the loopback interface (127.0.0.1)?",
    "It is an \"inner\" network address that never leaves the computer.",
    [["Purpose", "So two programs on the same computer (a frontend and a backend, say) can talk quickly and safely without going out to the internet."], ["Security", "If a database only listens on 127.0.0.1, nobody outside (hackers included) can connect to it at all."]],
    code("$ ping 127.0.0.1\n64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.012 ms\n# The time is incredibly short because nothing goes out on the wire."),
    "Are localhost and 127.0.0.1 the same?", "Yes, the /etc/hosts file maps the word localhost to the address 127.0.0.1 automatically.",
    "Explain what \"start the server on localhost:3000\" means in programming.");

  // 16: Diagnostika
  add('16', "How does ping really work? (ICMP)",
    "Ping isn't HTTP, nor TCP. It is a separate, special diagnostic protocol (ICMP).",
    [['ECHO REQUEST', "I'm waiting to hear from you. Are you alive?"], ['ECHO REPLY', "Yes, I'm here."], ['TTL (Time to Live)', "The number of steps a packet gets so it can't wander the network forever when lost (it drops by 1 at each router)."]],
    rows(["RESULT", "MEANING"], ['time=12ms', "A good connection and a fast reply"], ['Request timeout', "The server is off, or a firewall blocks ping requests"], ['Destination Host Unreachable', "Your router couldn't find a way (no route)"]),
    "If ping gets no reply, is the server definitely off?", "No. Many modern servers and firewalls ignore (block) ICMP echo requests entirely for security (to prevent DDoS).",
    "Stress that ping checks whether the network path is open, not whether the server works.");

  // 17: Firewall
  add('17', "Stateful versus stateless firewalls",
    "Modern firewalls are smart (stateful): they remember the state of a connection.",
    [["Stateless (old)", "Looks at every packet on its own. If a request goes out, it may block the reply coming in as \"incoming traffic\" (unless a rule is written for the reply too)."], ["Stateful (modern)", "If you visit a site (Google, say) from the server, it remembers that \"you started this conversation\" and doesn't block Google's reply. iptables and ufw are stateful."]],
    flow("SERVER -> an \"update\" request (port 80) goes out", "UFW: \"A conversation started; noted\"", "UPDATE SERVER -> the reply comes back", "UFW: \"I know this conversation; let it in\""),
    "If UFW blocks all incoming traffic (Incoming = Deny), can my server still download updates (apt update)?", "Yes, easily. You started the request (Outgoing = Allow), and since UFW is stateful it lets the reply in.",
    "Explain why the default setting is always \"Incoming=Deny, Outgoing=Allow\".");

  // 18: Ochiq portlar
  add('18', "LISTEN, ESTABLISHED and TIME_WAIT",
    "When you run ss or netstat, you see ports in different states.",
    [['LISTEN', "A service (nginx, say) is running and waiting for someone to connect (listening)."], ['ESTABLISHED', "An active conversation is going on between you and the server right now. Data is being exchanged."], ['TIME_WAIT', "The connection has ended, but the port \"rests\" for a few seconds in case packets are still on the way."]],
    rows(["STATE", "RISK LEVEL", "MEANING"], ['LISTEN', "Potential risk (if a door was opened by mistake)", "The server is on alert"], ['ESTABLISHED', "Keep an eye on it (any strange IPs?)", "An active conversation"], ['TIME_WAIT', "Safe", "What's left of a closed conversation"]),
    "Why is there a big security difference between \"0.0.0.0:80\" and \"127.0.0.1:3306\"?", "0.0.0.0 opens a door to the whole internet (needed for web servers). 127.0.0.1 only listens inside the server itself (ideal protection for a database).",
    "Mention, as a security rule, that every database should bind only to 127.0.0.1.");

  // 19: SSH va kalitlar
  add('19', "Asymmetric encryption (public and private key)",
    "Why do we use long text keys instead of passwords? How does it work?",
    [["A mathematical lock (the private key)", "This file (id_rsa) stays on your computer and is given to nobody. With it you read what was encrypted and prove you are you."], ["The public key", "This is the open copy of the lock (.pub). You can give it to any server. The server sends an encrypted puzzle that only your private key can solve."]],
    flow("The SERVER builds a mathematical puzzle (a cipher) with your public key", "It sends it to you (it never asks for your password)", "You solve it with the private key and answer", "The SERVER lets you connect"),
    "If my public key (.pub) falls into hackers' hands, can they get into my server?", "No, the public key only encrypts (locks). To open the lock (log in) they would need the private key you hold.",
    "Stress that this technology underpins HTTPS and cryptocurrencies across the internet.");

  // 20: SSH sirlari
  add('20', 'SSH Port Forwarding (Tunneling)',
    "SSH isn't only a terminal: it can also become a secure tunnel.",
    [['Tunnel', "Sitting on a coffee shop's open, risky Wi-Fi, you lay a secure \"pipe\" to your server over SSH."], ["Local forwarding (-L)", "You bring the server's blocked port 3306 (MySQL) to your own local localhost:3306 through the SSH pipe."]],
    code("# Connect the server's 3306 to port 8888 on my own computer\n$ ssh -L 8888:127.0.0.1:3306 ali@192.168.1.10\n\n# Now connecting to 8888 on my PC reaches the server's DB"),
    "Is this a hacking technique?", "Hackers (for pivoting) and system administrators (for safe management) both use it every day.",
    "A tunnel is a great way to reach inner services safely without opening a port to the internet.");

  // 21: Kiberxavfsizlik asoslari
  add('21', "DDoS attacks and limits",
    "Even a working server can be drowned with requests until it overflows (DDoS).",
    [["Network level (L3/L4)", "Sending a huge volume of packets to fill the server's internet link (CDNs such as Cloudflare help against this)."], ["Application level (L7)", "Sending the web server login requests one after another that hit the database hard, driving CPU/RAM to 100%."]],
    rows(["PROTECTION", "HOW DOES IT HELP?"], ['fail2ban', "Automatically blocks an IP that types a wrong password many times"], ['Rate limiting (Nginx)', "Rejects more than 10 requests a second from one IP (HTTP 429)"], ['Cloudflare WAF', "Stops bad and suspicious traffic before it reaches the server"]),
    "If one hacker attacks with DDoS from a home computer, will the server go down?", "An attack from one computer is called DoS (Denial of Service) and is easy to block by IP. The first D in DDoS is \"Distributed\": an attack from thousands of infected computers around the world (a botnet) at once.",
    "Conclude that security isn't installing one program but a layered approach.");

  // QO'SHIMCHA 6 TA SLAYD (Jami 60+ ga yetkazish uchun)
  // 05: Terminal (history)
  add('05', "Terminal memory (history and !)",
    "Use history and quick recalls so you don't type commands over and over.",
    [['history', "Prints a numbered list of the last thousands of commands you typed."], ["!number", "Type !154 and it repeats the command on line 154 of the history exactly."], ["!! (double bang)", "Brings back your last command. Often used as \"sudo !!\" to add a forgotten sudo."]],
    code("$ apt update\nE: Could not open lock file - Permission denied\n$ sudo !!\n# The system reads this as \"sudo apt update\" and runs it."),
    "What is the Ctrl+R shortcut for?", "Searching old commands in the terminal by text (reverse search). One of the biggest time savers.",
    "Stress that using history and shortcuts is far more professional than copying with the mouse in the terminal.");

  // 09: Paketlar (PPA)
  add('09', "The dangers of PPAs (Personal Package Archives)",
    "Why is it dangerous to paste any PPA you saw on some site into the terminal?",
    [["Not official", "Programs in a PPA aren't checked by the Ubuntu core team. Anyone could have made it, a hacker included."], ["Root permission", "While a package installs, its pre-install scripts run as root and could write a virus into the system."]],
    flow("You want to run apt install", "You add some unknown PPA (add-apt-repository)", "You trust it completely", "A hacker opens a way into your server"),
    "What should you do if the program you need isn't in the official repository?", "Use the official repositories of trusted, well-known vendors (Docker, Nginx, for example), or where possible Flatpak/Snap (isolated) packages.",
    "Say that installing packages found blindly on the internet is even riskier than downloading any .exe on Windows.");

  // 11: Jarayonlar (Orqa fon)
  add('11', "Hiding processes in the background (&, bg, fg)",
    "The secrets of running several programs at once in one terminal window.",
    [['& (Ampersand)', "Put & at the end of a command and it runs in the background without tying up your terminal."], ["Ctrl+Z and bg", "You can pause a running process (nano, say) with Ctrl+Z and move it to the background with bg."], ['fg (Foreground)', "Brings a background program back to the front, onto your screen."]],
    code("$ ping 8.8.8.8 > result.txt &\n[1] 1425\n# The terminal is free. Ping runs in the background.\n\n$ fg 1\n# Ping is back on the screen."),
    "How do you stop (kill) a process running in the background?", "Bring it to the front with fg and press Ctrl+C, or find its PID with ps and kill it.",
    "Show how to keep long-running tasks on servers (archiving, say) in the background without them closing (tmux/screen).");

  // 15: IPv4 / IPv6
  add('15', "inet and inet6 in ip addr",
    "Why do IP addresses show in two formats on every device?",
    [['IPv4 (inet)', "The old format everyone knows (192.168.x.x). There are 4.3 billion addresses in all, and they have run out."], ['IPv6 (inet6)', "The new format, with odd letters and numbers (fe80::...). There are so many addresses that every grain of sand could get its own IP."]],
    rows(["FEATURE", 'IPv4', 'IPv6'], ['Format', '192.168.1.1', '2001:0db8:85a3::8a2e:0370:7334'], ["Size", '32 bit', '128 bit'], ["Need", "NAT is needed", "No NAT needed at all"]),
    "How is my IPv4 address (192.168.1.10) visible to the whole world?", "It isn't visible to the world at all. It only works inside your home (or office): a local/private IP. Your router masks it behind one public IP (NAT).",
    "Explain the difference between private (local) and public (global) IPs with a simple example (an inner courtyard and the street outside).");

  // 17: NAT
  add('17', "NAT (Network Address Translation): the router's secret",
    "How do 10 devices at home reach the internet through one IP?",
    [["Interpreter", "Your devices at home (192.168.x.x) can't connect to the internet directly. The router sends all their letters out under its own name (the public IP)."], ["The reply that comes back", "When a reply arrives, the router checks its memory (the NAT table), finds which phone or computer the letter belongs to and passes it in."]],
    flow("Your phone (192.168.1.5)", "Your router (public IP: 94.20.x.x) rewrites it as \"this is from me\"", "Google's server (sends the reply)", "The router knows which device it belongs to and passes it on to you"),
    "Why is NAT often not used on servers?", "Web servers must accept visitors from all over the world directly, with no middleman (with a real public IP).",
    "Say that port forwarding (opening an entrance door) is exactly punching a hole from outside through this NAT.");

  // 21: Fail2ban
  add('21', "How does Fail2ban block hackers?",
    "This program is the simplest yet strongest robot guarding your server even while you sleep.",
    [["1. Reading logs", "It checks journals such as /var/log/auth.log second by second."], ["2. Finding the offender", "If one IP address types a wrong password 5 times in a row, it catches it."], ["3. Putting up a wall", "It sends the IP address straight to iptables/ufw and blocks it for 10 minutes (or for good)."]],
    rows(["STEP", "WHAT FAIL2BAN DOES", "THE HACKER'S SITUATION"], ["1st wrong password", "Logged. Fail2ban: 1", "Tries again"], ["5th wrong password", "Fail2ban reached the limit.", "Blocked (banned)"], ["The next request", "Rejected by iptables", "Timeout (can't connect)"]),
    "Why are keys still recommended instead of passwords for SSH, even with fail2ban?", "Fail2ban allows 5 tries. What if the 3rd password in the hacker's dictionary is right? With keys, guessing your way in is simply impossible.",
    "Security layers: the key guards the main door, and fail2ban chases away whoever keeps knocking.");

  return units;
}

function expandLessons(baseSlides) {
  const units = detailedLessons();
  return baseSlides.flatMap(base => {
    const children = units.filter(unit => unit.topic === base.n);
    if (!children.length) return [base];
    return [base, ...children.map((unit, i) => ({
      n:`${base.n}.${i+1}`, topic:base.n, title:unit.title, category:base.category,
      tag:`In detail ${i+1} / ${children.length}`,
      foot:`${base.n} · ${base.title}`,
      notes:unit.note, searchText:[unit.lead, ...unit.points.flat(), unit.question, unit.answer].join(' '),
      render:() => {
        const h = `<h1 class="hero-title" style="font-size:2.5rem">${unit.title}</h1><p class="lead">${unit.lead}</p>`;
        const p = `<div class="detail-points">${unit.points.map((pt,j)=>`<div class="numbered"><span>${String(j+1).padStart(2,'0')}</span><div><h3>${pt[0]}</h3><p>${pt[1]}</p></div></div>`).join('')}</div>`;
        let ex = '';
        if (unit.example.kind === 'table') ex = `<div class="detail-table"><table class="data-table"><thead><tr>${unit.example.heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${unit.example.items.map(row=>`<tr>${row.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        else if (unit.example.kind === 'code') ex = `<pre class="detail-code code-window" style="font-size:0.85rem">${unit.example.text}</pre>`;
        else ex = `<ol class="detail-flow">${unit.example.items.map(item=>`<li>${item}</li>`).join('')}</ol>`;
        
        return `<div class="slide-layout"><div class="slide-copy">${h}${p}</div><div><div class="panel dark-panel grid-bg"><div class="panel-label"><span>IN DETAIL</span></div>${ex}</div><div class="lesson-check" style="margin-top:2rem"><span class="eyebrow" style="color:var(--accent)">CHECK YOURSELF</span><p><strong>${unit.question}</strong></p><details style="margin-top:0.5rem"><summary style="cursor:pointer;color:var(--text-light)">Show the answer and explanation</summary><p style="margin-top:0.5rem;padding-left:1rem;border-left:2px solid var(--accent)">${unit.answer}</p></details></div></div></div>`;
      }
    }))];
  });
}
