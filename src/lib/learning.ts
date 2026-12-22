import "server-only";
import { LAB_PROGRESS } from "@/lib/lab-progress";
import { LESSONS as LINUX_LESSONS } from "@/lib/linux/curriculum";
import { LESSONS as NETWORK_LESSONS } from "@/lib/network/curriculum";
import { HTML_LESSONS } from "@/components/playground/html-basics/lessons.data";
import { LESSONS as HTTP_LESSONS } from "@/lib/http/curriculum";
import { LESSONS as INPUT_LESSONS } from "@/lib/untrusted-input/curriculum";
import { LESSONS as BROWSER_LESSONS } from "@/lib/browser-risks/curriculum";
import { LESSONS as ACCESS_LESSONS } from "@/lib/access-control/curriculum";
import { LESSONS as API_LESSONS } from "@/lib/api-security/curriculum";
import { LESSONS as CLASSIC_LESSONS } from "@/lib/classical-ciphers/curriculum";
import { LESSONS as SYMMETRIC_LESSONS } from "@/lib/symmetric/curriculum";
import { LESSONS as HASHES_LESSONS } from "@/lib/hashes/curriculum";
import { LESSONS as PUBKEY_LESSONS } from "@/lib/public-key/curriculum";
import { LESSONS as TLS_LESSONS } from "@/lib/tls/curriculum";
import { LESSONS as TCPIP_LESSONS } from "@/lib/tcpip/curriculum";
import { LESSONS as TRAFFIC_LESSONS } from "@/lib/traffic/curriculum";
import { LESSONS as FIREWALL_LESSONS } from "@/lib/firewall/curriculum";
import { LESSONS as CONNECTIONS_LESSONS } from "@/lib/connections/curriculum";
import { LESSONS as IDS_LESSONS } from "@/lib/ids/curriculum";
import { LESSONS as EVIDENCE_LESSONS } from "@/lib/evidence/curriculum";
import { LESSONS as FILESYSTEM_LESSONS } from "@/lib/filesystem/curriculum";
import { LESSONS as LOGS_LESSONS } from "@/lib/logs/curriculum";
import { LESSONS as RESPONSE_LESSONS } from "@/lib/response/curriculum";
import { LESSONS as REPORT_LESSONS } from "@/lib/report/curriculum";
import { LESSONS as STEGO_LESSONS } from "@/lib/stego/curriculum";
import { LESSONS as LSB_LESSONS } from "@/lib/lsb/curriculum";
import { LESSONS as METADATA_LESSONS } from "@/lib/metadata/curriculum";
import { LESSONS as FORMATS_LESSONS } from "@/lib/formats/curriculum";
import { LESSONS as STEGANALYSIS_LESSONS } from "@/lib/steganalysis/curriculum";
import { LESSONS as SIEM_LESSONS } from "@/lib/siem/curriculum";
import { LESSONS as DETECTION_LESSONS } from "@/lib/detection/curriculum";
import { LESSONS as TRIAGE_LESSONS } from "@/lib/triage/curriculum";
import { LESSONS as HUNTING_LESSONS } from "@/lib/hunting/curriculum";
import { LESSONS as PHISHING_LESSONS } from "@/lib/phishing/curriculum";
import { LESSONS as ETHICS_LESSONS } from "@/lib/ethics/curriculum";
import { LESSONS as SEARCH_LESSONS } from "@/lib/search/curriculum";
import { LESSONS as INFRA_LESSONS } from "@/lib/infra/curriculum";
import { LESSONS as GEO_LESSONS } from "@/lib/geo/curriculum";
import { LESSONS as FOOTPRINT_LESSONS } from "@/lib/footprint/curriculum";
import { LESSONS as STRIDE_LESSONS } from "@/lib/stride/curriculum";
import { LESSONS as SECURECODE_LESSONS } from "@/lib/securecode/curriculum";
import { LESSONS as SUPPLYCHAIN_LESSONS } from "@/lib/supplychain/curriculum";
import { LESSONS as AUTOTEST_LESSONS } from "@/lib/autotest/curriculum";
import { LESSONS as CODEREVIEW_LESSONS } from "@/lib/codereview/curriculum";
import { LESSONS as HARDENING_LESSONS } from "@/lib/hardening/curriculum";
import { LESSONS as WINDOWS_LESSONS } from "@/lib/windows/curriculum";
import { LESSONS as AUTHN_LESSONS } from "@/lib/authn/curriculum";
import { LESSONS as BASELINE_LESSONS } from "@/lib/baseline/curriculum";
import { LESSONS as BUILD_LESSONS } from "@/lib/build/curriculum";
import { LESSONS as SHARED_LESSONS } from "@/lib/shared/curriculum";
import { LESSONS as IAM_LESSONS } from "@/lib/iam/curriculum";
import { LESSONS as STORAGE_LESSONS } from "@/lib/storage/curriculum";
import { LESSONS as CONTAINERS_LESSONS } from "@/lib/containers/curriculum";
import { LESSONS as KUBERNETES_LESSONS } from "@/lib/kubernetes/curriculum";
import { LESSONS as MANIPULATION_LESSONS } from "@/lib/manipulation/curriculum";
import { LESSONS as PERSONAL_LESSONS } from "@/lib/personal/curriculum";
import { LESSONS as AWARENESS_LESSONS } from "@/lib/awareness/curriculum";
import { LESSONS as REPORTING_LESSONS } from "@/lib/reporting/curriculum";
import { LESSONS as HOSTLOGS_LESSONS } from "@/lib/hostlogs/curriculum";
import { LESSONS as SIGNING_LESSONS } from "@/lib/signing/curriculum";
import { LESSONS as PERMISSIONS_LESSONS } from "@/lib/permissions/curriculum";
import { LESSONS as EOL_LESSONS } from "@/lib/eol/curriculum";
import { LESSONS as ATTACHMENTS_LESSONS } from "@/lib/attachments/curriculum";
import { LESSONS as SCAM_LESSONS } from "@/lib/scams/curriculum";
import { LESSONS as HTTP_BASICS_LESSONS } from "@/lib/http-basics/curriculum";
import { LESSONS as HTTPS_LESSONS } from "@/lib/https-basics/curriculum";
import { LESSONS as BASH_LESSONS } from "@/lib/bash-basics/curriculum";
import { LESSONS as GIT_LESSONS } from "@/lib/git-basics/curriculum";
import { LESSONS as JS_LESSONS } from "@/lib/js-basics/curriculum";
import { LESSONS as JS_ARRAY_LESSONS } from "@/lib/js-arrays/curriculum";
import { LESSONS as JS_START_LESSONS } from "@/lib/js-start/curriculum";
import { LESSONS as CRYPTO_LESSONS } from "@/lib/crypto-basics/curriculum";
import { LESSONS as ATTACK_LESSONS } from "@/lib/real-attacks/curriculum";
import { LESSONS as SSH_LESSONS } from "@/lib/ssh-basics/curriculum";
import {
  GROUPS,
  LESSONS,
} from "@/components/playground/security-lab/lessons.data";

// Send catalog metadata to the browser, never the lesson implementations.
export function getLearningTracks() {
  return [
    {
      id: "linux",
      title: "Linux foundations lab",
      category: "Linux & terminal",
      description:
        "Learn Linux with 16 practical lessons, a browser terminal, virtual files, command explanations and automatically checked tasks.",
      href: "/akademiya/linux-basics",
      progressKey: LAB_PROGRESS.linux.key,
      level: "Beginner",
      lessons: LINUX_LESSONS.map(({ id, title }) => ({ id, title: title.en })),
      modules: [
        "Linux, terminal and shell",
        "Text and streams",
        "Users and permissions",
      ],
    },
    {
      id: "network",
      title: "IP addressing lab",
      category: "Networking",
      description:
        "Learn IP addresses, subnet masks and gateways, then watch DHCP hand out addresses, DNS find a site’s IP and NAT share one public address, with a network simulator and a subnet calculator.",
      href: "/akademiya/network-basics",
      progressKey: LAB_PROGRESS.network.key,
      level: "Beginner",
      lessons: NETWORK_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: NETWORK_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "html",
      title: "HTML foundations",
      category: "Development",
      description:
        "Build the web from the first tag. Write real HTML, see it render, and check your work as you go.",
      href: "/akademiya/html-basics",
      progressKey: LAB_PROGRESS.html.key,
      level: "Beginner",
      lessons: HTML_LESSONS.map(({ id, title }) => ({ id, title })),
      modules: [
        "Structure & semantics",
        "Links, images & lists",
        "Forms & page layout",
      ],
    },
    {
      id: "security",
      title: "Web application security",
      category: "Security",
      description:
        "Follow a request from browser to database. Explore authentication, investigate vulnerabilities, and understand the fix.",
      href: "/akademiya/web-security-lab",
      progressKey: LAB_PROGRESS.security.key,
      level: "Beginner → intermediate",
      lessons: LESSONS.map(({ id, title }) => ({ id, title })),
      modules: GROUPS.map(({ title }) => title.replace(/^\d+ · /, "")),
    },
    {
      id: "httpbasics",
      title: "HTTP basics",
      category: "Web foundations",
      description:
        "Watch the browser and the server talk: requests and responses, GET and POST, headers and every family of status codes, in animated lessons.",
      href: "/akademiya/http-basics",
      progressKey: LAB_PROGRESS.httpbasics.key,
      level: "Beginner",
      lessons: HTTP_BASICS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: HTTP_BASICS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "https",
      title: "HTTPS and TLS",
      category: "Web foundations",
      description:
        "See what the padlock protects: eavesdropping on café Wi-Fi, encryption keys, the TLS handshake, certificates and the chain of trust, in animated lessons.",
      href: "/akademiya/https",
      progressKey: LAB_PROGRESS.https.key,
      level: "Beginner",
      lessons: HTTPS_LESSONS.map(({ id, title }) => ({ id, title: title.en })),
      modules: HTTPS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "crypto",
      title: "Cryptography basics",
      category: "Security",
      description:
        "Encoding, hashing and encryption told apart: forge a Base64 cookie, watch one letter scramble a hash, salt a leaked table, run a dictionary attack, flip XOR bits and sign a message.",
      href: "/akademiya/crypto",
      progressKey: LAB_PROGRESS.crypto.key,
      level: "Beginner",
      lessons: CRYPTO_LESSONS.map(({ id, title }) => ({ id, title: title.en })),
      modules: CRYPTO_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "real-attacks",
      title: "Real cyberattacks",
      category: "Security",
      description:
        "Eight famous attacks taken apart — Mirai, Equifax, WannaCry, Capital One, SolarWinds, Colonial Pipeline, Log4Shell and Uber: replay each one as the attacker on a map of the victim’s network, then hunt it in real-looking logs, rebuild its timeline and choose the controls that would have stopped it.",
      href: "/akademiya/real-attacks",
      progressKey: LAB_PROGRESS["real-attacks"].key,
      level: "Beginner",
      lessons: ATTACK_LESSONS.map(({ id, title }) => ({ id, title: title.en })),
      modules: ATTACK_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "bash",
      title: "Bash basics",
      category: "Linux & terminal",
      description:
        "Variables, loops and your first scripts in a safe terminal that runs in the browser: watch a loop turn by turn, fix an endless loop and scan a login log.",
      href: "/akademiya/bash",
      progressKey: LAB_PROGRESS.bash.key,
      level: "Beginner",
      lessons: BASH_LESSONS.map(({ id, title }) => ({ id, title: title.en })),
      modules: BASH_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "git",
      title: "Git and GitHub",
      category: "Linux & terminal",
      description:
        "Version control from the first commit to a pull request: the three areas, history, branches, merge conflicts, pushing to GitHub, teamwork and keeping secrets out of history, in a Git that runs in the browser.",
      href: "/akademiya/git",
      progressKey: LAB_PROGRESS.git.key,
      level: "Beginner",
      lessons: GIT_LESSONS.map(({ id, title }) => ({ id, title: title.en })),
      modules: GIT_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "javascript-start",
      title: "JavaScript: first steps",
      category: "Development",
      description:
        "A gentle start for complete beginners: text, sums, variables, if, loops and a first function. Every lesson starts from working code — change one small thing, press Run and watch it run step by step.",
      href: "/akademiya/javascript-start",
      progressKey: LAB_PROGRESS["javascript-start"].key,
      level: "Beginner",
      lessons: JS_START_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: JS_START_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "javascript",
      title: "JavaScript basics and functions",
      category: "Development",
      description:
        "Variables, types, operators, conditions and loops, then functions: parameters, return, scope, arrow functions, callbacks and recursion — with every run played back step by step through memory and the call stack.",
      href: "/akademiya/javascript",
      progressKey: LAB_PROGRESS.javascript.key,
      level: "Beginner",
      lessons: JS_LESSONS.map(({ id, title }) => ({ id, title: title.en })),
      modules: JS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "javascript-arrays",
      title: "JavaScript arrays",
      category: "Development",
      description:
        "A whole lab on arrays: indexes, push and pop, loops, searching, slice and splice, copies and references, map, filter, reduce and sort, arrays of objects, game boards and recursion — every array drawn and animated in memory, ending with a practical exam checked by hidden tests.",
      href: "/akademiya/javascript-arrays",
      progressKey: LAB_PROGRESS["javascript-arrays"].key,
      level: "Beginner",
      lessons: JS_ARRAY_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: JS_ARRAY_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "ssh",
      title: "SSH: remote access",
      category: "Linux & terminal",
      description:
        "How remote connection works: an encrypted SSH session step by step, a practice server, host keys, and switching from passwords to key pairs.",
      href: "/akademiya/ssh",
      progressKey: LAB_PROGRESS.ssh.key,
      level: "Beginner",
      lessons: SSH_LESSONS.map(({ id, title }) => ({ id, title: title.en })),
      modules: SSH_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "scams",
      title: "Scam simulator",
      category: "Security",
      description:
        "Eight everyday scams on a pretend phone — a call from “the bank”, a prize, a friend asking for money, a job, an app, a buyer, an investment — and one safe message. Decide what to do, then find every red flag.",
      href: "/firibgarlik",
      progressKey: LAB_PROGRESS.scams.key,
      level: "Beginner",
      lessons: SCAM_LESSONS.map(({ id, title }) => ({ id, title: title.en })),
      modules: SCAM_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "http",
      title: "HTTP in depth",
      category: "Intermediate · Web security",
      description:
        "Write raw requests to a training server, follow redirects, sign in with cookies, and learn the same-origin policy, CORS and security headers.",
      href: "/intermediate/http",
      progressKey: LAB_PROGRESS.http.key,
      level: "Intermediate",
      lessons: HTTP_LESSONS.map(({ id, title }) => ({ id, title: title.en })),
      modules: HTTP_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "input",
      title: "Untrusted input",
      category: "Intermediate · Web security",
      description:
        "Break a login query with one quote, fix it with parameters, check file paths, write an allowlist and encode output for its context.",
      href: "/intermediate/input",
      progressKey: LAB_PROGRESS.input.key,
      level: "Intermediate",
      lessons: INPUT_LESSONS.map(({ id, title }) => ({ id, title: title.en })),
      modules: INPUT_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "browser",
      title: "Browser-side risks",
      category: "Intermediate · Web security",
      description:
        "See what a comment becomes when it is read as HTML, check link addresses, build a Content-Security-Policy, and stop a foreign site from sending a bank transfer in your name.",
      href: "/intermediate/browser",
      progressKey: LAB_PROGRESS.browser.key,
      level: "Intermediate",
      lessons: BROWSER_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: BROWSER_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "access",
      title: "Access control",
      category: "Intermediate · Web security",
      description:
        "Open someone else’s order by changing a number and close the gap, forge a JWT and set the server up to refuse it, and choose a second factor that stops a fake sign-in page.",
      href: "/intermediate/access",
      progressKey: LAB_PROGRESS.access.key,
      level: "Intermediate",
      lessons: ACCESS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: ACCESS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "api",
      title: "API security",
      category: "Intermediate · Web security",
      description:
        "Trim a reply that says too much, stop a request that makes itself an admin, check bodies against a schema, set a rate limit that stops a botnet but not a real user, and review an API against a checklist.",
      href: "/intermediate/api",
      progressKey: LAB_PROGRESS.api.key,
      level: "Intermediate",
      lessons: API_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: API_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "classic",
      title: "Classical ciphers",
      category: "Intermediate · Cryptography",
      description:
        "Break a Caesar message by trying every key and then by counting letters, read a Vigenère message from its first word, and see what makes the one-time pad perfect and what breaks it.",
      href: "/intermediate/classic",
      progressKey: LAB_PROGRESS.classic.key,
      level: "Intermediate",
      lessons: CLASSIC_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: CLASSIC_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "symmetric",
      title: "Symmetric encryption",
      category: "Intermediate · Cryptography",
      description:
        "See a padlock picture show through ECB and vanish under CBC and CTR, read a secret message because a nonce was used twice, and stop a changed payment with an authentication tag.",
      href: "/intermediate/symmetric",
      progressKey: LAB_PROGRESS.symmetric.key,
      level: "Intermediate",
      lessons: SYMMETRIC_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: SYMMETRIC_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "hashes",
      title: "Hashes and passwords",
      category: "Intermediate · Cryptography",
      description:
        "Crack a leaked password table with a ready-made list and stop it with a salt, pick a bcrypt cost that slows a graphics card for years but not a user, and stop a forged payment webhook with HMAC.",
      href: "/intermediate/hashes",
      progressKey: LAB_PROGRESS.hashes.key,
      level: "Intermediate",
      lessons: HASHES_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: HASHES_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "pubkey",
      title: "Public-key cryptography",
      category: "Intermediate · Cryptography",
      description:
        "Agree a key with Diffie–Hellman while Eve listens, build an RSA key from two primes and see it factored, and stop a man in the middle with a signed public value.",
      href: "/intermediate/pubkey",
      progressKey: LAB_PROGRESS.pubkey.key,
      level: "Intermediate",
      lessons: PUBKEY_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: PUBKEY_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "tls",
      title: "TLS and certificates",
      category: "Intermediate · Cryptography",
      description:
        "Fix a server until the browser trusts its certificate, raise a TLS setup to an A+, and stop SSL stripping on a café Wi-Fi with HSTS and the preload list.",
      href: "/intermediate/tls",
      progressKey: LAB_PROGRESS.tls.key,
      level: "Intermediate",
      lessons: TLS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: TLS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "tcpip",
      title: "TCP/IP in depth",
      category: "Intermediate · Network security",
      description:
        "Work out the sequence and acknowledgement numbers of a TCP handshake, read a port scan, see how ICMP and SYN floods work, and push the odds of poisoning a DNS cache below one in a thousand.",
      href: "/intermediate/tcpip",
      progressKey: LAB_PROGRESS.tcpip.key,
      level: "Intermediate",
      lessons: TCPIP_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: TCPIP_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "traffic",
      title: "Traffic analysis",
      category: "Intermediate · Network security",
      description:
        "Read a capture line by line, write Wireshark display filters that pick out a port scan, pull a password out of a plain-HTTP stream, and find the infected host by its regular check-ins.",
      href: "/intermediate/traffic",
      progressKey: LAB_PROGRESS.traffic.key,
      level: "Intermediate",
      lessons: TRAFFIC_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: TRAFFIC_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "firewall",
      title: "Firewalls and segmentation",
      category: "Intermediate · Network security",
      description:
        "Read an iptables rule, put a rule list in the right order with a default deny, see why replies need a stateful firewall, narrow a rule to one flow, and split a company network into zones.",
      href: "/intermediate/firewall",
      progressKey: LAB_PROGRESS.firewall.key,
      level: "Intermediate",
      lessons: FIREWALL_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: FIREWALL_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "connections",
      title: "Secure connections",
      category: "Intermediate · Network security",
      description:
        "See how long a recorded Wi-Fi handshake holds out under WEP, WPA2 and WPA3, close every leak a VPN can have on café Wi-Fi, and decide when an SSH host key fingerprint should stop you.",
      href: "/intermediate/connections",
      progressKey: LAB_PROGRESS.connections.key,
      level: "Intermediate",
      lessons: CONNECTIONS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: CONNECTIONS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "ids",
      title: "Intrusion detection",
      category: "Intermediate · Network security",
      description:
        "Read a Suricata rule, make a content match catch encoded path traversal, tune a brute-force threshold for a slow bot, triage alerts, and see why a tiny false-positive rate buries real attacks.",
      href: "/intermediate/ids",
      progressKey: LAB_PROGRESS.ids.key,
      level: "Intermediate",
      lessons: IDS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: IDS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "evidence",
      title: "Handling evidence",
      category: "Intermediate · Digital forensics",
      description:
        "Collect the most volatile evidence first, take a disk image that stands up in court, check copies against the acquisition hash, and find the gap in a chain of custody.",
      href: "/intermediate/evidence",
      progressKey: LAB_PROGRESS.evidence.key,
      level: "Intermediate",
      lessons: EVIDENCE_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: EVIDENCE_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "filesystem",
      title: "File systems",
      category: "Intermediate · Digital forensics",
      description:
        "Read stat output, work out which MACB timestamps an action changes, see why deleted files survive, recognise files by their first bytes, and build an attack timeline from sources in different time zones.",
      href: "/intermediate/filesystem",
      progressKey: LAB_PROGRESS.filesystem.key,
      level: "Intermediate",
      lessons: FILESYSTEM_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: FILESYSTEM_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "logs",
      title: "Logs and artefacts",
      category: "Intermediate · Digital forensics",
      description:
        "Read and grep a Linux auth.log until the break-in and the back door show, sort Windows event IDs and browser and system artefacts, and turn raw epoch numbers into one moment.",
      href: "/intermediate/logs",
      progressKey: LAB_PROGRESS.logs.key,
      level: "Intermediate",
      lessons: LOGS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: LOGS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "response",
      title: "Incident response",
      category: "Intermediate · Digital forensics",
      description:
        "Sort the work of the NIST lifecycle, rank incidents by impact and urgency, contain ransomware without destroying evidence or tipping off the attacker, and run a blameless lessons-learned review.",
      href: "/intermediate/response",
      progressKey: LAB_PROGRESS.response.key,
      level: "Intermediate",
      lessons: RESPONSE_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: RESPONSE_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "report",
      title: "Writing the report",
      category: "Intermediate · Digital forensics",
      description:
        "Give every reader the section they need, put a report in order, tell fact from opinion, build a finding with evidence and impact but no guesses or secrets, write recommendations people can act on, and hand the report over safely.",
      href: "/intermediate/report",
      progressKey: LAB_PROGRESS.report.key,
      level: "Intermediate",
      lessons: REPORT_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: REPORT_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "stego",
      title: "Steganography: the idea",
      category: "Intermediate · Steganography",
      description:
        "Tell hiding from encrypting, read a word out of a poem’s first letters, find a secret tucked into a chat message as invisible characters, read a steghide command, and see where hiding is used for good and for harm.",
      href: "/intermediate/stego",
      progressKey: LAB_PROGRESS.stego.key,
      level: "Intermediate",
      lessons: STEGO_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: STEGO_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "lsb",
      title: "Inside images",
      category: "Intermediate · Steganography",
      description:
        "See which bit of a colour can change unseen, read a message out of the red LSBs of a row of pixels, work out how much a picture can carry, and find a word in an image by looking at one bit plane at a time.",
      href: "/intermediate/lsb",
      progressKey: LAB_PROGRESS.lsb.key,
      level: "Intermediate",
      lessons: LSB_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: LSB_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "metadata",
      title: "Metadata",
      category: "Intermediate · Steganography",
      description:
        "See what EXIF gives away, find the city a photo was taken in from its GPS tags, read a document’s author and template path, and strip the personal fields before publishing without breaking the picture.",
      href: "/intermediate/metadata",
      progressKey: LAB_PROGRESS.metadata.key,
      level: "Intermediate",
      lessons: METADATA_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: METADATA_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "formats",
      title: "Audio and file formats",
      category: "Intermediate · Steganography",
      description:
        "Read binwalk output, find where a JPEG ends and the ZIP glued after it begins, see why polyglot files slip past filters, find a word drawn into a sound’s spectrogram, and pick the right tool for each search.",
      href: "/intermediate/formats",
      progressKey: LAB_PROGRESS.formats.key,
      level: "Intermediate",
      lessons: FORMATS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: FORMATS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "steganalysis",
      title: "Steganalysis",
      category: "Intermediate · Steganography",
      description:
        "Sort strong signs of hiding from ordinary quirks, spot the even value pairs LSB embedding leaves in a histogram, learn what statistical tests can and can’t say, pick the right tool for each suspect file, and read zsteg output.",
      href: "/intermediate/steganalysis",
      progressKey: LAB_PROGRESS.steganalysis.key,
      level: "Intermediate",
      lessons: STEGANALYSIS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: STEGANALYSIS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "siem",
      title: "Logs and SIEM",
      category: "Intermediate · Blue team",
      description:
        "Match each question to the log that answers it, map sshd, JSON and Windows lines onto one schema, keep clocks and copies straight, search across sources for a password-spraying attack, read a SIEM query, and keep dashboards and sources useful.",
      href: "/intermediate/siem",
      progressKey: LAB_PROGRESS.siem.key,
      level: "Intermediate",
      lessons: SIEM_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: SIEM_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "detection",
      title: "Detection rules",
      category: "Intermediate · Blue team",
      description:
        "Sort indicator, behaviour and anomaly rules, read a Sigma rule, build one for encoded PowerShell that catches every attack with no false alarms, set thresholds, tell false positives from misses, climb the pyramid of pain and keep rules tested.",
      href: "/intermediate/detection",
      progressKey: LAB_PROGRESS.detection.key,
      level: "Intermediate",
      lessons: DETECTION_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: DETECTION_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "triage",
      title: "Alert triage",
      category: "Intermediate · Blue team",
      description:
        "Put alerts in order of priority, read an alert’s parts, work a queue of five alerts to escalate, close or tune, stay careful under pressure, write a clean escalation, and learn SOC tiers, playbooks and metrics.",
      href: "/intermediate/triage",
      progressKey: LAB_PROGRESS.triage.key,
      level: "Intermediate",
      lessons: TRIAGE_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: TRIAGE_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "hunting",
      title: "Threat hunting",
      category: "Intermediate · Blue team",
      description:
        "Tell hunting from alert handling, write testable hypotheses, map a threat report onto the ATT&CK matrix, read a technique’s page, stack scheduled tasks across forty computers to find the rogue one, share indicators safely and close a hunt properly.",
      href: "/intermediate/hunting",
      progressKey: LAB_PROGRESS.hunting.key,
      level: "Intermediate",
      lessons: HUNTING_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: HUNTING_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "phishing",
      title: "Phishing analysis",
      category: "Intermediate · Blue team",
      description:
        "Sort the signs of phishing, read an email’s headers, trace a fake bank email to its first server and its real reply address, interpret SPF, DKIM and DMARC, unmask six links, rank attachments by risk and respond once the verdict is in.",
      href: "/intermediate/phishing",
      progressKey: LAB_PROGRESS.phishing.key,
      level: "Intermediate",
      lessons: PHISHING_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: PHISHING_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "ethics",
      title: "Ethics and law",
      category: "Intermediate · OSINT",
      description:
        "Tell open sources from stolen or private ones, learn what personal-data and computer-crime law expect, check seven research actions against a signed authorisation, tell passive from active reconnaissance, avoid harm, protect yourself and record findings so they can be checked.",
      href: "/intermediate/ethics",
      progressKey: LAB_PROGRESS.ethics.key,
      level: "Intermediate",
      lessons: ETHICS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: ETHICS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "search",
      title: "Search technique",
      category: "Intermediate · OSINT",
      description:
        "Learn what search engines miss, read and write site:, filetype:, intitle:, quoted and minus operators, narrow a search to one leaked file, date archived pages, judge sources, insist on independent confirmation and search in local languages and scripts.",
      href: "/intermediate/search",
      progressKey: LAB_PROGRESS.search.key,
      level: "Intermediate",
      lessons: SEARCH_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: SEARCH_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "infra",
      title: "Domains and infrastructure",
      category: "Intermediate · OSINT",
      description:
        "Read a WHOIS record, sort what DNS records reveal, work out a company’s mail and shop providers and spot a dangling record, turn certificate logs into a subdomain list and flag exposed build servers, use ASNs and passive scanners, respect third-party ownership and assemble the map.",
      href: "/intermediate/infra",
      progressKey: LAB_PROGRESS.infra.key,
      level: "Intermediate",
      lessons: INFRA_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: INFRA_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "geo",
      title: "Images and location",
      category: "Intermediate · OSINT",
      description:
        "Use reverse image search well, expose a years-old photo passed off as today’s, tell strong location clues from weak ones, read a street scene to the right city, work out the time from shadows and weather, treat metadata as a claim and refuse to locate private people.",
      href: "/intermediate/geo",
      progressKey: LAB_PROGRESS.geo.key,
      level: "Intermediate",
      lessons: GEO_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: GEO_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "footprint",
      title: "Digital footprint",
      category: "Intermediate · OSINT",
      description:
        "Tell active from passive traces, see how one username links every account, audit a student’s six public findings and decide what to hide, secure or keep, deal with breaches, fix privacy settings, ask for removal and plan what to do today and this month.",
      href: "/intermediate/footprint",
      progressKey: LAB_PROGRESS.footprint.key,
      level: "Intermediate",
      lessons: FOOTPRINT_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: FOOTPRINT_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "stride",
      title: "Threat modelling",
      category: "Intermediate · AppSec",
      description:
        "Learn the four questions, draw a data-flow diagram, find the flows that cross trust boundaries in a school grades app, sort six threats into STRIDE, pick controls and decide what to fix first.",
      href: "/intermediate/stride",
      progressKey: LAB_PROGRESS.stride.key,
      level: "Intermediate",
      lessons: STRIDE_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: STRIDE_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "securecode",
      title: "Secure coding",
      category: "Intermediate · AppSec",
      description:
        "Decide which input to trust, see an allowlist stop what a denylist lets through, match five mistakes in a login handler to their fixes, handle errors and secrets safely and choose what goes in a log.",
      href: "/intermediate/securecode",
      progressKey: LAB_PROGRESS.securecode.key,
      level: "Intermediate",
      lessons: SECURECODE_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: SECURECODE_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "supplychain",
      title: "Dependencies and supply chain",
      category: "Intermediate · AppSec",
      description:
        "Tell direct from transitive dependencies, read versions and the lockfile, check a lockfile against advisories, catch look-alike package names, see how packages get poisoned, use an SBOM and decide what to update when.",
      href: "/intermediate/supplychain",
      progressKey: LAB_PROGRESS.supplychain.key,
      level: "Intermediate",
      lessons: SUPPLYCHAIN_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: SUPPLYCHAIN_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "autotest",
      title: "Automated security testing",
      category: "Intermediate · AppSec",
      description:
        "See why checks belong on every pull request, learn what SAST can and can’t see, triage findings, add dependency and secret scanning, probe a running site with DAST, place each check in the pipeline and decide what blocks a merge.",
      href: "/intermediate/autotest",
      progressKey: LAB_PROGRESS.autotest.key,
      level: "Intermediate",
      lessons: AUTOTEST_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: AUTOTEST_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "codereview",
      title: "Secure code review",
      category: "Intermediate · AppSec",
      description:
        "See what people find that tools miss, review with a security checklist, flag four problems in a pull request, write comments an author can act on, rate findings by impact and likelihood and decide when to approve.",
      href: "/intermediate/codereview",
      progressKey: LAB_PROGRESS.codereview.key,
      level: "Intermediate",
      lessons: CODEREVIEW_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: CODEREVIEW_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "hardening",
      title: "Linux hardening",
      category: "Intermediate · System security",
      description:
        "Shrink the attack surface, read permissions and special bits, find risky entries in an audit listing, keep sudo to least privilege, decide which services stay public, harden SSH, and set up updates, a firewall and logs.",
      href: "/intermediate/hardening",
      progressKey: LAB_PROGRESS.hardening.key,
      level: "Intermediate",
      lessons: HARDENING_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: HARDENING_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "windows",
      title: "Windows basics",
      category: "Intermediate · System security",
      description:
        "Tell standard from admin work, read NTFS permissions, trim a share’s access list, meet Active Directory and Group Policy, name five Security log events from one suspicious night and switch on Windows’ built-in defences.",
      href: "/intermediate/windows",
      progressKey: LAB_PROGRESS.windows.key,
      level: "Intermediate",
      lessons: WINDOWS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: WINDOWS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "authn",
      title: "Authentication",
      category: "Intermediate · System security",
      description:
        "Sort the three factors, apply a modern password policy to six passwords, store passwords as slow salted hashes, rank MFA methods by phishing resistance, use SSH keys properly and watch sign-ins for spraying and impossible travel.",
      href: "/intermediate/authn",
      progressKey: LAB_PROGRESS.authn.key,
      level: "Intermediate",
      lessons: AUTHN_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: AUTHN_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "baseline",
      title: "Patching and baselines",
      category: "Intermediate · System security",
      description:
        "See why unpatched flaws cause most breaches, put updates in order, automate them and check they took effect, learn what a baseline is, find drifted settings on a server, keep drift away and measure progress.",
      href: "/intermediate/baseline",
      progressKey: LAB_PROGRESS.baseline.key,
      level: "Intermediate",
      lessons: BASELINE_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: BASELINE_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "build",
      title: "How programs are built",
      category: "Intermediate · Software and trust",
      description:
        "Follow source code through the preprocessor, compiler, assembler and linker, tell ELF from PE from Mach-O, place a program’s parts in their sections, read the header, compare static and dynamic linking and see what stripping removes.",
      href: "/intermediate/build",
      progressKey: LAB_PROGRESS.build.key,
      level: "Intermediate",
      lessons: BUILD_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: BUILD_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "shared",
      title: "Shared responsibility",
      category: "Intermediate · Cloud security",
      description:
        "Tell IaaS from PaaS from SaaS, find the line between security of and in the cloud, split six layers between provider and customer, see why most cloud breaches are configuration mistakes and set up a new account on day one.",
      href: "/intermediate/shared",
      progressKey: LAB_PROGRESS.shared.key,
      level: "Intermediate",
      lessons: SHARED_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: SHARED_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "iam",
      title: "Identity and access",
      category: "Intermediate · Cloud security",
      description:
        "Tell people from workloads, read a policy, evaluate six requests with default and explicit deny, write least-privilege policies, prefer roles and temporary keys, lock down the root account and review access regularly.",
      href: "/intermediate/iam",
      progressKey: LAB_PROGRESS.iam.key,
      level: "Intermediate",
      lessons: IAM_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: IAM_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "storage",
      title: "Storage and secrets",
      category: "Intermediate · Cloud security",
      description:
        "Find leaking buckets, encrypt data, keep secrets in a secrets manager, rotate keys and keep versioned backups elsewhere.",
      href: "/intermediate/storage",
      progressKey: LAB_PROGRESS.storage.key,
      level: "Intermediate",
      lessons: STORAGE_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: STORAGE_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "containers",
      title: "Containers",
      category: "Intermediate · Cloud security",
      description:
        "Review a Dockerfile, keep secrets out of image layers, run as non-root, scan images and use only trusted, signed images.",
      href: "/intermediate/containers",
      progressKey: LAB_PROGRESS.containers.key,
      level: "Intermediate",
      lessons: CONTAINERS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: CONTAINERS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "kubernetes",
      title: "Kubernetes basics",
      category: "Intermediate · Cloud security",
      description:
        "Apply Pod Security Standards, review a manifest, keep RBAC to least privilege, use network policies and protect Secrets.",
      href: "/intermediate/kubernetes",
      progressKey: LAB_PROGRESS.kubernetes.key,
      level: "Intermediate",
      lessons: KUBERNETES_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: KUBERNETES_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "manipulation",
      title: "Manipulation tactics",
      category: "Intermediate · Social engineering",
      description:
        "Recognise urgency, authority and fear, find the warning signs in a phishing email, and stop, check and report.",
      href: "/intermediate/manipulation",
      progressKey: LAB_PROGRESS.manipulation.key,
      level: "Intermediate",
      lessons: MANIPULATION_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: MANIPULATION_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "personal",
      title: "Personal protection",
      category: "Intermediate · Social engineering",
      description:
        "Use a password manager, turn on MFA, fix risky habits, keep devices updated and back up with 3-2-1.",
      href: "/intermediate/personal",
      progressKey: LAB_PROGRESS.personal.key,
      level: "Intermediate",
      lessons: PERSONAL_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: PERSONAL_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "awareness",
      title: "Awareness programmes",
      category: "Intermediate · Social engineering",
      description:
        "Pick topics by risk, run fair phishing simulations, measure reporting rather than clicks and build a blameless culture.",
      href: "/intermediate/awareness",
      progressKey: LAB_PROGRESS.awareness.key,
      level: "Intermediate",
      lessons: AWARENESS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: AWARENESS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "reporting",
      title: "Reporting incidents",
      category: "Intermediate · Social engineering",
      description:
        "Know what counts as an incident, report fast through a known route, keep the evidence and build a blameless culture.",
      href: "/intermediate/reporting",
      progressKey: LAB_PROGRESS.reporting.key,
      level: "Intermediate",
      lessons: REPORTING_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: REPORTING_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "hostlogs",
      title: "Host logging and monitoring",
      category: "Intermediate · System security",
      description:
        "Find where host logs live, triage server events, ship logs centrally, alert on what matters and watch important files.",
      href: "/intermediate/hostlogs",
      progressKey: LAB_PROGRESS.hostlogs.key,
      level: "Intermediate",
      lessons: HOSTLOGS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: HOSTLOGS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "signing",
      title: "Signed software and updates",
      category: "Intermediate · Software and trust",
      description:
        "Check hashes and code signatures, judge downloads and updates, and spot fake updates.",
      href: "/intermediate/signing",
      progressKey: LAB_PROGRESS.signing.key,
      level: "Intermediate",
      lessons: SIGNING_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: SIGNING_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "permissions",
      title: "App permissions and sandboxing",
      category: "Intermediate · Software and trust",
      description:
        "See how sandboxes keep apps apart, judge permission requests, choose extensions carefully and review permissions regularly.",
      href: "/intermediate/permissions",
      progressKey: LAB_PROGRESS.permissions.key,
      level: "Intermediate",
      lessons: PERMISSIONS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: PERMISSIONS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "eol",
      title: "End-of-life software",
      category: "Intermediate · Software and trust",
      description:
        "Keep a software inventory, spot what is out of support, isolate what can't be upgraded yet and plan upgrades.",
      href: "/intermediate/eol",
      progressKey: LAB_PROGRESS.eol.key,
      level: "Intermediate",
      lessons: EOL_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: EOL_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
    {
      id: "attachments",
      title: "Opening attachments safely",
      category: "Intermediate · Software and trust",
      description:
        "Tell data files from runnable ones, refuse macros, spot password archives and disk images, and open files read-only.",
      href: "/intermediate/attachments",
      progressKey: LAB_PROGRESS.attachments.key,
      level: "Intermediate",
      lessons: ATTACHMENTS_LESSONS.map(({ id, title }) => ({
        id,
        title: title.en,
      })),
      modules: ATTACHMENTS_LESSONS.map(({ group }) => group.en).filter(
        (group, i, all) => all.indexOf(group) === i,
      ),
    },
  ];
}

export type LearningTrack = ReturnType<typeof getLearningTracks>[number];
