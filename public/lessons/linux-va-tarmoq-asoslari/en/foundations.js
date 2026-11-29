'use strict';

// Step-by-step diagrams for Linux & Networking foundations
const foundationFlows = {
  '01': [
    [["USER", 'TERMINAL'], "Talking to Linux: text commands are sent through the terminal and the result is shown."],
    [["COMMAND", 'SHELL (bash)', "KERNEL"], "The shell parses the command and the Linux kernel carries out the action."],
    [["KERNEL", "HARDWARE (CPU, RAM, disk)"], "The kernel manages hardware resources and serves programs."],
    [["PROGRAM", "SYSTEM CALL", "KERNEL", "HARDWARE"], "Programs reach the hardware through the kernel, not directly."]
  ],
  '04': [
    [['/', "The root directory"], "/ — the starting point of the whole file system."],
    [['/', '/home · /etc · /var · /usr'], "Main directories: /home — users, /etc — settings, /var — changing data."],
    [['~', '/home/username'], "The ~ sign is the current user's home directory: /home/username."],
    [["/etc", '/etc/passwd · /etc/hosts · /etc/ssh'], "/etc — system settings: users, hosts and the SSH configuration."]
  ],
  '07': [
    [['ls -la'], "ls shows a directory's contents. -l is the long format; -a shows hidden files too."],
    [['-rw-r--r-- 1 ali ali 1024 ...', 'fayl.txt'], "The first sign: - a file, d a directory. The next three signs: the owner's permissions."],
    [['rwx → 7', 'rw- → 6', 'r-x → 5', 'r-- → 4'], "Permission bits: r=4, w=2, x=1. chmod 644 → owner rw-, group and others r--."],
    [["chmod 755 file", "chown ali:ali file"], "chmod changes permissions; chown changes ownership."]
  ],
  '11': [
    [['ps aux'], "ps aux shows every running process."],
    [['PID', 'PPID', 'STAT'], "PID — process ID, PPID — parent process ID, STAT — state (R=running, S=sleeping)."],
    [['kill PID', 'kill -9 PID'], "kill sends a signal to a process. -9 (SIGKILL) forces it to stop."],
    [['top / htop'], "top and htop show CPU and RAM use in real time."]
  ],
  '15': [
    [['ip addr show'], "ip addr shows network interfaces and IP addresses."],
    [['eth0', 'lo', 'wlan0'], "eth0 — wired, wlan0 — wireless, lo — loopback (127.0.0.1) interfaces."],
    [['ip route show'], "ip route shows the routing table. default is the default gateway."],
    [['ping 8.8.8.8', 'ICMP ECHO REQUEST / REPLY'], "ping sends an ICMP echo request and shows the TTL and the reply time."]
  ],
  '19': [
    [['ssh user@host'], "SSH — Secure Shell. A secure connection to a remote server."],
    [['HANDSHAKE', 'KEY EXCHANGE', "PROTECTED CHANNEL"], "An SSH connection exchanges keys and builds an encrypted channel."],
    [['~/.ssh/id_rsa', '~/.ssh/id_rsa.pub'], "A key pair: the private key (id_rsa) and the public key (id_rsa.pub)."],
    [['~/.ssh/authorized_keys'], "The server keeps the public key and checks it when you connect. No password needed."]
  ]
};

function foundationDiagram(n, label) {
  return panel(label, `<div class="foundation-diagram" id="foundationDiagram"></div><p class="board-description" id="foundationDescription" aria-live="polite"></p><div class="step-controls"><button class="small-button" data-action="step-back" aria-label="Previous step">←</button><button class="small-button" data-action="step-next">Next step →</button><button class="small-button" data-action="step-reset" aria-label="Show from the start">↺</button><span class="step-text" id="stepCounter">01 /${foundationFlows[n].length}</span></div>`, "STEP BY STEP");
}

function updateFoundationStep(n, index) {
  const [nodes, description] = foundationFlows[n][index];
  document.getElementById('foundationDiagram').innerHTML = nodes.map((node, i) => `${i ? '<span class="board-arrow" aria-hidden="true">→</span>' : ''}<span class="board-node">${esc(node)}</span>`).join('');
  document.getElementById('foundationDescription').textContent = description;
}

function foundationSlides() {
  const ask = text => callout("NEXT QUESTION", text);
  const route = nodes => `<div class="route-diagram">${nodes.map((node, i) => `${i ? '<span class="board-arrow" aria-hidden="true">↓</span>' : ''}<div class="route-node">${node}</div>`).join('')}</div>`;
  return [
    {
      n:'01', title:"What is Linux and how does it work?", category:"GETTING STARTED", tag:"Kernel / Shell / Terminal",
      foot:"Linux is the kernel. GNU/Linux is the complete operating system. The terminal is how you talk to them.",
      notes:"Tell the terminal, the shell and the kernel apart. Bash is the most common shell. The kernel talks to the hardware; the shell talks to the user. The command line is a key skill that works without a graphical desktop.",
      render:() => layout(heading("One command.<br><span class=\"accent\">The whole system.</span>","Every command you type in the terminal starts a conversation with the shell, the kernel and the hardware.") + `<div class="mini-list">${point('01','Terminal',"A text interface where you type commands.")}${point('02','Shell (bash)',"A program that parses the command and talks to the kernel.")}${point('03',"Kernel","The core part of Linux that manages hardware resources.")}</div>`, foundationDiagram('01', "FROM COMMAND TO HARDWARE"))
    },
    {
      n:'02', title:"Why Linux?", category:"GETTING STARTED", tag:"Servers / Networks / Security",
      foot:"Linux is the main platform for servers, network equipment, cloud infrastructure and cybersecurity.",
      notes:"Most internet servers run on Linux. Many cybersecurity tools are built on Linux. Android is built on the Linux kernel too. This lesson focuses on practical skills.",
      render:() => layout(heading("Why<br><span class=\"accent\">Linux?</span>","In servers and networking, knowing Linux is an essential skill.") + table(["FIELD","WHERE IS LINUX?"],[["Web servers","Apache, Nginx — mostly on Linux"],["Cloud","AWS, GCP, Azure — Linux VMs"],["Network","Router and switch firmware"],["Cybersecurity",'Kali Linux, penetration testing']]) + ask("What matters most for working on Linux?"), panel("WHERE LINUX RUNS", `<div class="internet-cloud"><div class="internet-title">${icon('server')}<strong>LINUX</strong></div><div class="service-grid">${["WEB SERVERS","CLOUD",'ANDROID','KALI LINUX'].map(x=>`<div class="route-node">${x}</div>`).join('')}</div><p class="art-caption">One kernel. Hundreds of distributions.</p></div>`))
    },
    {
      n:'03', title:"What is a distribution?", category:"LINUX CONCEPTS", tag:'Ubuntu / Debian / Kali',
      foot:"Distro = the Linux kernel + GNU tools + a package manager + a set of settings.",
      notes:"Ubuntu is friendly for beginners. Debian is stable. Kali is made for cybersecurity. CentOS/RHEL is for companies. This lesson uses Ubuntu/Debian commands.",
      render:() => layout(heading("One kernel.<br><span class=\"accent\">Many distributions.</span>","Every distro is built on the same Linux kernel, but the package manager, purpose and settings differ.") + table(['DISTRO',"FEATURE","PURPOSE"],[['Ubuntu',"apt, GUI, friendly","Getting started, servers"],['Debian',"apt, stable","Servers"],['Kali',"apt, security tools",'Pentest'],['Alpine','apk, minimal',"Containers, cloud"],['RHEL/Rocky',"dnf, enterprise","Corporate"]]) + callout("IN THIS LESSON","We use Ubuntu and Debian commands and the `apt` package manager."), panel("CHOOSING A DISTRO", route(["WE PICK THE KERNEL → Linux","PACKAGE MANAGER → apt / dnf / pacman","PURPOSE → Server / Desktop / Pentest","DISTRIBUTION → Ubuntu / Kali / Arch"])))
    },
    {
      n:'04', title:"The file system hierarchy", category:"FILE SYSTEM", tag:"FHS / Directories",
      foot:"FHS — the Filesystem Hierarchy Standard. On Linux everything is a file.",
      notes:"/proc — process information, /sys — device information, /dev — device files. /tmp — temporary. /boot — boot files. A user usually has full rights only in /home/username.",
      render:() => layout(heading("Everything<br><span class=\"accent\">is a file.</span>","On Linux, devices, processes and configuration are presented as files too.") + `<div class="mini-list">${point('/',"The root directory","The starting point of the whole file system.")}${point('/home',"Users","Each user's personal directory.")}${point("/etc","Settings","System configuration files.")}${point('/var',"Changing data","Log files, cache, databases.")}</div>`, foundationDiagram('04', "DIRECTORY LAYOUT"))
    },
    {
      n:'05', title:"Basic terminal commands", category:'TERMINAL', tag:'ls / cd / pwd / cat',
      foot:"These commands are the minimum you need to work on any Linux system.",
      notes:"pwd shows the current path. cd ~ goes home, cd .. goes up. man command shows the manual. Tab autocompletes. Ctrl+C cancels, Ctrl+D closes.",
      render:() => `<div class="full-width">${heading("First steps<br><span class=\"accent\">in the terminal.</span>","Know these 6 commands and you can find your way around Linux.")}<div class="wide-layout"><div>${table(["COMMAND","WHAT IT DOES","EXAMPLE"],[['pwd',"Shows the current directory",'pwd → /home/ali'],['ls',"Shows the directory's contents",'ls -la'],['cd',"Changes directory",'cd /etc'],['cat',"Shows a file's contents",'cat /etc/hosts'],['mkdir',"Creates a new directory","mkdir project"],['touch',"Creates an empty file","touch file.txt"]])}</div>${panel("TERMINAL / FIRST LESSON",`<pre class="code-window"><span class="code-gray"># Where are we?</span>
<span class="code-green">$</span> pwd
/home/ali

<span class="code-gray"># What's here?</span>
<span class="code-green">$</span> ls -la
total 24
drwxr-xr-x  ali ali  4096 ...
-rw-r--r--  ali ali  1024 file.txt

<span class="code-gray"># Read the file</span>
<span class="code-green">$</span> cat file.txt</pre>`)}</div></div>`
    },
    {
      n:'06', title:"Editing and searching text", category:'TERMINAL', tag:'nano / grep / find',
      foot:"grep searches text. find searches files. nano is a light editor.",
      notes:"vim is a popular editor too, but harder to learn. grep -r searches recursively. find . -name \"*.log\" finds every log file. | (pipe) passes one command's output to another command.",
      render:() => layout(heading("Searching and<br><span class=\"accent\">editing.</span>","grep finds text, find finds files, nano edits files.") + `<div class="mini-list">${point('grep',"Searching text","grep \"error\" /var/log/syslog")}${point('find',"Searching files",'find /var/log -name "*.log"')}${point('nano',"Text editor",'nano /etc/hosts')}${point('|','Pipe','ls -la | grep ".txt"')}</div>` + callout("PIPE — A POWERFUL TOOL","Pass a command's result to another command: cat file.txt | grep \"error\" | sort | uniq"), panel("GREP AND FIND",`<pre class="code-window"><span class="code-gray"># Find the word "error"</span>
<span class="code-green">$</span> grep -r "error" /var/log/
/var/log/syslog:Oct 1 error...

<span class="code-gray"># Find the log files</span>
<span class="code-green">$</span> find /var -name "*.log"
/var/log/syslog
/var/log/auth.log</pre>`))
    },
    {
      n:'07', title:"Permissions", category:"FILE SYSTEM", tag:'chmod / chown / rwx',
      foot:"Permissions: owner, group, others. r=read, w=write, x=execute.",
      notes:"The first sign in ls -la output: - (file), d (directory), l (link). chmod 755 = rwxr-xr-x. For a directory, x means permission to enter. SUID, SGID and the sticky bit are more advanced topics.",
      render:() => layout(heading("Who can<br><span class=\"accent\">do what?</span>","Linux permissions: read, write and execute for the owner, the group and others.") + table(['BIT',"VALUE","MEANING"],[['r','4',"Read"],['w','2',"Write"],['x','1',"Execute"],['-','0',"No permission"]]) + callout("WORKING OUT chmod","chmod 644: owner → rw- (6), group → r-- (4), others → r-- (4)"), foundationDiagram('07', "HOW PERMISSIONS ARE BUILT"))
    },
    {
      n:'08', title:"Users and sudoers", category:"FILE SYSTEM", tag:'sudo / su / useradd',
      foot:"root is the superuser with full rights. sudo runs a command with root rights for a moment.",
      notes:"sudo -i opens a root shell. visudo edits /etc/sudoers safely. whoami shows the current user. id shows the user and group IDs.",
      render:() => layout(heading("Who.<br><span class=\"accent\">With what rights.</span>","An ordinary user has limited rights. sudo runs the needed action as root.") + `<div class="mini-list">${point('whoami',"The current user",'whoami → ali')}${point('sudo',"Root rights",'sudo apt update')}${point('su -',"Switch user",'su - ali')}${point('useradd',"A new user","sudo useradd -m newuser")}</div>` + callout("SECURITY","Don't work as root all the time. Use sudo only for the action you need.",true), panel("THE USER SYSTEM",`<pre class="code-window"><span class="code-gray"># Check who we are</span>
<span class="code-green">$</span> whoami
ali
<span class="code-green">$</span> id
uid=1000(ali) gid=1000(ali) groups=1000(ali),27(sudo)

<span class="code-gray"># Update the system (needs root)</span>
<span class="code-green">$</span> sudo apt update</pre>`))
    },
    {
      n:'09', title:"The package manager (apt)", category:"PACKAGES", tag:'apt / dpkg / snap',
      foot:"apt installs, updates and removes packages on Debian/Ubuntu.",
      notes:"apt and apt-get do the same job; apt is handier for interactive use. dpkg is the low-level package manager. apt-cache search finds packages. Run apt update before installing a package.",
      render:() => `<div class="full-width">${heading("Installing a program<br><span class=\"accent\">takes one command.</span>","The most used commands of the apt package manager.")}<div class="wide-layout"><div>${table(["COMMAND","WHAT IT DOES"],[['sudo apt update',"Refresh the package list"],["sudo apt upgrade","Update installed packages"],["sudo apt install PACKAGE","Install a package"],["sudo apt remove PACKAGE","Remove a package"],["apt search KEYWORD","Search for a package"],["apt show PACKAGE","Information about a package"]])}</div>${panel("APT / EXAMPLE",`<pre class="code-window"><span class="code-gray"># Refresh the package list</span>
<span class="code-green">$</span> sudo apt update
Hit:1 http://archive.ubuntu.com ...

<span class="code-gray"># Install nmap</span>
<span class="code-green">$</span> sudo apt install nmap
Reading package lists... Done
Setting up nmap (7.80+...) ...

<span class="code-gray"># Check it</span>
<span class="code-green">$</span> nmap --version
Nmap version 7.80 ...</pre>`)}</div></div>`
    },
    {
      n:'10', title:"Log files and monitoring", category:"PACKAGES", tag:'syslog / journalctl / tail',
      foot:"/var/log — system log files. journalctl — the systemd journal. tail -f — watch in real time.",
      notes:"auth.log — authentication. syslog — the general system log. /var/log/nginx/ — the web server. dmesg — kernel messages. journalctl -u nginx — the nginx service journal. Filtering with grep is very useful.",
      render:() => layout(heading("What is the system<br><span class=\"accent\">doing?</span>","Log files record what the system does. The first place to check when hunting a problem.") + `<div class="mini-list">${point('/var/log/syslog',"The general journal","System messages.")}${point('/var/log/auth.log',"Authentication","Login, sudo and SSH attempts.")}${point('journalctl',"The systemd journal","journalctl -f — real time.")}${point('tail -f',"End of the file",'tail -f /var/log/syslog')}</div>`, panel("LOG / REAL TIME",`<pre class="code-window"><span class="code-gray"># Last 20 lines</span>
<span class="code-green">$</span> tail -n 20 /var/log/syslog

<span class="code-gray"># Watch in real time</span>
<span class="code-green">$</span> tail -f /var/log/auth.log
Oct 1 03:12:01 sshd: Accepted
       publickey for ali...

<span class="code-gray"># Find the SSH attempts</span>
<span class="code-green">$</span> grep "Failed" /var/log/auth.log</pre>`))
    },
    {
      n:'11', title:"Processes", category:"SYSTEM MANAGEMENT", tag:'ps / top / kill / htop',
      foot:"PID — Process ID. Every process has its own PID. kill sends a signal.",
      notes:"ps aux -- the processes of all users. kill -15 (SIGTERM) asks to stop, kill -9 (SIGKILL) forces a stop. PPID — the parent process. A zombie process has finished but its parent hasn't read it.",
      render:() => layout(heading("What is running<br><span class=\"accent\">on the system?</span>","Processes are running programs. ps, top and kill show and manage them.") + table(["COMMAND","PURPOSE"],[['ps aux',"A list of all processes"],['top',"Real time: CPU and RAM"],['htop',"A friendlier version of top"],['kill PID',"Send SIGTERM to a process"],['kill -9 PID',"Force a stop"],['pgrep nginx',"Find nginx's PID"]]), foundationDiagram('11', "PROCESS STATE"))
    },
    {
      n:'12', title:"Services", category:"SYSTEM MANAGEMENT", tag:'systemctl / systemd',
      foot:"systemd manages services on modern Linux systems.",
      notes:"systemctl enable starts a service when the system boots; disable cancels it. service is the old command; systemctl is today's standard. Service files live in /etc/systemd/system/.",
      render:() => `<div class="full-width">${heading("Managing<br><span class=\"accent\">services.</span>","Managing services with systemctl is a core skill for a server administrator.")}<div class="wide-layout"><div>${table(["COMMAND","PURPOSE"],[['systemctl status nginx',"Check the status"],['systemctl start nginx',"Start"],['systemctl stop nginx',"Stop"],['systemctl restart nginx',"Restart"],['systemctl enable nginx',"Start automatically"],['systemctl disable nginx',"Stop starting automatically"],['systemctl list-units',"All services"]])}</div>${panel("SYSTEMCTL / NGINX EXAMPLE",`<pre class="code-window"><span class="code-green">$</span> systemctl status nginx
● nginx.service - A high performance web server
   Loaded: loaded (/lib/systemd...)
<span class="code-green">   Active: active (running)</span> since ...
  Process: 1234 ExecStart=/usr/sbin/nginx
 Main PID: 1234 (nginx)

<span class="code-gray"># Restart it</span>
<span class="code-green">$</span> sudo systemctl restart nginx</pre>`)}</div></div>`
    },
    {
      n:'13', title:"Crontab: scheduled tasks", category:"SYSTEM MANAGEMENT", tag:'cron / crontab -e',
      foot:"cron runs commands on a schedule. crontab -e edits the current user's schedule.",
      notes:"crontab -l shows it, crontab -e edits it. /etc/cron.d/ holds system cron files. Cron syntax: minute hour day-of-month month day-of-week. * means every; */5 means every 5 minutes. For cron the current path is often /.",
      render:() => layout(heading("Automatic<br><span class=\"accent\">tasks.</span>","cron runs commands at set times: backups, log cleaning, monitoring.") + `<div class="mini-list">${point('* * * * *',"Every minute","* * * * * /script.sh")}${point('0 * * * *',"Every hour","0 * * * * /hourly.sh")}${point('0 0 * * *',"Every day at midnight","0 0 * * * /daily.sh")}${point('0 0 * * 0',"Every Sunday","Weekly backup")}</div>` + callout("SYNTAX","MIN HOUR DAY MONTH WEEKDAY command"), panel('CRONTAB',`<pre class="code-window"><span class="code-gray"># See the current schedule</span>
<span class="code-green">$</span> crontab -l

<span class="code-gray"># Edit it</span>
<span class="code-green">$</span> crontab -e

<span class="code-gray"># Backup every day at 02:00</span>
0 2 * * * /home/ali/backup.sh

<span class="code-gray"># Clean logs every hour</span>
0 * * * * find /tmp -mmin +60 -delete</pre>`))
    },
    {
      n:'14', title:"A recap of network concepts", category:"NETWORK BASICS", tag:"IP / Port / Protocol",
      foot:"This slide revisits the web basics lesson's concepts in a Linux context.",
      notes:"This slide is for students who know lesson 1. For those who don't, explain briefly: an IP is a device's address, a port is a service number, TCP is reliable transport. The next slides practise with Linux commands.",
      render:() => layout(heading("A recap of<br><span class=\"accent\">network basics.</span>","IP addresses, ports and protocols are the foundation for understanding Linux network commands.") + table(["CONCEPT","MEANING","EXAMPLE"],[["IP address","The address of a network interface",'192.168.1.25'],['Port',"A service number",'22=SSH, 80=HTTP, 443=HTTPS'],['TCP',"Reliable transport","Connection-based"],['UDP',"Fast transport","DNS, and some streaming"]]) + callout("NOTE","ssh port 22, http port 80, https port 443 are the standard ports."), panel("NETWORK LAYERS", route(['APPLICATION: SSH, HTTP, DNS','TRANSPORT: TCP / UDP',"INTERNET: IP addressing",'LINK: Ethernet, Wi-Fi'])))
    },
    {
      n:'15', title:"Network interfaces", category:"NETWORK COMMANDS", tag:'ip / ifconfig / netstat',
      foot:"ip is the modern set of network commands. ifconfig is old but still present on many systems.",
      notes:"ip addr show lists every interface and address. lo (loopback) is 127.0.0.1, for talking inside the system. ip link shows the interface state. ip -s link shows statistics.",
      render:() => layout(heading("Our device's<br><span class=\"accent\">network status.</span>","ip commands: see addresses, routing and statistics.") + `<div class="mini-list">${point('ip addr show',"IP addresses","Every interface and address.")}${point('ip route show',"The routing table","The default gateway and routes.")}${point('ip link show',"Interface state","UP/DOWN, MAC address.")}${point('ss -tulpn',"Open ports","ss shows socket statistics.")}</div>`, foundationDiagram('15', "NETWORK INTERFACES"))
    },
    {
      n:'16', title:"ping, traceroute and dig", category:"NETWORK COMMANDS", tag:"Diagnostic tools",
      foot:"ping: is there a connection? traceroute: which way does it go? dig: what does DNS answer?",
      notes:"ping -c 4 sends 4 packets. traceroute may show * for some hops (ICMP blocked). dig @8.8.8.8 asks a specific resolver. nslookup is used too, but dig is more powerful.",
      render:() => `<div class="full-width">${heading("Network<br><span class=\"accent\">diagnostics.</span>","Find the problem: ping, traceroute and dig are the first tools to check with.")}<div class="wide-layout"><div>${table(["COMMAND","WHAT IT DOES","EXAMPLE"],[['ping',"ICMP echo, checking the connection",'ping -c 4 8.8.8.8'],['traceroute',"Shows the hops along the way",'traceroute google.com'],['dig',"A DNS query and answer",'dig A example.com'],['nmap',"Port scanner",'nmap -sV 192.168.1.1'],['curl',"An HTTP request",'curl -I https://example.com'],['wget',"Download a file",'wget https://example.com/f.zip']])}</div>${panel("DIAGNOSTICS / EXAMPLE",`<pre class="code-window"><span class="code-gray"># Ping 8.8.8.8</span>
<span class="code-green">$</span> ping -c 4 8.8.8.8
64 bytes from 8.8.8.8: icmp_seq=1
  ttl=118 time=12.3 ms

<span class="code-gray"># A DNS query</span>
<span class="code-green">$</span> dig A google.com
;; ANSWER SECTION:
google.com. 300 IN A 142.250.186.14

<span class="code-gray"># Open ports</span>
<span class="code-green">$</span> ss -tulpn | grep LISTEN</pre>`)}</div></div>`
    },
    {
      n:'17', title:"Firewalls (ufw and iptables)", category:"NETWORK SECURITY", tag:'ufw / iptables',
      foot:"ufw is a user-friendly firewall. iptables is low-level, more powerful and more complex.",
      notes:"ufw default deny incoming, allow outgoing is a safe starting point. iptables -L lists the rules. ufw status verbose shows the status. A firewall limits open ports, but it doesn't close application weaknesses.",
      render:() => layout(heading("Controlling<br><span class=\"accent\">incoming traffic.</span>","Firewall rules: who may connect to which port?") + table(["UFW COMMAND","PURPOSE"],[['sudo ufw enable',"Turn it on"],['sudo ufw status',"See the status"],['sudo ufw allow 22/tcp',"Allow SSH"],['sudo ufw allow 80,443/tcp',"Allow the web"],['sudo ufw deny 3306',"Block MySQL"],['sudo ufw delete allow 80',"Delete a rule"]]) + callout("IMPORTANT","A firewall is an extra layer of protection for a server, not complete security.",true), panel("UFW RULES",`<pre class="code-window"><span class="code-green">$</span> sudo ufw status verbose
Status: active

To          Action  From
--          ------  ----
22/tcp      ALLOW   Anywhere
80/tcp      ALLOW   Anywhere
443/tcp     ALLOW   Anywhere
3306        DENY    Anywhere

<span class="code-gray"># Add a new rule</span>
<span class="code-green">$</span> sudo ufw allow from 10.0.0.0/8 to any port 22</pre>`))
    },
    {
      n:'18', title:"Open ports and services", category:"NETWORK SECURITY", tag:'ss / nmap / netstat',
      foot:"ss shows socket statistics. nmap is a network port scanner. An open port = connections are being accepted.",
      notes:"ss -tulpn shows TCP/UDP, the user, the process and the port. netstat is the old command. nmap -sV shows service versions. Use nmap only on systems you are allowed to scan. 0.0.0.0 means every interface; 127.0.0.1 means local only.",
      render:() => layout(heading("Which ports<br><span class=\"accent\">are open?</span>","Open ports = possible ways in. Keep only the ports you need open.") + `<div class="mini-list">${point('ss -tulpn',"Local","Open ports and services on the server.")}${point('nmap -sV IP',"Remote","Scan a remote host's ports.")}${point('LISTEN',"Waiting for connections","The port is open and waiting for requests.")}${point('ESTABLISHED',"Active connection","An active TCP connection.")}</div>`, panel("OPEN PORTS",`<pre class="code-window"><span class="code-green">$</span> ss -tulpn\nNetid State  Recv-Q Send-Q\ntcp   LISTEN 0      128\n  0.0.0.0:22   0.0.0.0:*\n  users:(("sshd",pid=1234))\ntcp   LISTEN 0      511\n  0.0.0.0:80   0.0.0.0:*\n  users:(("nginx",pid=5678))\ntcp   LISTEN 0      511\n  127.0.0.1:3306 0.0.0.0:*\n  users:(("mysqld",pid=910))</pre>`))
    },
    {
      n:'19', title:"SSH: a secure remote connection", category:"SSH AND KEY MANAGEMENT", tag:'ssh / scp / keygen',
      foot:"SSH — Secure Shell. Port 22. Key-based authentication is safer than passwords.",
      notes:"ssh-keygen -t ed25519 makes a modern, secure key type. ssh-copy-id copies the public key to the server. ~/.ssh/authorized_keys is where the server keeps public keys. StrictHostKeyChecking saves the host key on the first connection.",
      render:() => layout(heading("A secure<br><span class=\"accent\">remote connection.</span>","SSH key authentication: a cryptographic key pair instead of a password.") + `<div class="mini-list">${point("Create a key",'ssh-keygen -t ed25519',"The ~/.ssh/id_ed25519 and .pub files are created.")}${point("Send it to the server",'ssh-copy-id user@server',"The public key is copied to the server.")}${point("Connection",'ssh ali@192.168.1.10',"Log in with the key, no password.")}${point('SCP',"scp file.txt ali@server:~","Copy a file over SSH.")}</div>`, foundationDiagram('19', "HOW AN SSH CONNECTION WORKS"))
    },
    {
      n:'20', title:"SSH configuration and security", category:"SSH AND KEY MANAGEMENT", tag:'sshd_config',
      foot:"/etc/ssh/sshd_config is the SSH server configuration. Restart it after every change.",
      notes:"PermitRootLogin no blocks logging in directly as root. PasswordAuthentication no blocks password logins (a key is needed). Port uses another port instead of the standard 22. AllowUsers lets only listed users in.",
      render:() => `<div class="full-width">${heading("Hardening<br><span class=\"accent\">SSH.</span>","The main settings for making the default SSH configuration safer.")}<div class="wide-layout"><div>${table(["SETTING","RECOMMENDED","WHY"],[['PermitRootLogin','no',"Stops attacks aimed straight at root"],['PasswordAuthentication','no',"Blocks brute-force attacks"],['MaxAuthTries','3',"Limits the number of attempts"],['LoginGraceTime','30',"Limits the login time"],['AllowUsers','ali bob',"Only certain users"],['Port',"2222 (optional)","Changes the standard port"]])}</div>${panel('SSHD_CONFIG',`<pre class="code-window"><span class="code-gray"># /etc/ssh/sshd_config</span>
PermitRootLogin <span class="code-orange">no</span>
PasswordAuthentication <span class="code-orange">no</span>
MaxAuthTries <span class="code-green">3</span>
LoginGraceTime <span class="code-green">30</span>
AllowUsers <span class="code-blue">ali bob</span>

<span class="code-gray"># Apply the changes</span>
<span class="code-green">$</span> sudo systemctl restart sshd</pre>`)}</div></div>`
    },
    {
      n:'21', title:"A look at network security", category:"NETWORK SECURITY", tag:'Attack surface',
      foot:"An open port = a possible point of attack. Leave only the services you need open.",
      notes:"The recon stage: open ports, service versions, OS detection. Brute force means guessing passwords. SSH key authentication makes brute force harder. fail2ban blocks an IP after too many attempts.",
      render:() => `<div class="full-width">${heading("\"The server is running\" —<br><span class=\"accent\">now the questions begin.</span>","Linux server security is a layered approach.")}<div class="wide-layout"><div class="security-map">${[['Port 22 (SSH)',"Brute force, weak passwords","Key auth, fail2ban, changing the port"],['Port 80/443 (Web)','XSS, SQLi, misconfiguration',"WAF, HTTPS, input validation"],["Service versions","CVE vulnerabilities","Regular updates"],["User permissions",'Privilege escalation',"The least-privilege principle"],['Log monitoring',"Noticing an attack too late",'Centralized logging, SIEM'],['Firewall',"Wrong rules",'Default deny, minimal allow']].map((s,i)=>`<button class="security-item${i===0?' active':''}" data-linux-security="${i}" aria-pressed="${i===0}"><strong>${s[0]}</strong><small>${s[1]}</small></button>`).join('')}</div>${panel("SECURITY QUESTIONS",`<div class="eyebrow" style="color:#d3f785" id="linuxSecLabel">${[['Port 22 (SSH)',"Brute force, weak passwords","Key auth, fail2ban, changing the port"],['Port 80/443 (Web)','XSS, SQLi, misconfiguration',"WAF, HTTPS, input validation"],["Service versions","CVE vulnerabilities","Regular updates"],["User permissions",'Privilege escalation',"The least-privilege principle"],['Log monitoring',"Noticing an attack too late",'Centralized logging, SIEM'],['Firewall',"Wrong rules",'Default deny, minimal allow']][0][0]}</div><p class="security-question" id="linuxSecQuestion">${[['Port 22 (SSH)',"Brute force, weak passwords","Key auth, fail2ban, changing the port"],['Port 80/443 (Web)','XSS, SQLi, misconfiguration',"WAF, HTTPS, input validation"],["Service versions","CVE vulnerabilities","Regular updates"],["User permissions",'Privilege escalation',"The least-privilege principle"],['Log monitoring',"Noticing an attack too late",'Centralized logging, SIEM'],['Firewall',"Wrong rules",'Default deny, minimal allow']][0][2]}</p>`,'?')}</div></div>`
    },
    {
      n:'22', title:"A glossary of abbreviations", category:"QUICK REFERENCE", tag:"Linux & network terms",
      foot:"Glossary: quick reference for terminal, network and security terms.",
      notes:"The glossary holds all the key terms of the lesson. Search works locally. Terms such as TTL, PID, SSH and DNS are used throughout the lesson.",
      render:() => `<div class="full-width">${heading("All the terms <span class=\"accent\">in one place.</span>","Before memorising the full name, understand what it does.")}<label class="sr-only" for="linuxGlossarySearch">Search the glossary</label><input class="search-box" id="linuxGlossarySearch" type="search" placeholder="Search a term… e.g. SSH or chmod" autocomplete="off"><div class="glossary" id="linuxGlossaryGrid"></div><div class="tiny-note" id="linuxGlossaryCount" aria-live="polite"></div></div>`
    },
    {
      n:'23', title:"Practice check questions", category:"REINFORCING WHAT YOU LEARNED", tag:"25 questions",
      foot:"Answer first yourself, then compare with the explanation.",
      notes:"The questions cover every topic of the lesson. Choosing a category changes the set of questions.",
      render:() => layout(heading("Got it?<br><span class=\"accent\">Explain it.</span>","Being able to do it matters more than a memorised definition.") + `<div class="question-categories">${["All",'Terminal',"File system","Network",'SSH'].map((c,i)=>`<button data-linux-category="${c}" class="${i===0?'active':''}" aria-pressed="${i===0}">${c}</button>`).join('')}</div>` + callout("HOW TO DISCUSS","Besides naming the command, explain why it is needed."), panel("QUESTION CARD",`<div class="question-card" style="padding:0"><span class="eyebrow" style="color:#a6bb91" id="linuxQuestionPosition"></span><h2 id="linuxQuestionTitle"></h2><div class="answer" id="linuxQuestionAnswer" hidden></div></div><div class="step-controls"><button class="small-button" data-action="linux-answer" aria-expanded="false">Show the answer</button><button class="small-button" data-action="linux-question-next">Next question →</button></div>`,"THINK IT OVER"))
    },
    {
      n:'24', title:"Independent task", category:"HANDS-ON PRACTICE", tag:"5 tasks",
      foot:"The tasks need terminal access. You can use a VM or WSL2.",
      notes:"Alternatives: the CyberValue playground or an online Linux terminal (bellard.org/jslinux). Do the tasks in order: the file system first, then the network.",
      render:() => `<div class="full-width">${heading("Now it's <span class=\"accent\">your turn.</span>","Hands-on practice is the most effective way to make knowledge stick.")}<div class="wide-layout"><div><div class="assignment"><strong>01 / Terminal basics</strong><p>In the terminal: pwd, ls -la, mkdir test, cd test, touch file.txt, cat file.txt. Write down the result of each command.</p></div><div class="assignment"><strong>02 / Permissions</strong><p>Create a file test.sh. Give it chmod 755. Check with ls -la. Change it to chmod 600. Explain the difference.</p></div><div class="assignment"><strong>03 / Processes</strong><p>Run ps aux. Find the process using the most CPU. Try stopping it with kill (not needed — just identify the PID).</p></div><div class="assignment"><strong>04 / Network check</strong><p>Run ip addr show, ping -c 4 8.8.8.8 and ss -tulpn. List the open ports.</p></div><div class="assignment"><strong>05 / SSH key</strong><p>Create a key pair with ssh-keygen -t ed25519. Look at the ~/.ssh/ directory. Check the key permissions.</p></div></div>${panel("SELF-CHECK",`<div class="checklist" id="linuxChecklist">${linuxChecks.map((c,i)=>`<label><input type="checkbox" data-linux-check="${i}"><span>${c}</span></label>`).join('')}</div><div class="check-progress" id="linuxCheckProgress"></div>`,'✓')}</div></div>`
    },
    {
      n:'25', title:"Final summary", category:"READY FOR THE NEXT STAGE", tag:"End of the lesson",
      foot:"Now you can answer the question \"What is running on this Linux server?\"",
      notes:"End the lesson with three anchor questions: how does the file system work, how are services managed, how do you check a network connection? Next topics: setting up a web server, Docker, a monitoring system.",
      render:() => `<div class="full-width">${heading("The pieces came together.<br><span class=\"accent\">Now you have a map of Linux.</span>","From the terminal all the way to network security.")}<div class="summary-grid"><div class="summary-card reveal" style="--i:0"><div class="large-number">01</div><h3>System administration</h3><p>The terminal, the file system<br>Permissions and users<br>Processes and services</p></div><div class="summary-card reveal" style="--i:1"><div class="large-number">02</div><h3>Packages and logs</h3><p>apt install / update<br>Log files and monitoring<br>cron and automation</p></div><div class="summary-card reveal" style="--i:2"><div class="large-number">03</div><h3>Network and security</h3><p>ip, ping, dig, nmap<br>SSH and key authentication<br>Firewalls and port control</p></div></div><div class="final-banner"><div><h3>A bridge to the next lessons ↗</h3><p>Web server (Nginx) → Docker → CI/CD → Cloud → Cybersecurity practice</p></div><button data-action="restart">Watch from the start ↺</button></div></div>`
    }
  ];
}
