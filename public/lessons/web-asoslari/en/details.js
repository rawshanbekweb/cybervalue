'use strict';

// Short teaching units are inserted directly after their parent topic.
function detailedLessons() {
  const units = [];
  const add = (topic, title, lead, points, example, question, answer, note) =>
    units.push({topic, title, lead, points, example, question, answer, note});
  const flow = (...items) => ({kind:'flow', items});
  const rows = (heads, ...items) => ({kind:'table', heads, items});
  const code = text => ({kind:'code', text});

  add('01', "One example for the whole lesson",
    "Imagine you opened https://example.com/login on a laptop. We tie every new term to this moment.",
    [["What do we want?", "To get the login page. That is the user's goal; the network's job is to deliver the right messages."], ["Who takes part?", "The browser asks, the server answers. The network between them carries the messages."], ["What should you be able to explain?", "How was the server found, how did the request travel, and how did the result become a page?"]],
    flow("USER: I need the login page", "BROWSER: I'll request the resource", "SERVER: I'll prepare the response", "BROWSER: I'll show the page"),
    "When \"the site opened\", did only one computer do the work?", "No. The client, the server and the network between them worked together. The next slides split that teamwork into parts.",
    "Ask a student to name the last site they opened and, without technical terms, explain what they asked for and what they got. Then add the names request and response.");

  add('02', "What does a request ask for?",
    "The client doesn't say \"send me everything\". It sends a clear message about a specific resource or action.",
    [["Resource", "For example, /login is the login page and /logo.svg is a picture. The server must know which resource is needed."], ["Extra information", "The client can say what kind of response it accepts or who it is making the request as."], ["Result", "The server returns content or says why it couldn't. A response isn't always a page."]],
    rows(["THE CLIENT'S REQUEST", "THE SERVER'S POSSIBLE RESPONSE"], ["Give me the /login page", "An HTML document"], ["Give me the /logo.svg picture", "An image file"], ["Give me the /missing resource", "404: resource not found"]),
    "Is a response always HTML?", "No. It can be JSON, an image, a file, an error status, or a response with no body.",
    "First give the example of \"asking the library for a specific book\". Then mark the limits of the analogy: a network request is written in an agreed protocol format.");
  add('02', "Two roles in one program",
    "The names client and server depend not on how powerful the computer is but on what it does in this exchange.",
    [['Browser → web application', "The browser asks for data. In this exchange the application plays the server."], ['Application → database', "The application sends the database a query for the profile. Now the application is the client."], ["Putting the result together", "The database's result goes back to the application, and the finished web response to the browser. The browser usually doesn't connect to the database directly."]],
    flow('BROWSER — client', "WEB APPLICATION — a server for the browser", "WEB APPLICATION — a client of the database", "DATABASE — provides the data service"),
    "Can a laptop be a server?", "Yes. If a program on it serves other clients' requests, it is the server in that exchange.",
    "On the board, write two different roles next to the application. Ask how flipping the arrow changes the role. The diagram shows how the requests depend on each other.");

  add('03', "The internet works, but the web doesn't",
    "A problem with one service doesn't mean the whole internet is down.",
    [["Different services", "Email, SSH and the web can share one network, but their servers and protocols differ."], ["A one-site problem", "If only one site won't open, the problem may be with its server or with finding its name."], ["Gathering evidence", "The question \"what works and what doesn't?\" narrows the problem down. Don't draw a final conclusion from one sign."]],
    rows(["OBSERVATION", "WHAT DO WE KNOW?"], ["One site won't open", "It isn't proven that every service is down."], ["The local printer works", "There is a local connection; we don't know about the internet yet."], ["Another site opens", "Web access works at least for that site."]),
    "If the Wi-Fi icon shows, must every site open?", "No. The local connection, the way out to the internet, DNS and the web service each need checking separately.",
    "Give it as an exercise in telling guesses from evidence in diagnosis. This slide prepares questions for the next topics, the gateway and DNS.");

  add('04', "What's inside a home router?",
    "The single box called a \"router\" at home usually combines several jobs.",
    [['Access point', "Connects Wi-Fi devices to the local network. It is a wireless access point."], ['Switch', "Passes frames between devices on one local network over Ethernet."], ['Router', "Picks the path for packets between different IP networks. The internet service provider (ISP) gives the outside connection."]],
    rows(["JOB", "SIMPLE QUESTION"], ['Access point', "How does a wireless device join the LAN?"], ['Switch', "Where does a frame go inside the LAN?"], ['Router', "How does a packet get out to another network?"]),
    "Are an access point and a router the same thing?", "No. They are different jobs. A home device can do both.",
    "Don't confuse the box's appearance with its network role. Use a school network with separate switches and access points as an example.");

  add('05', "DHCP: how are settings obtained?",
    "When a new device joins the network, there is a usual sequence by which it gets its IPv4 settings automatically.",
    [["Discover and offer", "The client looks for a DHCP server. The server offers a configuration it can use."], ["Request and acknowledge", "The client requests the chosen offer; the server confirms. This is usually remembered as DORA."], ['Lease', "The address is given for a set time. The client must renew it; the IP needn't stay the same."]],
    flow("DISCOVER — is there a DHCP server?", "OFFER — here is a configuration offer", "REQUEST — I'd like this offer", "ACK — the settings are confirmed"),
    "Does DHCP turn a site name into an IP?", "No. DHCP gives network settings. DNS finds domain information; DHCP may also give the DNS resolver's address.",
    "This is the usual first exchange for IPv4. When a lease is renewed, the four steps aren't all repeated exactly. The DHCP server often runs on the home router but can be separate.");
  add('05', "Reading four settings together",
    "The IP alone isn't enough. The device must also know the local network's boundary, the way out and the resolver.",
    [['IP + prefix', "192.168.1.25/24 — the device's address and the local network prefix."], ['Default gateway', "192.168.1.1 — the usual next router for leaving to another network."], ['DNS resolver', "The address of the service that domain queries are sent to. At home it may share an IP with the gateway."]],
    code('IP address : 192.168.1.25\nMask       : 255.255.255.0\nGateway    : 192.168.1.1\nDNS        : 192.168.1.1'),
    "If the gateway and the DNS address are the same, is the job the same too?", "No. One device can both forward packets and answer DNS queries.",
    "Cover each line and ask: \"Without this line, what would we not know?\" These are teaching examples, not the real settings of the user's computer.");

  add('06', "IPv4: where do 32 bits come from?",
    "A bit can be 0 or 1. An IPv4 address is made of four 8-bit parts called octets.",
    [["8 bits — 256 combinations", "The smallest value is 00000000 = 0, the largest 11111111 = 255. That's why one part can't be 256."], ['4 × 8 = 32', "Writing 192.168.1.25 shows the binary address in a form that is easy for people to read."], ["What does the dot do?", "The dots separate the four octets. They aren't separate bits of the address."]],
    rows(["DECIMAL", "BINARY / 8 BITS"], ['192', '11000000'], ['168', '10101000'], ['1', '00000001'], ['25', '00011001']),
    "Is 192.168.1.300 a valid IPv4 address?", "No. The last part is bigger than 255. Each octet must be in the range 0–255.",
    "No need to go deep into binary arithmetic. First draw four boxes with eight bits in each. That foundation helps in understanding /24.");
  add('06', "/24: which part belongs to the network?",
    "The prefix length shows how many bits from the left mark the network part. In the /24 example, three whole octets.",
    [["The network part", "For 192.168.1.25/24 the first 24 bits are 192.168.1. The other 8 bits are the host part."], ["Writing it as a mask", "24 ones and 8 zeros: 255.255.255.0. The mask shows the same bit boundary in another form."], ["Examples in one subnet", "192.168.1.25/24 and 192.168.1.90/24 are on one network. 192.168.2.90/24 is on another."]],
    code("192.168.1.25/24\nNETWORK: 192.168.1.0/24\nMASK:    255.255.255.0\n\n192.168.1.90  -> this /24\n192.168.2.90  -> another /24"),
    "Does a /24 address mean there can be 24 computers?", "No. 24 is the number of bits in the network prefix. The host part keeps 8 bits, that is 256 combinations.",
    "In an ordinary /24 subnet the network and broadcast addresses aren't given to hosts; usually 254 host addresses remain. Don't generalise this formula to special cases such as /31.");
  add('06', "Change the prefix and the boundary changes",
    "A subnet isn't split only at the dots. The prefix boundary can also fall inside an octet.",
    [["A /25 example", "32 − 25 = 7 host bits. 2⁷ = 128 address combinations. A /24 splits into two /25s."], ["The first half", "192.168.1.0/25: .0–.127. The usual host addresses are .1–.126."], ["The second half", "192.168.1.128/25: .128–.255. The usual host addresses are .129–.254."]],
    rows(["ADDRESS", "WHICH /25"], ['192.168.1.25', '192.168.1.0/25'], ['192.168.1.90', '192.168.1.0/25'], ['192.168.1.200', '192.168.1.128/25']),
    ".25/25 and .200/25 share the first three octets. Are they in one subnet?", "No. The /25 boundary also takes one bit of the fourth octet into the network part. They belong to two different /25 subnets.",
    "IPv6 uses prefixes too, but has 128-bit addresses and other local mechanisms. Don't carry the IPv4 broadcast rule over to IPv6.");

  add('07', "Which device does NAT give the reply to?",
    "Even if two laptops share one outside IP, the router must be able to tell their connections apart.",
    [["The inner connection", "192.168.1.10:51524 is connecting to a server. The second client has a different address."], ["The translation table", "NAPT/PAT maps the port along with the address. On the outside, connections can be told apart by different ports."], ["The reply comes back", "Using the saved mapping, the router turns the destination back into the inner IP and port."]],
    rows(["INNER ENDPOINT", "OUTSIDE MAPPING / TCP"], ['192.168.1.10:51524', '203.0.113.10:62001'], ['192.168.1.11:51524', '203.0.113.10:62002']),
    "If two clients use the same source port, do their connections get mixed up straight away?", "No. The inner IPs differ, and the router keeps the outside mappings apart too. The table is a simplified view of the process.",
    "Ports come later: for now introduce one as a connection number. 203.0.113.10 is an example reserved for documentation, not a real public internet endpoint.");
  add('07', "Private, public and permission: three questions",
    "The type of address alone doesn't decide whether a service can be reached.",
    [['Private', "A range set aside for inner networks. The same 192.168.1.10 can be used in different homes."], ['Public', "An address used for global routing. Which service listens on it is a separate question."], ['Firewall', "Controls by rules which traffic may pass. NAT's job is translation."]],
    rows(["QUESTION", "CONCEPT"], ["Where is the address used?", 'Private / public'], ["How is the address swapped?", 'NAT'], ["Is the traffic allowed?", 'Firewall']),
    "Are all ports of a server with a public IP open?", "No. A service may not be running, may listen only on some interface, or a firewall may block it.",
    "Write NAT, encryption and the firewall in three separate columns. Ask students to say which problem each one solves.");

  add('08', "Telling apart domain, host and subdomain",
    "api.example.com and admin.example.com look alike, but they can point to different services.",
    [["Parts of a name", "com is the TLD. example.com is the domain in this example. api.example.com is a name under it."], ["One server, many names", "One IP address can host several websites. The number of domains isn't the number of servers."], ["One name, many servers", "One name can resolve to several IPs. This helps spread traffic or keep the service available."]],
    rows(["NAME", "ROLE IN THE EXAMPLE"], ['www.example.com', "The main web pages"], ['api.example.com', "An API for programs"], ['admin.example.com', "An admin interface"]),
    "Does the name of the admin subdomain protect access by itself?", "No. The name points to the service but doesn't replace authentication and permission checks.",
    "api, admin and www are names given by custom, not mandatory standard roles. Don't read the example names as real existing services.");
  add('08', "URL: port, query and fragment",
    "A URL isn't just a domain. The browser and the server use its parts differently.",
    [["Scheme + host + port", "https://example.com:8443 — a request over HTTPS to port 8443 on this host. If no port is written, the scheme's usual port is used."], ["Path + query", "/search?q=network — the resource path and a query parameter sent to it. The application decides what they mean."], ['Fragment', "#results is usually a place or state inside the browser. The fragment isn't added to the HTTP request target."]],
    code('https://example.com:8443/search?q=network#results\n\nscheme   https\nhost     example.com\nport     8443\npath     /search\nquery    q=network\nfragment results'),
    "Does the server get #results in the HTTP request?", "No. The browser doesn't send the fragment in the request target. For this URL the target is usually /search?q=network.",
    "The usual port for https is 443, for http 80. Don't recommend putting secrets in the query: URLs can be kept in history and logs.");

  add('09', "Resolver and authoritative: who knows what?",
    "Not every DNS server does the same job. One side searches; the other answers about its own zone.",
    [["The client asks the resolver", "\"I need the A record for example.com.\" The client usually doesn't walk the hierarchy itself from the top."], ["The resolver searches", "It gets information from its cache or other DNS servers and tries to return a final answer to the client."], ["The authoritative server answers", "It is the authoritative source for the records of the zone it is responsible for. It doesn't store every name on the internet."]],
    rows(["ROLE", "KNOWLEDGE / JOB"], ['Recursive resolver', "Searching and caching for the client"], ['Root / TLD', "A referral to the next zone"], ['Authoritative server', "Its own zone's records"]),
    "Does a root server return the final IP of every site?", "Usually not. It refers to the right TLD servers; the resolver keeps searching.",
    "Mark \"referral\" and \"final record\" in two colours. If the cache holds intermediate information, going back to root may not be needed.");
  add('09', "Cache and TTL: how long do we remember an answer?",
    "Sending the same DNS query to every server each time wastes time and resources. A cache cuts down repeated work.",
    [["A record is received", "For example, the resolver got an A record with a TTL of 300 seconds. It may reuse it for a while."], ["Time passes", "After 120 seconds, about 180 seconds of validity usually remain. The TTL doesn't restart with every use."], ["Renewal", "When it expires, new DNS data is normally requested. Different caches may see an update at different times."]],
    rows(["TIME", "CACHE STATE"], ['0 s', 'TTL = 300 s'], ['120 s', "About 180 s left"], ['300 s', "Usually needs refreshing"]),
    "If a domain's IP changes, does every client see the new one at once?", "Not necessarily. A client or resolver whose old record is still valid in its cache may keep using it.",
    "TTL here is a DNS record's cache time. The TTL in an IP packet does a different job. Some resolvers can also serve a stale record for a while; here we teach the ordinary case.");
  add('09', "The DNS answer has arrived. What happens next?",
    "Finding the name and getting the site's content are two separate exchanges.",
    [["The first exchange", "The browser or OS gets a matching address for example.com through the resolver."], ["The second exchange", "The client connects to the web service at the chosen IP. The HTTP request travels over that connection."], ["An important distinction", "A DNS server is usually not a middleman that passes the web page's content to the client."]],
    code("1. BROWSER -> RESOLVER\n   IP for example.com?\n   <- 203.0.113.10\n\n2. BROWSER -> 203.0.113.10:443\n   TLS + HTTP request\n   <- HTTP response"),
    "DNS worked. Does that prove the web server works too?", "No. Only the address was found. There may be a problem with routing, the transport connection, TLS or the application.",
    "Draw DNS as a side branch of the main client–server line. The IP example is reserved for documentation only.");

  add('10', "Which DNS record for which job?",
    "You ask DNS for a specific record type. A web IP, email routing and zone servers aren't the same information.",
    [["A web address", "A gives IPv4, AAAA gives IPv6. A CNAME points to another name, and that name's record may also be needed."], ['Email', "MX names the servers that receive email. It doesn't set a web page's path."], ["Zone and text", "NS gives the DNS servers, TXT various text values. A TXT record isn't a program that runs."]],
    rows(["NEED", 'RECORD'], ["Connecting over IPv4", 'A'], ["Connecting over IPv6", 'AAAA'], ["An alias for a name", 'CNAME'], ["Email server", 'MX'], ["Looking up a name from an IP", 'PTR']),
    "Should a CNAME's value be 203.0.113.10?", "No. A CNAME points to another domain name. An IPv4 value belongs in an A record.",
    "State the need before making them memorise record types. Let students pick the matching type, then explain why not another.");

  add('11', "A local address or a remote one?",
    "The device decides whom to hand a packet to through the routing table. In the usual home example we tell two paths apart.",
    [["A local destination", "Sending from 192.168.1.25/24 to 192.168.1.90 goes over this local network."], ["A remote destination", "203.0.113.10 isn't inside the local /24. Without a more specific route, the packet goes to the default gateway."], ["The gateway isn't a new address", "The gateway is the next step. The packet's final destination IP stays the server's; NAT is a separate case."]],
    rows(['DESTINATION', "NEXT STEP"], ['192.168.1.90', "The local interface; this host's MAC"], ['203.0.113.10', "The 192.168.1.1 gateway; the gateway's MAC"]),
    "When sending to a remote server, does ARP find the server's MAC?", "No. On the local link, the gateway's MAC address is needed to send to the next router.",
    "Link this back to the ARP topic. The routing table may hold a more specific path; the default route is used only when no more specific route matches.");
  add('11', "Routing: the most specific matching route",
    "If several routes match one IP, the router usually picks the one with the longest prefix.",
    [["A wide route", "0.0.0.0/0 matches every IPv4 destination. It is the most general option."], ["A narrow route", "10.0.0.0/8 matches only that large address range. /16 is even more specific."], ["Choice", "If /0, /8 and 10.20.0.0/16 all match 10.20.5.8, /16 is chosen."]],
    rows(['DESTINATION PREFIX', 'NEXT HOP'], ['10.20.0.0/16', "Router B ← chosen in this example"], ['10.0.0.0/8', 'Router A'], ['0.0.0.0/0', 'ISP gateway']),
    "Does the /16 in the table match 10.30.5.8?", "No. It isn't inside 10.20.0.0/16. In this table, 10.0.0.0/8 is the longest matching prefix.",
    "Don't read prefix length as speed or router distance. Choosing between routes with the same prefix involves other routing criteria too.");

  add('12', "Packets and frames: which wrapper changes?",
    "The router opens the frame that came from the local link, checks the IP packet and prepares a new wrapper for the next link.",
    [["The link wrapper", "The Ethernet source and destination MAC addresses belong to the sender and the next receiver on this very link."], ["The IP layer", "In ordinary routing the source and destination IPs stay the same. The IPv4 TTL drops; with NAT the address may change too."], ["The application message", "One HTTP message can travel in several segments or packets. Message boundaries aren't packet boundaries."]],
    flow('LINK 1: client MAC → gateway MAC', "ROUTER: the frame is opened and the IP route is chosen", "LINK 2: a new link wrapper", "FINAL HOST: the layers are opened and the data goes to the application"),
    "Does one Ethernet frame travel unchanged across the whole internet?", "No. The links between routers use a new link wrapper. Not every link even has to be Ethernet.",
    "In the envelope analogy, swap the outer wrapper and keep the IP packet inside. Then say that the TTL and NAT change some of the packet's fields too.");

  add('13', "ARP cache: do you have to ask every time?",
    "A device can keep the IP–MAC mappings it found recently for a while.",
    [["The cache is checked", "If there is a valid mapping for the gateway, it can be used."], ["No mapping", "The client sends an ARP request on the local IPv4 link and gets the MAC from the reply."], ["A mapping isn't permanent", "A device may be replaced or a cache entry may grow stale. The OS refreshes it when needed."]],
    rows(['IPv4', "MAC / TEACHING EXAMPLE"], ['192.168.1.1', '02:00:00:00:01:01'], ['192.168.1.90', '02:00:00:00:01:5A']),
    "Do the DNS cache and the ARP cache store the same thing?", "No. DNS stores records for names; the ARP cache stores local IPv4–MAC mappings.",
    "IPv6 doesn't use ARP; it uses Neighbor Discovery. It helps to show DNS, ARP and the routing table as three separate lists.");

  add('14', "One request seen in four layers",
    "The layers don't repeat each other's jobs. Each answers a different question.",
    [["Application and transport", "HTTP expresses what was asked for. TCP works with ports, order and the byte stream."], ["Internet and link", "IP handles the destination across networks; the link handles passing it to the nearby neighbour."], ["On the receiving side", "Data is handed up in the order link → IP → transport → application."]],
    rows(["LAYER", "QUESTION"], ['HTTP / Application', "Which resource is needed?"], ['TCP / Transport', "Which endpoints and what byte stream?"], ['IP / Internet', "Which IP destination?"], ['Ethernet / Link', "To which MAC on this link?"]),
    "Does a router choose a packet's next hop from the HTTP path?", "Not in ordinary IP routing. The router chooses the path from routing information that matches the destination IP.",
    "This example doesn't show HTTP's TLS protection separately. The layers of the TCP/IP model are a way to explain responsibilities, not four strict modules inside a program.");

  add('15', "TCP: what happens to lost data?",
    "TCP gives the application an ordered byte stream. To do so it uses sequence numbers, acknowledgements and retransmission.",
    [['Sequence', "Marks where the bytes sent belong in the stream. The receiver puts arriving pieces in order."], ['ACK', "An acknowledgement of received data comes back. Unacknowledged data is resent if needed."], ["The limits of the guarantee", "If the connection breaks completely, TCP works no miracles. The application may see a timeout or a connection error."]],
    flow("DATA 1 → arrived", "DATA 2 → lost", "DATA 3 → arrived earlier", "TCP → the missing data is resent", "APPLICATION → gets an ordered byte stream"),
    "If packets arrive out of order, does TCP give them to the application in that order?", "No. TCP puts the byte stream in order. Missing bytes may hold back the delivery of later data to the application.",
    "DATA 1/2/3 are teaching pieces: real TCP sequence numbers count bytes. TCP doesn't preserve message boundaries.");
  add('15', "UDP: fewer mechanisms, different needs",
    "UDP sends datagrams. UDP itself doesn't manage delivery, retransmission and order the way TCP does.",
    [["An independent datagram", "Each send is a separate transport unit. No three-step connection, as in TCP, is needed first."], ["The application's choice", "The application may ask for lost data again, or decide that late data is no longer needed."], ["A real-time example", "In live audio, a piece that arrives very late is of little use. But that doesn't mean every real-time program uses only UDP."]],
    rows(["STATE", "WHAT THE APPLICATION MIGHT DECIDE"], ["A DNS reply didn't arrive", "Send the query again"], ["An audio piece is late", "Drop it and play the next piece"], ["Reliable transport is needed", "Build an extra protocol on top of UDP"]),
    "Does UDP mean \"always faster and better\"?", "No. It depends on the network and on what the application needs. Fewer transport mechanisms aren't an advantage for every job.",
    "Don't rank TCP and UDP as good and bad. Compare them by how the application treats order, delay and loss.");
  add('15', "HTTP/3: the web can use UDP too",
    "The rule \"the web always uses TCP\" isn't enough. Different HTTP versions use different transports.",
    [["HTTP/1.1 and HTTP/2", "A usual HTTPS connection runs over TLS on top of TCP. The lesson's main handshake diagram belongs to this path."], ['HTTP/3', "Runs over QUIC. QUIC provides transport and protection mechanisms on top of UDP."], ["It isn't limited to UDP", "QUIC adds reliability and stream control on top of UDP. HTTP/3 doesn't have to deliver data out of order."]],
    rows(["WEB VARIANT", "SIMPLIFIED LAYERS"], ['HTTPS / HTTP/1.1, HTTP/2', 'HTTP → TLS → TCP → IP'], ['HTTP/3', "HTTP → QUIC (with TLS 1.3) → UDP → IP"]),
    "If UDP gives no guarantee, how does HTTP/3 stay reliable?", "The needed reliability mechanisms are implemented in QUIC. UDP stays the carrier underneath.",
    "This shows an extra difference; there's no need to open every QUIC detail in this lesson. In the later TCP/TLS scenarios, keep reminding them which variant is shown.");

  add('16', "If the IP is a home address, what is a port?",
    "One server can offer web, SSH and other services at the same time. The port tells them apart inside the transport.",
    [["IP: to which host?", "203.0.113.10 is the example server's address. The IP alone doesn't fully say which service is needed."], ["Port: to which service?", "TCP 443 is usually used for HTTPS and TCP 22 for SSH. A service can also be set up on another port."], ["The listening program", "The OS directs arriving transport data to the matching socket. If no program listens on the port, the service doesn't answer."]],
    rows(['ENDPOINT / TCP', "USUAL SERVICE"], ['203.0.113.10:443', 'HTTPS'], ['203.0.113.10:22', 'SSH'], ['203.0.113.10:8080', "May be another configured web service"]),
    "If we see port 443, are all the site's security requirements met?", "No. A port number is no proof of a service or of security. The protocol and the application's behaviour are checked separately.",
    "The house/room analogy is for explaining; a port isn't a physical door. TCP 53 and UDP 53 belong to separate transport name spaces.");
  add('16', "How do we tell a socket and a connection apart?",
    "A client can open many connections to one server. Each TCP connection has an IP and port on both sides.",
    [["The client port", "The OS usually picks a temporary source port. In the example, 51524 and 51525 are two connections."], ["The server port", "Both can go to the same server's port 443. Their source values tell them apart."], ['Socket', "A program uses a socket to communicate through the OS. An endpoint is the address of one side of the connection; a socket is a software abstraction."]],
    rows(['SOURCE / TCP', 'DESTINATION / TCP'], ['192.168.1.25:51524', '203.0.113.10:443'], ['192.168.1.25:51525', '203.0.113.10:443']),
    "The server port is 443 in both connections. Does that mean it's one connection?", "No. The source ports differ. In TCP, the source IP/port and destination IP/port pairs tell connections apart.",
    "One browser tab doesn't always equal one TCP connection. The browser may reuse connections or open several. Link this to the NAT table topic.");

  add('17', "Static files and dynamic responses",
    "Sometimes the server gives a ready file; sometimes it computes the response from the request.",
    [["A static resource", "For example, logo.svg or style.css sits ready on the server. Returning it needn't involve the database every time."], ["A dynamic resource", "The /profile response may depend on which user is logged in. The application checks identity and permission."], ["Both on one page", "A profile page may load static CSS, JS and images along with dynamic JSON."]],
    rows(['REQUEST', "SIMPLIFIED PATH"], ['GET /logo.svg', "Web server → a ready file"], ['GET /profile', "Application → permission → the DB if needed"], ['GET /style.css', "Cache or a static file"]),
    "Does every request have to go to the database?", "No. It can also end with a ready file, the cache or a computed response.",
    "Dynamic doesn't mean animated. Here it means the response is built from the request or the state.");
  add('17', "Why does a reverse proxy stand in front?",
    "Several backend programs can work behind one entry point for the client.",
    [["Receiving", "The reverse proxy receives the outside request. It may be the point where the TLS connection ends."], ["Routing", "An /api request may go to the API backend, and other paths to the web backend."], ["Splitting the jobs", "The proxy can spread traffic. Checking a user's permission to data may still be the application's job."]],
    rows(["THE REQUEST AT THE PROXY", "ROUTING OPTION"], ['/api/products', 'API backend'], ['/', 'Web backend'], ['/login', 'Web backend']),
    "With a reverse proxy, do we remove the backend's permission checks?", "No. Which user may reach which resource must be checked reliably on the server side.",
    "The last two lines are routing options, not calls in sequence. HTTPS from the client to the proxy doesn't automatically mean the proxy–backend link is encrypted too.");

  add('18', "Reading an HTTP request line by line",
    "This is an HTTP/1.1 example. The first line states the action and the resource; the following lines add metadata.",
    [['Request line', "GET is the fetch action. /products?limit=2 is the target. HTTP/1.1 is the message format version."], ["Headers", "Host says which host is addressed. Accept says which response format the client accepts."], ["The empty line and the body", "The empty line ends the header part. This GET example has no body; other requests may."]],
    code('GET /products?limit=2 HTTP/1.1\nHost: example.com\nAccept: application/json\n\n'),
    "Does limit=2 belong to a header?", "No. It is a query parameter in the request target. The application decides how it is used.",
    "Use three colours for the request line, the headers and the body. HTTP/2 and HTTP/3 don't send this text format on the wire, but semantics such as the method and headers stay.");
  add('18', "An HTTP response: status and content",
    "A server's response expresses \"what happened?\" and \"what data came?\" separately.",
    [['Status line', "200 OK says the request succeeded. It doesn't say what type the content is."], ['Content-Type', "application/json says the body is JSON. HTML is usually text/html."], ['Body', "The response itself. In the example a JSON object came back. Some responses have no body."]],
    code('HTTP/1.1 200 OK\nContent-Type: application/json\nContent-Length: 11\n\n{"count":2}'),
    "Does a 200 OK mean the body must be HTML?", "No. The status means success. The format is given by Content-Type and the body.",
    "The example's ASCII body is 11 bytes; the Content-Length shown matches. Add a newline to the body and the byte count changes too.");

  add('19', "Linking methods to user actions",
    "Methods carry semantics agreed with the server. The server must implement them correctly.",
    [["Reading", "GET /products — get the list. Reading data usually shouldn't be an action that changes the user's state."], ["Creating and updating", "POST /orders — create an order; PATCH /profile — an example of changing some fields of a profile."], ["Permission", "A client being able to send DELETE doesn't mean it has the right to delete. The server checks the user's and the resource's permissions."]],
    rows(["PURPOSE", "EXAMPLE"], ["Viewing products", 'GET /products'], ["Creating an order", 'POST /orders'], ["Changing the profile name", 'PATCH /profile'], ["Cancelling one's own order", "DELETE /orders/42 — depending on the API's rules"]),
    "If we use POST, is the data sent encrypted?", "The method itself doesn't encrypt. Protecting the connection needs HTTPS/TLS, and the server checks input and permission.",
    "Give it as an example of API design. Each endpoint's real semantics are set by that service. When DELETE is sent again the response code may change; idempotence doesn't mean the same response.");

  add('20', "Narrowing an error down by its status",
    "A status code shows the class of the problem, but on its own it doesn't explain the full cause.",
    [["401 and 403", "401: authentication is needed or invalid. 403: the server understood the request but refused to carry it out."], ['404', "The requested resource wasn't found, or its existence isn't being revealed. It doesn't mean the internet is down."], ["500 and 503", "500 is a general internal error on the server. 503 means the service is temporarily unavailable, for example under load or maintenance."]],
    rows(["SITUATION", "POSSIBLE STATUS"], ["The session is invalid", '401'], ["Access to the resource was refused", '403'], ["The path doesn't exist", '404'], ["An internal application error", '500']),
    "If we got a 404, was there no HTTP response at all?", "The opposite: an HTTP response came, showing the 404 status. The server or a proxy on the way may have returned it.",
    "When drawing conclusions from a status, use the word \"possible\". The exact cause may need the response details and the server logs.");

  add('21', "Where is the cookie, where is the session?",
    "In the server-side session model, the browser usually carries not the session itself but an identifier for finding it.",
    [['Login', "The server checks the entered data and creates a session. The session ID must be hard to guess."], ["The cookie in the browser", "The session ID is given to the browser through the Set-Cookie response header. A Cookie is added to the next matching request."], ["The state on the server", "The server finds the user the ID belongs to. It checks the session's lifetime and whether it was revoked."]],
    rows(["IN THE BROWSER", "ON THE SERVER"], ['Cookie: sid=demo123', 'demo123 → user 42'], ["The sid is sent with the next request", "The session and permission are checked"], ["The cookie may be deleted", "The session must be revoked too"]),
    "Should the user's password be stored in a cookie?", "No. In this model the browser stores the session identifier. The sample ID is for teaching; a real ID must be random enough.",
    "Draw the cookie and the session as two boxes. Say that logout shouldn't stop at deleting the browser cookie: the matching server state must be revoked too.");
  add('21', "What do cookie attributes control?",
    "Cookie security doesn't depend on one setting. The attributes do different jobs.",
    [['Secure', "Usually limits the cookie to being sent over a protected connection such as HTTPS."], ['HttpOnly', "Stops JavaScript from reading this cookie through document.cookie. It doesn't remove every consequence of XSS."], ['SameSite', "Controls whether the cookie is sent with requests coming from another site. The right value is chosen by the user flow."]],
    code('Set-Cookie: sid=demo123;\n  Path=/;\n  Secure;\n  HttpOnly;\n  SameSite=Lax'),
    "With HttpOnly, does the browser not send the cookie to the server at all?", "It does: the cookie is used in the matching requests. HttpOnly mainly affects whether client JavaScript can read it.",
    "It's split over several lines for readability; in practice it's one Set-Cookie header value. The attributes don't replace the application's permission and input checks.");

  add('22', "What does a TLS certificate prove?",
    "The browser doesn't just encrypt: it also checks who it is talking to.",
    [["Domain match", "The name in the certificate must match the requested host. Another domain's certificate isn't enough."], ["Trust and validity", "The browser checks the certificate chain and validity period. A trusted chain helps verify the identity in the certificate."], ["Key agreement", "During the handshake the sides derive the channel keys. The server shows it holds the matching private key."]],
    flow('HOST: example.com', "CERTIFICATE: domain + public key", "CHECK: name, chain of trust, validity", "TLS KEYS: a protected channel"),
    "Does having a certificate guarantee the site's owner is honest?", "No. TLS serves identification and protection in transport. It doesn't vouch for the site's business or application logic.",
    "Don't explain the public key and the session key as one thing. This diagram shows the general jobs; handshake details differ by TLS version.");
  add('22', "What does HTTPS hide, and what doesn't it solve?",
    "HTTPS protects the content of the HTTP message in transport. The client and the server that ends TLS can still see the content.",
    [["The protected part", "The HTTP path, headers and body are encrypted in the TLS channel. An ordinary observer on the way can't read them as plain text."], ["What can still be observed", "Metadata such as IP addresses, traffic volume and timing may be visible. Whether the domain stays hidden also depends on DNS and TLS settings."], ["An application matter", "HTTPS itself doesn't fix wrong permission checks, handling of harmful input or leaky logs."]],
    rows(["QUESTION", "WHERE IS THE PROTECTION?"], ["The HTTP body must not be read on the way", 'TLS'], ["Another user's profile must not open", "Access control on the server"], ["A secret value must not end up in the logs", "The application and logging policy"]),
    "If a password is sent over HTTPS, can't the server see it either?", "The server opens the TLS and processes the request. HTTPS protects the journey; processing and storage at the endpoint are a separate matter.",
    "Avoid the phrase \"HTTPS hides everything\". Keep certificate checks and web application security as separate questions.");

  add('23', "One page, many requests",
    "The HTML may be just the start of the page. Its links make the browser request other resources.",
    [["The first HTML", "The browser reads the HTML and sees references to CSS, JavaScript and images."], ["Extra resources", "Each may cause a separate HTTP request. With a cache, no network request may be needed."], ["Work at the same time", "The browser does some loading and parsing in parallel; it isn't all one long queue."]],
    rows(["RESOURCE", "JOB"], ['/index.html', "The page structure"], ['/style.css', "Styles"], ['/app.js', "The program's behaviour"], ['/logo.svg', "Image"], ['/api/profile', "More data if needed"]),
    "The HTML arrived. Can we say all the images and scripts arrived too?", "No. They may load separately, come from the cache or fail.",
    "Show that one navigation produces several rows in the DevTools Network panel. The examples in this local presentation make no real API calls.");
  add('23', "From HTML to pixels on the screen",
    "The browser doesn't just turn the text it receives into a picture. It works out the structure and styles and draws the view.",
    [["The DOM and styles", "The HTML becomes a tree of elements. CSS rules decide how each element looks."], ['Layout', "The size and position of elements are worked out. For example, how wide a heading can be."], ["Paint and compositing", "The view is drawn and the layers combined. If JavaScript changes the DOM or styles, some of the work may be redone."]],
    flow('HTML → DOM', "CSS → computing styles", "LAYOUT → size and position", "PAINT / COMPOSITE → the result on screen"),
    "Can the DOM change after the page loads?", "Yes. JavaScript can add new elements or update text or styles; the browser recalculates the affected view.",
    "Don't equate the DOM with the HTML file: the DOM is the browser's current structure of objects. A real browser performs rendering with optimisations.");

  add('24', "The first visit and later visits",
    "Every stage needn't repeat from zero each time a site opens.",
    [["Reusing DNS", "With a valid cached answer, no long search for the name is needed."], ["Reusing connections", "A new request can go over an existing matching connection. Not every resource needs a new TCP handshake."], ["The content cache", "If a stored resource is still valid, it is used. Sometimes a conditional request asks the server whether it's fresh."]],
    rows(["STAGE", "CHANCE TO REUSE"], ['DNS', "A cache of valid records"], ['Transport', "An existing matching connection"], ["An HTTP resource", "The cached copy or revalidation"]),
    "Is the second visit always faster?", "There's no guarantee. The cache may expire, the resource may change or the network may get worse. Reuse only creates the chance.",
    "DNS cache, HTTP cache and connection reuse are three different mechanisms. Don't merge them into one vague idea of \"the browser remembered\".");
  add('24', "The site didn't open: how far did we get?",
    "For diagnosis, instead of guessing about the whole system, we find the last stage that succeeded.",
    [["Address and connection", "Was the name found? Was there a transport connection to the server? These are two different questions."], ["TLS and HTTP", "Did the certificate check pass? Did an HTTP status come? If a status came, there is at least an HTTP-level response."], ["Inside the page", "The HTML came, but images or data are missing? The problem may be in an extra resource or in the browser-side code."]],
    rows(["SIGN", "NEXT CHECK"], ["The name didn't resolve", "DNS and the local connection"], ["Connection timeout", "The path, the firewall, whether the service is up"], ["Certificate error", "Host, validity, trust"], ['HTTP 500', "Server/application details"], ["The page is there, the image isn't", "The image request and its path"]),
    "If we see a timeout, can we say for sure the server is off?", "No. It could be the network path, a filter, the load or something else. Signs narrow the cause down; on their own they prove nothing.",
    "Practice: have them write three guesses and one piece of evidence to check each. Use your own or an authorised test environment.");

  add('25', "Authentication and authorization",
    "\"Who logged in?\" and \"What may they do?\" are two separate checks.",
    [['Authentication', "Establishing who the user is, for example through a login or an existing session."], ['Authorization', "Checking that this user may do this very action on this very resource."], ["A decision on every request", "User 42 being logged in doesn't mean they may see user 43's data."]],
    rows(['REQUEST', "THE SERVER'S QUESTION"], ['GET /profile/42', "Who sent it?"], ['GET /profile/43', "Do they have permission for this profile?"], ['DELETE /orders/7', "May they delete this order?"]),
    "After a successful login, is access to every endpoint granted?", "No. For each action the server checks rules such as the relevant permissions and ownership of the resource.",
    "Discuss it through two imaginary users. Show that hiding a button in the frontend doesn't replace authorization on the server.");
  add('25', "Do we trust data that came from the client?",
    "The browser interface is a convenience for the user. The server must check the values it receives independently.",
    [["Format and limits", "Is the quantity a number, not negative, within the allowed range? Are the required fields there?"], ["The business rule", "A product's price mustn't be taken blindly from what the client sent. The server works it out from a trusted source."], ["Safe handling", "Database queries are given parameters; output is encoded to suit the context it is used in."]],
    rows(["CAME FROM THE CLIENT", "THE SERVER'S DECISION"], ['quantity = -5', "Validation: is it accepted?"], ['price = 1', "Take the price from a trusted source"], ['userId = 43', "Check the session user's permission"]),
    "If the frontend checks, is a backend check unnecessary?", "No. The client can be modified, or the request sent from another program. The server must apply its own rules independently.",
    "Validation, parameterised database queries and context-aware output encoding are different jobs. Don't replace them with one phrase like \"sanitise the input\".");

  return units;
}

function expandLessons(baseSlides) {
  const units = detailedLessons();
  return baseSlides.flatMap(base => {
    const children = units.filter(unit => unit.topic === base.n);
    return [base, ...children.map((unit, i) => ({
      n:`${base.n}.${i+1}`, topic:base.n, title:unit.title, category:base.category,
      tag:`In detail ${i+1} / ${children.length}`,
      foot:`${base.n} · ${base.title} · Explain first, then open the answer.`,
      notes:unit.note, searchText:[unit.lead, ...unit.points.flat(), unit.question, unit.answer].join(' '),
      render:() => layout(
        heading(esc(unit.title), esc(unit.lead)) + `<div class="detail-points">${unit.points.map((p,j)=>point(String(j+1).padStart(2,'0'),esc(p[0]),esc(p[1]))).join('')}</div>`,
        panel("LEARNING BY EXAMPLE", renderLessonExample(unit.example), "WATCH →") +
        `<div class="lesson-check"><span class="eyebrow">CHECK YOURSELF</span><p>${esc(unit.question)}</p><details><summary>Answer and explanation</summary><p>${esc(unit.answer)}</p></details></div>`
      )
    }))];
  });
}

function renderLessonExample(example) {
  if (example.kind === 'table') return `<div class="detail-table">${table(example.heads.map(esc), example.items.map(row=>row.map(esc)))}</div>`;
  if (example.kind === 'code') return `<pre class="detail-code">${esc(example.text)}</pre>`;
  return `<ol class="detail-flow">${example.items.map(item=>`<li>${esc(item)}</li>`).join('')}</ol>`;
}
