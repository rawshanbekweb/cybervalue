'use strict';

// Each diagram starts with a question and advances only at the teacher's pace.
const foundationFlows = {
  '01': [
    [['CLIENT', 'SERVER'], "The client asks for a service. The server provides it. First draw only these two roles on the board."],
    [['CLIENT', 'IP → SERVER'], "How do we find the server? An IP is needed for addressing and routing on the network."],
    [['CLIENT', 'example.com', 'SERVER'], "How does a person remember an IP? We use a domain name that's easy for people."],
    [['example.com', 'DNS LOOKUP', "IP address"], "How do we find a domain's IP address? We ask DNS. It is a separate name-resolution process."]
  ],
  '02': [
    [['CLIENT', 'request →', 'SERVER'], "The browser asks for a page or data: this is a request."],
    [['CLIENT', '← response', 'SERVER'], "The server returns the result: this is a response."],
    [['WEB APP (client)', 'request →', 'DATABASE (server)'], "A web application can be a server to the browser and a client when it calls the database."]
  ],
  '05': [
    [["DEVICE", 'Wi-Fi / Ethernet', "HOME NETWORK"], "The device first joins the local network. On mobile internet the connection goes through the operator's network."],
    [["DEVICE", 'DHCP', "IP + settings"], "DHCP can automatically give settings such as an IPv4 address, subnet mask, default gateway and DNS resolver."],
    [["DEVICE", 'DEFAULT GATEWAY', "ANOTHER NETWORK"], "When sending a packet to a remote address, the device checks its routing table; on a usual home network the next step is the router."]
  ],
  '09': [
    [['CLIENT', 'RECURSIVE RESOLVER'], "The client sends a query for example.com. If the resolver has a valid cached answer, it can return it at once."],
    [['RESOLVER', 'ROOT', ".com servers"], "If the cache lacks the needed data, the resolver gets a referral to the .com zone from a root server."],
    [['RESOLVER', '.com TLD', 'example.com NS'], "The TLD server refers to the domain's authoritative servers."],
    [['RESOLVER', 'AUTHORITATIVE', "DNS ANSWER"], "The authoritative server answers with the records of the zone it is responsible for."],
    [['RESOLVER / CACHE', 'CLIENT', "IP ADDRESS"], "The resolver returns the answer to the client. The TTL says how long the record may be used from the cache."]
  ],
  '12': [
    [['APPLICATION DATA'], "The application message: for example, an HTTP request."],
    [['TCP HEADER', 'APPLICATION DATA'], "The transport layer: a TCP segment or a UDP datagram. The header holds control data such as ports."],
    [['IP HEADER', 'TRANSPORT + DATA'], "The internet layer: the IP packet. The header carries data such as the source and destination IPs."],
    [['LINK HEADER', 'IP PACKET', 'LINK TRAILER'], "The link layer: for example, an Ethernet frame. The IP packet travels over the local link in this wrapper."]
  ],
  '13': [
    [['CLIENT', "Who has 192.168.1.1?", "LOCAL NETWORK"], "An ARP request is broadcast on the local network. To send to a remote server, the gateway's MAC address is usually needed."],
    [['GATEWAY', 'ARP REPLY', 'CLIENT'], "The 192.168.1.1 interface gives its MAC address in the reply."],
    [['CLIENT / ARP CACHE', 'FRAME →', 'GATEWAY MAC'], "The client stores the result for a while and sends the frame to the gateway. The destination in the IP packet stays the remote server's address."]
  ],
  '15': [
    [['CLIENT', 'SYN →', 'SERVER'], "1. The client sends SYN to start a TCP connection."],
    [['CLIENT', '← SYN-ACK', 'SERVER'], "2. The server replies with SYN-ACK."],
    [['CLIENT', 'ACK →', 'SERVER'], "3. The client sends ACK. The usual three-way handshake is complete."]
  ]
};

function foundationDiagram(n, label) {
  return panel(label, `<div class="foundation-diagram" id="foundationDiagram"></div><p class="board-description" id="foundationDescription" aria-live="polite"></p><div class="step-controls"><button class="small-button" data-action="step-back" aria-label="Previous step">←</button><button class="small-button" data-action="step-next">Next step →</button><button class="small-button" data-action="step-reset" aria-label="Show from the start">↺</button><span class="step-text" id="stepCounter">01 /${foundationFlows[n].length}</span></div>`, "STEP BY STEP");
}

function updateFoundationStep(n, index) {
  const [nodes, description] = foundationFlows[n][index];
  document.getElementById('foundationDiagram').innerHTML = nodes.map((node, i) => `${i && !['02','15'].includes(n) ? '<span class="board-arrow" aria-hidden="true">→</span>' : ''}<span class="board-node">${esc(node)}</span>`).join('');
  document.getElementById('foundationDescription').textContent = description;
}

function foundationSlides() {
  const ask = text => callout("NEXT QUESTION", text);
  const route = nodes => `<div class="route-diagram">${nodes.map((node, i) => `${i ? '<span class="board-arrow" aria-hidden="true">↓</span>' : ''}<div class="route-node">${node}</div>`).join('')}</div>`;
  return [
    {
      n:'01', title:"The lesson's main idea", category:"GETTING STARTED", tag:"From a question to a concept",
      foot:"The goal isn't memorising terms but understanding the internet as one system.",
      notes:"First draw only CLIENT → SERVER on the board. \"How do we find the server?\" → IP. \"How does a person remember an IP?\" → domain. \"How do we find a domain's IP address?\" → DNS. Use the button to move from one question to the next. Don't draw DNS as a middleman every content request passes through.",
      render:() => layout(heading("One line.<br><span class=\"accent\">The whole system.</span>","Each new concept comes from the answer to the previous question.") + `<div class="mini-list">${point('01',"Watch","What happens between the client and the server?")}${point('02',"Ask a question","How do we find the server and how do we talk to it?")}${point('03',"Extend the diagram","Show the new concept's job in the whole system.")}</div>`, foundationDiagram('01',"THE FIRST LINE ON THE BOARD"))
    },
    {
      n:'02', title:"Client and server", category:"NETWORK BASICS", tag:'Request / Response',
      foot:"Client and server are roles in a communication.",
      notes:"A client asks another system for a service, data or an action. The server provides it. A browser is usually a client. A server can be a physical computer, a virtual machine or a system in cloud infrastructure. One device or program plays different roles in different exchanges.",
      render:() => layout(heading("Who asks?<br><span class=\"accent\">Who answers?</span>","When you open a site in a browser, the browser asks a server for a page or data.") + `<div class="mini-list">${point('C','Client',"The side asking for a service or data.")}${point('S','Server',"The system providing services or data to clients.")}</div>` + callout("AN IMPORTANT DIFFERENCE","One device can be a client in one exchange and a server in another."), foundationDiagram('02',"TWO-WAY COMMUNICATION"))
    },
    {
      n:'03', title:"The internet and the web are not the same", category:"NETWORK BASICS", tag:"Infrastructure and service",
      foot:"The web is one of the services that run on the internet.",
      notes:"The internet is a global system of interconnected networks and devices. WWW is the World Wide Web. Email, DNS and SSH use this infrastructure too. The line between a website and a web application isn't strict: a site can be an interactive web program.",
      render:() => layout(heading("The internet is a network.<br><span class=\"accent\">The web is a service.</span>","Just as roads serve different kinds of transport, the internet carries different services.") + table(["TERM","SIMPLE MEANING"],[['Internet',"Global internetwork infrastructure."],['WWW',"World Wide Web — a system of web resources."],['Website',"A set of web pages and resources."],['Web application',"A web program with interactive features."]]), panel("SERVICES INSIDE THE INTERNET",`<div class="internet-cloud"><div class="internet-title">${icon('globe')}<strong>INTERNET</strong></div><div class="service-grid">${['WWW / WEB','EMAIL','DNS','SSH'].map(x=>`<div class="route-node">${x}</div>`).join('')}</div><p class="art-caption">One infrastructure. Different services.</p></div>`) + ask("A small piece of this global system: how is a home network built?"))
    },
    {
      n:'04', title:"Network, LAN and WAN", category:"NETWORK BASICS", tag:"From local to global",
      foot:"A network is a system of devices and connections linked to exchange data.",
      notes:"LAN — Local Area Network: a home, office or lab. WAN — Wide Area Network: a network over a large geographic area. A home router often combines the jobs of a router, an Ethernet switch and a Wi-Fi access point. This diagram is simplified; the internet isn't just a synonym for WAN.",
      render:() => layout(heading("First inside the home.<br><span class=\"accent\">Then the world.</span>","A network links devices so they can exchange data.") + table(["TYPE","FULL NAME","EXAMPLE"],[['LAN','Local Area Network',"Home, office, lab."],['WAN','Wide Area Network',"A network over a wide area."]]) + ask("How does a phone or laptop join this network?"), panel("HOME NETWORK / LAN",`<div class="device-branch"><span>PHONE</span><span>LAPTOP</span><span>PC</span></div>${route(["HOME ROUTER",'ISP / INTERNET'])}<p class="art-caption">Devices → local network → router → outside network.</p>`))
    },
    {
      n:'05', title:"How does a device get onto the internet?", category:"NETWORK BASICS", tag:"Connection and settings",
      foot:"Having a Wi-Fi connection doesn't guarantee access to the internet.",
      notes:"Wi-Fi is a wireless local connection; Ethernet is a wired local network technology. A mobile network is another way onto the internet. \"Wireless Fidelity\" is often quoted for Wi-Fi, but don't make students memorise it as the protocol's official expansion; explain its job instead. DHCP gives settings automatically; static setup is possible too. The default gateway gives the next step to other networks.",
      render:() => layout(heading("Connection.<br><span class=\"accent\">Settings. Route.</span>","A home router joins devices together and gives the way out to the outside network.") + table(["TERM","ITS JOB"],[['Wi-Fi',"A wireless local network connection."],['Ethernet',"A wired local network technology."],['DHCP',"Dynamic Host Configuration Protocol — gives the IP and other settings automatically."],['Default gateway',"The next forwarder when leaving for other networks."]]), foundationDiagram('05',"FROM CONNECTION TO THE INTERNET"))
    },
    {
      n:'06', title:"IP address", category:"ADDRESSING", tag:'IPv4 / IPv6 / Prefix',
      foot:"IP — Internet Protocol. Addressing and routing packets between networks.",
      notes:"IPv4 is 32 bits: four 8-bit parts, each 0–255. /24 means the first 24 bits are the prefix; in this example the other 8 bits are the host part. The network of 192.168.1.25/24 is 192.168.1.0/24 and its mask is 255.255.255.0. IPv6 has a 128-bit address space. 2001:db8::25 is an IPv6 example reserved for documentation. The prefix length isn't the same idea as the IP address itself.",
      render:() => layout(heading("How do we<br><span class=\"accent\">find the server?</span>","An IP address is needed to address a network interface. IPv4 and IPv6 address formats differ.") + table(["VERSION","LENGTH","EXAMPLE"],[['IPv4','32 bit','192.168.1.25'],['IPv6','128 bit','2001:db8::25']]) + callout("WHY IPv6?","It gives a far larger address space than IPv4."),panel("TAKING AN IPv4 ADDRESS APART",`<div class="ip-address"><span>192</span><i>.</i><span>168</span><i>.</i><span>1</span><i>.</i><span class="host-part">25</span><b>/24</b></div><div class="prefix-key"><span>Network prefix · 24 bits</span><span>Host · 8 bits</span></div><div class="bit-bar"><span>NETWORK / 24</span><span>HOST / 8</span></div><div class="address-facts"><p>Subnet mask <code>255.255.255.0</code></p><p>Network <code>192.168.1.0/24</code></p><p>Each IPv4 part is <code>0–255</code></p></div>`))
    },
    {
      n:'07', title:"Private IP, public IP and NAT", category:"ADDRESSING", tag:"Inner and outer addresses",
      foot:"NAT — Network Address Translation. A firewall controls traffic by rules.",
      notes:"Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. A public IP is routed on the global internet, but that doesn't mean a service is open. Many home devices share one public IP using the kind of NAT that also translates ports (NAPT/PAT). The diagram uses 203.0.113.10, reserved for documentation, as the outside IP; it isn't a real global address. Don't equate NAT with a firewall.",
      render:() => layout(heading("Many addresses at home.<br><span class=\"accent\">One outside.</span>","A private IP is used inside the local network, a public IP for addressing on the global internet.") + table(["PRIVATE RANGE",'PREFIX'],[['10.0.0.0 – 10.255.255.255','/8'],['172.16.0.0 – 172.31.255.255','/12'],['192.168.0.0 – 192.168.255.255','/16']]) + callout('NAT ≠ FIREWALL',"NAT translates addresses. Allowing or blocking traffic depends on firewall rules.",true), panel("ADDRESS TRANSLATION",`<div class="device-branch mono"><span>192.168.1.10</span><span>192.168.1.11</span><span>192.168.1.12</span></div>${route(['NAT ROUTER',"OUTSIDE IP · 203.0.113.10",'INTERNET'])}<p class="art-caption">The outside IP is a documentation example. With many clients, ports are translated too.</p>`))
    },
    {
      n:'08', title:"Domain names and URLs", category:"NAMING", tag:"An address that's easy for people",
      foot:"A domain is a name. A URL is the address for reaching a resource. An IP is a network address.",
      notes:"A domain isn't the IP address itself. URL — Uniform Resource Locator. In the example: the https scheme, the www.example.com host, the /login path. Under example.com there can be subdomains such as www, api and admin. A URL can also contain a port, a query and a fragment; this slide shows three main parts.",
      render:() => layout(heading("A name you can remember<br><span class=\"accent\">instead of numbers.</span>","Domain names like example.com are part of a naming system that is convenient for people.") + `<div class="mini-list">${point('01',"Domain","example.com isn't the IP address itself.")}${point('02','Subdomain',"api.example.com or admin.example.com.")}${point('03','URL',"Uniform Resource Locator — says how and where to reach a resource.")}</div>` + ask("We know the domain. How do we find its IP address?"), panel("TAKING A URL APART",`<div class="url-parts"><div><code>https://</code><span>SCHEME</span><small>Which protocol?</small></div><div><code>www.example.com</code><span>HOST / DOMAIN</span><small>Which host?</small></div><div><code>/login</code><span>PATH</span><small>Which resource?</small></div></div>${route(['example.com','api.example.com · admin.example.com'])}`))
    },
    {
      n:'09', title:'DNS — Domain Name System', category:"NAMING", tag:'Resolver / Cache / TTL',
      foot:"DNS is a distributed system that finds network information tied to domains.",
      notes:"A recursive resolver searches for the answer on the client's behalf. If the cache holds an answer or an intermediate referral, not every stage repeats. Root → TLD → authoritative is the naming hierarchy. TLD — Top-Level Domain. An authoritative server gives official information for a given zone. TTL — Time To Live; usually how long a record stays valid in a cache (in seconds). The diagram's steps are the resolver's separate queries, not the path of HTTP content.",
      render:() => layout(heading("There's a name.<br><span class=\"accent\">Where's the IP?</span>","DNS helps find records tied to a domain name.") + `<div class="mini-list">${point('01','Recursive resolver',"Searches for the answer on the client's behalf, or gives it from the cache.")}${point('02','Root → TLD → Authoritative',"For example: root → .com → the example.com zone.")}${point('03',"Cache and TTL","The answer is kept for a while; the TTL sets how long it stays valid.")}</div>` + callout("HIERARCHY",'<code>. → com → example.com → www.example.com</code>'), foundationDiagram('09',"DNS LOOKUP / NO ANSWER IN THE CACHE"))
    },
    {
      n:'10', title:"DNS records", category:"NAMING", tag:"7 record types",
      foot:"DNS isn't just \"domain → one IP\". One name can have several records and IPs.",
      notes:"A — Address, IPv4. AAAA — the IPv6 address record type; its letters don't abbreviate separate words. CNAME — Canonical Name: from an alias to another name. MX — Mail Exchange, NS — Name Server, TXT — Text, PTR — Pointer. In reverse DNS, PTR maps an IP to a name inside a special reverse zone. The addresses in the examples are reserved for documentation.",
      render:() => `<div class="full-width">${heading("One system.<br><span class=\"accent\">Different answers.</span>","The DNS record type is chosen by what information you need.")}<div class="wide-layout"><div>${table(['RECORD',"NAME","ITS JOB"],[['A','Address',"An IPv4 address."],['AAAA','IPv6 Address',"An IPv6 address."],['CNAME','Canonical Name',"An alias to another domain name."],['MX','Mail Exchange',"Email servers."],['NS','Name Server',"The DNS servers for a zone."],['TXT','Text',"Text DNS data."],['PTR','Pointer',"Reverse DNS: from an IP to a name."]])}</div>${panel("A TEACHING DNS ANSWER",`<pre class="code-window"><span class="code-gray">; One name, two IPv4s</span>
example.com.  A  203.0.113.10
example.com.  A  203.0.113.11

<span class="code-gray">; The IPv6 address</span>
example.com.  AAAA  2001:db8::10

<span class="code-gray">; An alias points to another name</span>
www.example.com.
  CNAME  example.com.</pre><p class="code-caption">A CNAME's value is a domain name, not an IP.</p>`, 'RECORD TYPE')}</div></div>`
    },
    {
      n:'11', title:"Routers and routing", category:"THE PACKET'S PATH", tag:'Next hop / Default route',
      foot:"0.0.0.0/0 is the IPv4 default route, used when no more specific route matches.",
      notes:"A router forwards packets between different networks. The routing table ties a destination prefix to a next hop or an outgoing interface. Of the matching routes, the longest prefix wins. A hop here is a router step along the way. The path can change dynamically, and the way back may differ.",
      render:() => layout(heading("The address is known.<br><span class=\"accent\">Which way?</span>","A router passes the packet to the next forwarder or interface based on routing information.") + table(['DESTINATION','NEXT HOP / INTERFACE'],[['192.168.1.0/24','local'],['0.0.0.0/0','default route']]) + callout("WHAT IS A HOP?","Each router step on the packet's path is shown as a hop."), panel("THE PACKET'S PATH BETWEEN NETWORKS",route(['CLIENT','ROUTER 1 · hop 1','ROUTER 2 · hop 2','ROUTER 3 · hop 3','SERVER'])))
    },
    {
      n:'12', title:"What is a packet?", category:"THE PACKET'S PATH", tag:'Data / Segment / Packet / Frame',
      foot:"The header is the control part: address, protocol, length and other metadata.",
      notes:"Application data is wrapped in protocol layers: a TCP segment or UDP datagram in transport, a packet in IP, a frame on the link. The diagram simplifies a TCP/IP/Ethernet example; not every application message equals exactly one packet. An Ethernet frame has a trailer too. The next router may swap the link wrapper.",
      render:() => layout(heading("Data is wrapped<br><span class=\"accent\">in layers.</span>","Each layer may add its own control data to deliver the data.") + table(["LAYER","DATA UNIT"],[['Application',"Data / message"],['Transport','Segment / datagram'],['Internet','IP packet'],['Link','Frame']]) + ask("On the local link, which interface exactly is the frame sent to?"), foundationDiagram('12',"ENCAPSULATION / LAYERS"))
    },
    {
      n:'13', title:"MAC and ARP", category:"LOCAL NETWORK", tag:'IP → MAC',
      foot:"IP and MAC don't replace each other: their jobs and scope differ.",
      notes:"MAC — Media Access Control. Used as an interface address on local links such as Ethernet. ARP — Address Resolution Protocol finds the MAC matching an IP on a local IPv4 network. ARP doesn't search across the internet for a remote server's MAC. IPv6 uses Neighbor Discovery instead of ARP. Don't explain a MAC as an unchangeable, globally unique device identifier.",
      render:() => layout(heading("We know the IP.<br><span class=\"accent\">Who tells us the MAC?</span>","ARP helps find the MAC address matching an IP address on a local IPv4 network.") + `<div class="mini-list">${point('IP',"Addressing between networks","Routing the packet to the right network.")}${point('MAC','Media Access Control',"Sending a frame to an interface on the local link.")}${point('ARP','Address Resolution Protocol',"Getting a MAC in reply to \"Who has 192.168.1.1?\".")}</div>`, foundationDiagram('13',"FINDING THE GATEWAY'S MAC ADDRESS"))
    },
    {
      n:'14', title:"The TCP/IP model", category:"LAYERS", tag:"TCP/IP and OSI",
      foot:"OSI — Open Systems Interconnection. A 7-layer conceptual model; not identical to TCP/IP.",
      notes:"This view of TCP/IP has 4 layers: application, transport, internet, link. OSI has 7: Application, Presentation, Session, Transport, Network, Data Link, Physical. The table is a simplified mapping, not a strict equality for every protocol. The goal is to see where the jobs divide.",
      render:() => `<div class="full-width">${heading("Each layer has<br><span class=\"accent\">its own job.</span>","One message exchange happens through several layers working together.")}<div class="wide-layout"><div>${table(['TCP/IP',"EXAMPLES","MAIN JOB"],[['Application','HTTP, DNS, SSH',"Protocols that applications use."],['Transport','TCP, UDP',"Ports and end-to-end transport."],['Internet','IP, ICMP',"Addressing and routing."],['Link','Ethernet, Wi-Fi',"Exchanging frames over the local link."]])}</div>${panel("OSI → TCP/IP / SIMPLIFIED",`<div class="model-map"><div><span>Application<br>Presentation<br>Session</span><b>→</b><strong>Application</strong></div><div><span>Transport</span><b>→</b><strong>Transport</strong></div><div><span>Network</span><b>→</b><strong>Internet</strong></div><div><span>Data Link<br>Physical</span><b>→</b><strong>Link</strong></div></div>`, '7 → 4')}</div></div>`
    },
    {
      n:'15', title:"TCP and UDP", category:'TRANSPORT', tag:"Two approaches to transport",
      foot:"Next question: how do we tell apart different services on one IP? → Ports.",
      notes:"TCP — Transmission Control Protocol: connection-based, an ordered byte stream, loss detection and retransmission. That doesn't mean the data always arrives even if the network breaks. UDP — User Datagram Protocol: no TCP-style connection handshake and no order/delivery guarantees; the application can build its own mechanisms. DNS uses both UDP and TCP. HTTP/3 runs over UDP through QUIC. The handshake is the usual three-step example.",
      render:() => layout(heading("Connection and order.<br><span class=\"accent\">Or a datagram.</span>","TCP and UDP are transport protocols used for different needs.") + table(['','TCP','UDP'],[["Full name",'Transmission Control Protocol','User Datagram Protocol'],["Connection",'Connection-oriented','Connectionless'],["Mechanisms","Order, retransmission",'Minimal transport overhead'],["Examples","Most web connections, SSH","DNS, some real-time connections"]]) + callout("REMEMBER","UDP itself doesn't guarantee delivery or order. DNS uses TCP too."), foundationDiagram('15','TCP / THREE-WAY HANDSHAKE'))
    }
  ];
}
