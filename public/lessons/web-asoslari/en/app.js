'use strict';

const icons = {
  browser: '<rect x="3" y="4" width="26" height="23" rx="3"/><path d="M3 11h26M7 8h1m3 0h1M11 17l-4 3 4 3m10-6 4 3-4 3"/>',
  server: '<rect x="5" y="3" width="22" height="11" rx="2"/><rect x="5" y="18" width="22" height="11" rx="2"/><path d="M10 8h1m4 0h7M10 23h1m4 0h7"/>',
  globe: '<circle cx="16" cy="16" r="13"/><ellipse cx="16" cy="16" rx="6" ry="13"/><path d="M3 16h26M6 8h20M6 24h20"/>',
  database: '<ellipse cx="16" cy="7" rx="11" ry="4"/><path d="M5 7v18c0 5 22 5 22 0V7M5 16c0 5 22 5 22 0"/>',
  lock: '<rect x="6" y="14" width="20" height="15" rx="3"/><path d="M10 14V9a6 6 0 0112 0v5M16 20v4"/>',
  app: '<rect x="4" y="4" width="24" height="24" rx="5"/><path d="M12 11l-5 5 5 5m8-10 5 5-5 5m-3-12-2 16"/>',
  dns: '<circle cx="16" cy="7" r="4"/><rect x="2" y="23" width="8" height="6" rx="1"/><rect x="22" y="23" width="8" height="6" rx="1"/><path d="M16 11v7M6 23v-5h20v5"/>'
};
const icon = name => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.globe}</svg>`;
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const callout = (title, body, warning = false) => `<div class="callout${warning ? ' warning' : ''}"><strong>${title}</strong>${body}</div>`;
const table = (heads, rows) => `<table class="data-table"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const panel = (label, body, right = 'LIVE DIAGRAM') => `<div class="panel dark-panel grid-bg"><div class="panel-label"><span>${label}</span><span>${right}</span></div>${body}</div>`;
const point = (n, title, text) => `<div class="numbered"><span>${n}</span><div><h3>${title}</h3><p>${text}</p></div></div>`;
const layout = (left, right) => `<div class="slide-layout"><div class="slide-copy">${left}</div><div>${right}</div></div>`;
const heading = (title, lead, hero = false) => `<h1${hero ? ' class="hero-title"' : ''}>${title}</h1><p class="lead">${lead}</p>`;
const stack = items => `<div class="stack">${items.map((item, i) => `${i ? `<div class="stack-arrow" style="--i:${i}"><span>↓</span></div>` : ''}<div class="stack-node reveal" style="--i:${i}">${icon(item[0])}<div><strong>${item[1]}</strong><small>${item[2]}</small></div></div>`).join('')}</div>`;

const methods = [
  ['GET', "Get data", '/products', "The server returns the list of products."],
  ['POST', "Create something or start an action", '/login', "The server checks the login details sent."],
  ['PUT', "Replace a resource completely", '/users/10', "A complete new version of the resource is sent."],
  ['PATCH', "Partial update", '/users/10', "For example, only the profile name is changed."],
  ['DELETE', "Delete a resource", '/users/10', "The server checks permission and deletes the resource."],
  ['HEAD', "Like GET, but with no response body", '/', "Only the resource's response headers are fetched."]
];
const statuses = [
  ['1xx', 'Informational', "Information about the process", '100, 101', "100 Continue — the client may go on sending the request body."],
  ['2xx', 'Success', "The request succeeded", '200, 201, 204', "200 OK — success. 201 Created — a resource was created. 204 No Content — no response body."],
  ['3xx', 'Redirection', "Redirects and caching", '301, 302, 304', "301/302 — redirect to another address. 304 Not Modified — the cached copy can be used."],
  ['4xx', 'Client / request error', "A problem with the request or with permission", '400, 401, 403, 404', "400 — a bad request. 401 — authentication required or invalid. 403 — permission refused. 404 — resource not found."],
  ['5xx', 'Server error', "The server couldn't carry out the request", '500, 502, 503', "500 — internal error. 502 — the gateway got an invalid response from upstream. 503 — the service is temporarily unavailable."]
];
const journey = [
  ['User / Browser', "The user types a URL. The browser splits out the scheme, domain, port and path."],
  ['DNS', "The browser or OS looks up the domain's DNS information through the cache and resolver."],
  ["IP address", "A suitable IPv4 or IPv6 address is chosen for the connection."],
  ['Routing', "Packets go to the server through the local network, the gateway, the ISP and other routers."],
  ['TCP', "With TCP, the client and server set up a connection with SYN → SYN-ACK → ACK."],
  ['TLS', "The certificate is checked, keys are agreed and a protected channel is built."],
  ['HTTP request', "The browser sends a request for the /login resource. With HTTPS the HTTP message travels inside the protected channel."],
  ['Web server', "A web server or reverse proxy receives the request and may pass it to the right backend."],
  ['Application', "The application does routing, authentication, permission checks and business logic."],
  ['Database', "If needed, the application reads data from the database or writes to it."],
  ['HTTP response', "The server replies with a status code, headers and, if needed, a body."],
  ['Rendering', "The browser parses the HTML, builds the DOM, loads CSS, JS and images and shows the page."]
];
const browserSteps = [
  ['URL', "The browser parses the URL: https is the scheme, example.com the domain, /login the path."],
  ['DNS → IP', "The DNS cache is checked. If needed, the resolver is asked and a matching IP address is obtained."],
  ["Connection", "Routing finds a way to the server. In this example a TCP connection and a TLS handshake take place."],
  ['HTTP', "The request reaches the server. The server or application processes it and returns a response."],
  ["DOM + resources", "The HTML is parsed and the DOM built. CSS, JavaScript, images and other resources may be requested."],
  ['Render', "The browser computes styles, works out the layout and draws pixels on the screen."]
];
const security = [
  ['DNS / Domain', "Attack surface · subdomains", "Which subdomains are exposed to the outside, and is their DNS configuration right?"],
  ['IP / Network', "Exposure · segmentation", "Which network services can be reached from the internet? How are the inner segments separated?"],
  ['Port', 'Service discovery', "Which port is open, what service runs on it, and should it be exposed at all?"],
  ['HTTP', 'Input validation · authentication', "How does the server check the input it receives? How does it know who is sending the request?"],
  ['Cookie / Session', 'Session lifecycle · cookie flags', "How long does a session last? Are Secure, HttpOnly and SameSite set appropriately for the cookie?"],
  ['Web application', 'Access control · XSS · injection', "Can one user reach another user's data? Is entered data processed safely?"],
  ['Database', 'Data exposure · access control', "Are queries run with parameters? Does the application connect to the database with only the permissions it needs?"],
  ['HTTPS / TLS', 'Transport security', "Is the certificate valid, does it match the domain, and is the TLS configuration right?"]
];
const glossary = [
  ['API','Application Programming Interface',"An interface programs use to call each other."],
  ['ARP','Address Resolution Protocol',"Helps find a MAC from an IP on a local IPv4 network."],
  ['CDN','Content Delivery Network',"Delivers content from points spread around the world."],
  ['CIDR','Classless Inter-Domain Routing',"A way of writing IP prefixes such as /24."],
  ['CSS','Cascading Style Sheets',"The look and style of a web page."],
  ['DB','Database',"A database."],
  ['DBMS','Database Management System',"A system for managing databases."],
  ['DHCP','Dynamic Host Configuration Protocol',"Helps give network configuration automatically."],
  ['DNS','Domain Name System',"The domain name system."],
  ['DOM','Document Object Model',"The model of document objects in the browser."],
  ['FQDN','Fully Qualified Domain Name',"A fully specified domain name."],
  ['HTTP','Hypertext Transfer Protocol',"The protocol for exchanging web messages."],
  ['HTTPS','HTTP Secure',"HTTP protected by TLS."],
  ['ICMP','Internet Control Message Protocol',"Network control and diagnostic messages."],
  ['IP','Internet Protocol',"The protocol for addressing and forwarding packets."],
  ['ISP','Internet Service Provider',"The provider that supplies internet service."],
  ['LAN','Local Area Network',"A local network."],
  ['MAC','Media Access Control',"A concept tied to a local link interface's address."],
  ['NAT','Network Address Translation',"Translating IP addresses."],
  ['OSI','Open Systems Interconnection',"A 7-layer conceptual networking model."],
  ['TCP','Transmission Control Protocol',"A connection-based transport protocol."],
  ['TLS','Transport Layer Security',"A protocol that protects network communication cryptographically."],
  ['TTL','Time To Live',"In DNS the cache lifetime; in IP a value that limits a packet's life."],
  ['UDP','User Datagram Protocol',"A connectionless transport protocol."],
  ['URL','Uniform Resource Locator',"A format for expressing a resource's address."],
  ['WWW','World Wide Web',"The system of web resources on top of the internet."],
  ['SSH','Secure Shell',"A protocol for secure remote connections."],
  ['SQL','Structured Query Language',"A language for working with relational databases."]
];
const boardStages = [
  [['CLIENT','SERVER'],"The start: the client sends a request, the server provides a service. These are roles, not device types."],
  [['CLIENT','INTERNET','SERVER'],"The internet: interconnected networks between the client and the server."],
  [['CLIENT','ROUTER','ISP','INTERNET','SERVER'],"A router sends packets on to the next node. The ISP provides the internet connection."],
  [['CLIENT','ROUTER','INTERNET','IP → SERVER'],"The IP address shows where the packet should arrive."],
  [['USER','BROWSER','example.com','DNS → IP','SERVER'],"DNS helps map a name to an IP. A DNS server isn't a permanent middleman for content requests."],
  [['CLIENT','IP:443','SERVER'],"A port tells services apart within a transport protocol. 443 is usually used for HTTPS."],
  [['CLIENT','TCP','TLS','HTTP REQUEST','WEB SERVER'],"TCP provides the connection, TLS protects the channel, HTTP sets the rules for exchanging messages."],
  [['WEB SERVER','WEB APPLICATION','DATABASE'],"The web server receives the request. The application runs the business logic; the database stores data."],
  [['USER','BROWSER','DNS → IP','ROUTING','TCP','TLS','HTTP','WEB SERVER','APPLICATION','DATABASE','RESPONSE → BROWSER'],"The final conceptual diagram. These concepts show roles in the process; they aren't all separate devices."]
];
const questions = [
  ["Network","How do you explain client and server by role rather than by device?","The client asks for a service; the server provides it. One device can play both roles in different exchanges."],
  ["Network","What is the difference between the internet and the WWW?","The internet is the infrastructure of networks. The WWW is a system of resources on top of it that works with HTTP(S)."],
  ["Network","Why is an IP address needed?","To address network interfaces and route packets to the right network."],
  ["Network","What does \"IPv4 is 32 bits\" mean?","An IPv4 address consists of 32 binary bits. It is usually written as four decimal numbers of 8 bits each."],
  ["Network","What does /24 mean?","It means the first 24 bits of the 32-bit IPv4 address are the network prefix. The other 8 bits are the host part of the address."],
  ["Network","What is the difference between private and public IPs?","Private ranges are set aside for inner networks and usually aren't routed on the global internet. Public addresses are used for global addressing; a public IP doesn't mean a service is open."],
  ["Network","What does NAT do? What doesn't it do?","NAT translates IP addresses, and some kinds translate ports too. It doesn't provide encryption or application security."],
  ["DNS and routing","Why isn't a domain the IP itself?","A domain is a name. DNS records can tie it to one or more IPs, and that mapping can change."],
  ["DNS and routing","What is the difference between a resolver and an authoritative DNS server?","A resolver searches for the answer for the client and caches it. An authoritative server answers from the records of the DNS zone it is responsible for."],
  ["DNS and routing","Why are the DNS cache and TTL needed?","The cache cuts the time and load of repeated queries. The TTL sets how long a record may be kept without checking again."],
  ["DNS and routing","How does a router use the routing table?","It picks the longest prefix matching the destination IP and sets the packet's next hop and outgoing interface."],
  ["DNS and routing","What is the difference between a packet and a frame?","An IP packet is the unit of the network layer. A frame is the unit of the local link layer and can carry an IP packet inside it."],
  ["DNS and routing","How do the jobs of MAC and IP differ?","MAC is used to deliver a frame to an interface on the local link; IP to route packets between networks."],
  ["DNS and routing","Why is ARP needed on a local IPv4 network?","It finds the MAC matching a known local IPv4 address. For a remote server, the gateway's MAC address is usually found."],
  ['Transport',"What is the TCP handshake?","The usual start is the SYN → SYN-ACK → ACK exchange, in which the sides agree on the connection state and the initial sequence numbers."],
  ['Transport',"What is the main difference between TCP and UDP?","TCP provides connection state, an ordered byte stream and retransmission. UDP sends datagrams; by itself it gives no delivery or order guarantees."],
  ['Transport',"What do an IP and a port mean together?","In the context of a transport protocol they express a communication endpoint. A TCP connection is told apart by its source and destination IP/port pairs."],
  ['Web',"What are the main parts of an HTTP request?","In the HTTP/1.1 example: the request line (method, target, version), headers, an empty line and an optional body."],
  ['Web',"Tell GET and POST apart by purpose.","GET is for fetching a view of a resource; POST sends data for the resource to process, and may create something or start an action."],
  ['Web',"What is the difference between 401 and 403?","401 — suitable authentication is missing or invalid. 403 — the server understood the request but refused to carry it out."],
  ['Web',"Are a cookie and a session the same?","No. A cookie is data the browser stores and sends with matching requests. The cookie may hold a session ID to link to the session state on the server."],
  ['Web',"Does HTTPS mean the site itself is secure?","No. It protects the transport channel. XSS, injection, IDOR and business logic flaws can remain in the application."],
  ['Web',"What is a TLS certificate for?","It gives a verified link between a domain name and a public key. The browser checks the chain of trust, the domain match and the validity period."],
  ['Web',"What is the difference between a web server and a web application?","A web server receives HTTP requests and serves static content or acts as a proxy. The application carries out the business logic and user actions."],
  ['Web',"What does the browser do after receiving the HTML?","It parses the HTML into the DOM, loads linked resources, computes styles and layout, and draws the page."],
  ['Web',"Where do security problems appear?","In the client, DNS, the network, TLS, HTTP, authentication, permissions, the session, the server, the application, the database and the configuration."]
];
const checks = ["I can explain client and server by their roles.","I can explain the difference between the internet and the web.","I can explain the domain → DNS → IP relationship.","I can explain private / public IPs and NAT.","I can explain why ports are needed.","I can tell TCP and UDP apart.","I can explain how an HTTP request / response is built.","I can explain HTTPS and TLS.","I can explain the difference between a web server, an application and a database.","I can draw the whole process on the board from start to finish."];

function networkArt() {
  return `<div class="panel dark-panel grid-bg network-art"><div class="panel-label"><span>ONE REQUEST'S JOURNEY</span><span>● LIVE</span></div><div class="network-orbit"><div class="orbit-ring"></div><div class="orbit-ring outer"></div><svg class="network-wires" viewBox="0 0 450 300" preserveAspectRatio="none" aria-hidden="true"><path class="wire" d="M70 65L225 150L385 78M100 250L225 150L375 250"/><path class="packet-line" d="M70 65L225 150L385 78M100 250L225 150L375 250"/></svg><div class="network-center">${icon('globe')}<small>INTERNET</small></div><div class="network-node node-browser">${icon('browser')}<div>Browser<small>Sends the request</small></div></div><div class="network-node node-server">${icon('server')}<div>Web server<small>Returns the response</small></div></div><div class="network-node node-dns">${icon('dns')}<div>DNS<small>Name → IP</small></div></div><div class="network-node node-db">${icon('database')}<div>Database<small>Stores data</small></div></div></div><div class="art-caption"><span class="live-dot"></span> One page. Several systems. One shared process.</div></div>`;
}
function journeyPanel(type) {
  const data = type === 'browser' ? browserSteps : journey;
  return panel(type === 'browser' ? "PAGE LOADING" : 'END-TO-END / REQUEST LIFECYCLE', `<div class="url-bar">⌑ &nbsp; https://example.com/login</div><div class="journey-grid" data-journey="${type}">${data.map((x,i) => `<button class="journey-step${i === 0 ? ' active' : ''}" data-step="${i}" aria-pressed="${i === 0}"><span>${String(i+1).padStart(2,'0')} ${i < data.length-1 ? '→' : '✓'}</span><strong>${x[0]}</strong></button>`).join('')}</div><div class="journey-description" id="journeyDescription">${data[0][1]}</div><div class="step-controls"><button class="small-button" data-action="step-back" aria-label="Previous step">←</button><button class="small-button" data-action="step-next">Next step →</button><span class="step-text" id="stepCounter">01 /${data.length}</span></div>`);
}

const slides = expandLessons([
  { n:'00', title:"How does the web work?", category:"GETTING STARTED", tag:"Interactive presentation", foot:"From concept to process. From process to security.", notes:"This presentation covers all of the lesson's topics 1–30. Start with client and server, then introduce new concepts through questions. The right and left arrows change slides. You can pause animations, click diagram nodes and open the teacher's notes. The DNS and database nodes appear on the opening conceptual map.", render:() => layout(heading("How does the<br><span class=\"accent\">web work?</span>","The journey from one address in the browser to the server, the application and the database.",true)+`<div class="intro-pills"><span class="pill">${slides.length} slides</span><span class="pill">30 topics</span><span class="pill">Animated diagrams</span><span class="pill">Practice questions</span></div><button class="start-button" data-action="next">Start the lesson <span>↗</span></button><p class="tiny-note">FULL LESSON &nbsp; / &nbsp; NETWORKING + WEB BASICS</p>`,networkArt()) },
  ...foundationSlides(),
  { n:'16', title:"Ports, sockets and endpoints", category:"NETWORK BASICS", tag:"The transport layer", foot:"The IP helps decide where to connect; the port, which service to reach.", notes:"Ports range from 0 to 65535. TCP and UDP ports have separate name spaces. A socket is the OS's communication abstraction; simplified, it's called an endpoint. Within one protocol, a TCP connection is told apart by source IP, source port, destination IP and destination port. 51524 is the example's temporary client port. DNS can use TCP and UDP. The server IP is an example address reserved for documentation.", render:() => layout(heading("There's an address.<br><span class=\"accent\">Which service?</span>","A port is a number from 0 to 65535 that helps tell services apart within a transport protocol.")+table(['PORT',"SERVICE","FULL NAME"],[['<span class="port-number">22</span>','SSH','Secure Shell'],['<span class="port-number">53</span>','DNS','Domain Name System'],['<span class="port-number">80</span>','HTTP','Hypertext Transfer Protocol'],['<span class="port-number">443</span>','HTTPS',"HTTP protected by TLS"]]),panel("SOCKET / COMMUNICATION ENDPOINT",`<div class="diagram-row"><div class="endpoint">${icon('browser')}<strong>CLIENT</strong><code>192.168.1.10</code><code style="color:#d3f785">:51524</code></div><div class="connection"><span>TCP</span></div><div class="endpoint">${icon('server')}<strong>SERVER</strong><code>203.0.113.10</code><code style="color:#d3f785">:443</code></div></div><div class="diagram-foot"><span>Source IP + port</span><span>Destination IP + port</span></div><div class="secure-data">IP + PORT → ENDPOINT</div><p class="art-caption">51524 is the client's temporary (ephemeral) port.</p>`)+callout("WHAT IS A SOCKET?","Simplified: a network communication endpoint. A TCP connection is told apart by the IP and port values on both sides.")) },
  { n:'17', title:"Web server, application and database", category:"WEB ARCHITECTURE", tag:"Roles and responsibilities", foot:"Separate each component's job — then the security boundaries are easier to see.", notes:"A web server can return a static file directly or proxy to a backend. A reverse proxy can do TLS termination, routing and load balancing. Not every request goes to the database. One program can also play several roles. Vulnerabilities arise from the client to the database and in configuration.", render:() => layout(heading("Three layers<br><span class=\"accent\">behind the page.</span>","Receiving the request, running the business logic and storing the data are different jobs.")+`<div class="mini-list">${point('01','Web server / Reverse proxy',"Receives HTTP(S) requests, serves static files or routes to a backend.")}${point('02','Web application',"Handles login, profiles, search, orders and permissions.")}${point('03','Database',"Stores and returns the data the application needs.")}</div>`+callout('REVERSE PROXY',"It can also do routing, load balancing and TLS termination."),panel("THE REQUEST'S INNER PATH",stack([['browser','BROWSER','HTTP(S) request'],['server','WEB SERVER / REVERSE PROXY',"Receiving and routing"],['app','WEB APPLICATION',"Business logic"],['database','DATABASE',"Reading / writing if needed"]])) ) },
  { n:'18', title:"HTTP request and response", category:"HTTP BASICS", tag:"Message structure", foot:"The text example below is for HTTP/1.1. HTTP/2 and HTTP/3 encode messages differently.", notes:"HTTP — Hypertext Transfer Protocol. The request line is made of the method, the target and the version. An empty line separates the headers from the body. Requests and responses don't always have a body. The ASCII body in the response example is 18 bytes, matching the Content-Length. Host is required in HTTP/1.1 requests.", render:() => layout(heading("The request goes out.<br><span class=\"accent\">The response comes back.</span>","HTTP is the protocol for exchanging messages between a web client and a server.")+table(["PART","ITS JOB"],[['Method',"The kind of action requested."],['Path',"The resource being addressed."],['Headers',"Metadata about the message."],['Body',"The data being sent; optional."],['Status code',"The state of the response."]]),panel("HTTP / MESSAGE INSPECTOR",`<div class="tabs" role="tablist" aria-label="HTTP message"><button class="tab active" role="tab" aria-selected="true" data-http="request">↗ Request</button><button class="tab" role="tab" aria-selected="false" data-http="response">↙ Response</button></div><pre class="code-window" id="httpCode"></pre><p class="code-caption" id="httpCaption"></p>`,'HTTP/1.1')) },
  { n:'19', title:"HTTP methods", category:"HTTP BASICS", tag:"Interactive examples", foot:"Click a method to see its usual purpose and an example request.", notes:"A method's name doesn't guarantee the server implementation is secure. GET is usually used for read actions that don't change server state. POST isn't limited to creating. PUT means a full replacement and may also create a resource in some cases. HEAD returns no body in the response.", render:() => layout(heading("What do you want to do?<br><span class=\"accent\">The method says.</span>","Get, create, update or delete. HTTP methods state the purpose of a request.")+callout("SECURITY POINT","Using POST doesn't automatically make a request secure. Security depends on input checks, permissions and the server's processing logic.",true),`<div class="method-grid">${methods.map((m,i)=>`<button class="method-card${i===0?' active':''}" data-method="${i}" aria-pressed="${i===0}"><strong>${m[0]}</strong><p>${m[1]}</p><code>${m[0]} ${m[2]}</code></button>`).join('')}</div><div class="method-preview" id="methodPreview"></div>`) },
  { n:'20', title:"HTTP status codes", category:"HTTP BASICS", tag:"The server's response", foot:"Pick a status class and open the meaning of the examples.", notes:"4xx doesn't always mean a person on the client made a mistake; it can also be a refusal tied to the request. With 403 the user needn't have passed authentication. 304 isn't an ordinary URL redirect but a response tied to conditional requests and caching.", render:() => layout(heading("The result of a request —<br><span class=\"accent\">three digits.</span>","The status code says how the server finished the request. The first digit shows its class.")+callout("401 AND 403","<b>401:</b> authentication is needed or invalid.<br><b>403:</b> the server understood the request but refused permission."),`<div class="status-list">${statuses.map((s,i)=>`<button class="status-row${i===1?' active':''}" data-status="${i}" aria-pressed="${i===1}"><span class="status-code">${s[0]}</span><span><strong>${s[1]}</strong><small>${s[2]}</small></span><span class="status-examples">${s[3]}</span></button>`).join('')}</div><div class="selected-detail" id="statusDetail">${statuses[1][4]}</div>`) },
  { n:'21', title:"Headers, cookies and sessions", category:"STATE AND IDENTITY", tag:'Session lifecycle', foot:"A cookie is data in the browser. A session manages the state tied to a user.", notes:"This diagram shows the server-side session model; other architectures exist too. The server sends Set-Cookie. The browser adds the Cookie header to the next matching request. The session ID helps find the state on the server. Don't conclude that a password should be stored in a cookie.", render:() => layout(heading("How does the server<br><span class=\"accent\">remember you?</span>","HTTP messages are separate. Headers, cookies and sessions tie requests to the right context.")+`<div class="mini-list">${point('01','Header',"Metadata such as Host, User-Agent, Accept, Content-Type and Authorization.")}${point('02','Cookie',"A small piece of data the browser may store and send with matching later requests.")}${point('03','Session',"In this example, a mechanism for keeping a user's state on the server.")}</div>`,panel("LOGIN → NEXT REQUEST",`<div class="session-flow">${[['LOGIN',"The server checks the details and creates a session."],['SET-COOKIE',"The browser receives a cookie holding the session ID."],['COOKIE',"On the next request the browser sends the cookie."],["SESSION FOUND","The server finds the state by the session ID."]].map((x,i)=>`<div class="session-card${i===0?' active':''}" data-session="${i}"><div class="step-number">0${i+1} ↗</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div><div class="step-controls"><button class="small-button" data-action="step-next">Next step →</button><span class="step-text" id="stepCounter">01 / 4</span></div>`)) },
  { n:'22', title:"HTTPS and TLS", category:"TRANSPORT SECURITY", tag:"A protected channel", foot:"HTTPS protects the communication channel. Application security is a separate matter.", notes:"TLS — Transport Layer Security. The browser checks the server certificate's chain of trust, domain match and validity period. A certificate ties a public key to an identity. Keys for the channel are derived through key agreement. HTTPS doesn't by itself fix XSS, SQL injection or IDOR inside the application.", render:() => layout(heading("The open internet.<br><span class=\"accent\">Protected communication.</span>","HTTPS is HTTP protected by TLS. TLS: Transport Layer Security.")+`<div class="security-grid"><div class="security-feature"><strong>Confidentiality</strong><p>Protection from outsiders reading the content.</p></div><div class="security-feature"><strong>Integrity</strong><p>Detecting changes on the way.</p></div><div class="security-feature"><strong>Authentication</strong><p>Checking the server's identity.</p></div></div>`+callout("VERY IMPORTANT","Having HTTPS doesn't mean the site itself is secure. Vulnerabilities such as XSS, SQL injection or IDOR can remain.",true),panel("TLS / TRUST AND ENCRYPTION",`<div class="tls-lock">${icon('lock')}</div>${stack([['browser','BROWSER',"The TLS handshake begins"],['lock','CERTIFICATE + KEY AGREEMENT',"Domain, chain of trust and public key"],['server','SECURE CHANNEL',"HTTP data in a protected channel"]])}<div class="secure-data">HTTP + TLS = HTTPS</div>`)) },
  { n:'23', title:"How does the browser load a page?", category:"INSIDE THE BROWSER", tag:"Step by step", foot:"The diagram shows HTTPS over TCP. HTTP/3 uses QUIC on top of UDP.", notes:"DNS, connections and resources can be reused thanks to caches; not every navigation repeats them from scratch. The 11 stages are grouped into 6 on this slide. The browser can start parsing and loading other resources while it is still receiving the HTML. The network path and rendering aren't a strict single-file queue.", render:() => layout(heading("From a URL<br><span class=\"accent\">to pixels.</span>","A page doesn't appear all at once. The browser finds the address, fetches the resources and builds the view.")+`<div class="render-blocks">${[['HTML','HyperText Markup Language',"The page's structure."],['DOM','Document Object Model',"A tree of document objects."],['CSS','Cascading Style Sheets',"Look and layout."],['JS','JavaScript',"Interactivity and behaviour."]].map(x=>`<div class="render-block"><b>${x[0]}</b><small>${x[1]}</small><p>${x[2]}</p></div>`).join('')}</div>`,journeyPanel('browser')) },
  { n:'24', title:"A complete end-to-end scenario", category:"PUTTING IT ALL TOGETHER", tag:"12 stages", foot:"Click any stage. Pause the animation and explain each step separately.", notes:"This is a conceptual scenario for HTTPS over TCP. The client connects to the server at the IP found through DNS; the HTTP request doesn't pass through the DNS server. Routing works not only before the connection but throughout the packet exchange. Whether the database is called depends on the need. A real system may have a CDN, caches, proxies and other layers.", render:() => layout(heading("One URL.<br><span class=\"accent\">A whole ecosystem.</span>","The user opens https://example.com/login. Now we follow every component in the shared process.")+`<div class="mini-list">${point('01–04',"Address and path",'Browser → DNS → IP → routing.')}${point('05–07',"Connection and message",'TCP → TLS → HTTP request.')}${point('08–12',"Processing and result",'Web server → application → database → response → rendering.')}</div>`+callout("CHECK YOURSELF","Point at each node and explain: \"What does it do and what does it hand to the next step?\""),journeyPanel('full')) },
  { n:'25', title:'Web Application Security', category:"LINKING TO SECURITY", tag:"Thinking like a pentester", foot:"Tie each question to a component. Only test systems you are authorised to test.", notes:"The goal isn't to run a ready-made attack but to understand the system's boundaries and trust relationships. Authentication establishes identity; authorization checks which exact action or data one is allowed. One flaw can affect several layers.", render:() => `<div class="full-width">${heading("\"The site opened\" — <span class=\"accent\">now the questions begin.</span>","Pick a component. See the security question behind it.")}<div class="wide-layout"><div class="security-map">${security.map((s,i)=>`<button class="security-item${i===0?' active':''}" data-security="${i}" aria-pressed="${i===0}"><strong>${s[0]}</strong><small>${s[1]}</small></button>`).join('')}</div>${panel("THE PENTESTER'S QUESTION",`<div class="eyebrow" style="color:#d3f785" id="securityLabel">${security[0][0]}</div><p class="security-question" id="securityQuestion">${security[0][2]}</p><div class="art-caption">Which address? Which port? Who gets what permission?</div>`,'?')}</div></div>` },
  { n:'26', title:"A glossary of abbreviations", category:"QUICK REFERENCE", tag:"28 terms", foot:"Search by abbreviation, full name or meaning.", notes:"The glossary holds all 28 abbreviations given. TTL is the cache time in DNS but has another meaning in the IP header. The same abbreviation is read by context. Search works locally and sends nothing to the network.", render:() => `<div class="full-width">${heading("All the terms <span class=\"accent\">in one place.</span>","Before memorising the full name, understand its job in the process.")}<label class="sr-only" for="glossarySearch">Search the glossary</label><input class="search-box" id="glossarySearch" type="search" placeholder="Search a term… e.g. DNS or network" autocomplete="off"><div class="glossary" id="glossaryGrid"></div><div class="tiny-note" id="glossaryCount" aria-live="polite"></div></div>` },
  { n:'27', title:"The diagram to draw on the board", category:"LET'S DRAW IT TOGETHER", tag:"9 steps", foot:"The diagram shows how the concepts relate: DNS, IP and port aren't separate transit devices.", notes:"At each step add one new concept to the old diagram. The full diagram isn't the physical packet path: DNS is name resolution, IP and port are parts of an address, and TCP/TLS/HTTP are protocols. The database at the end marks the case where the request needs it.", render:() => layout(heading("From a simple line<br><span class=\"accent\">to a complete model.</span>","Start the board with two roles. Each time, add the next concept with the question \"How does this happen?\".")+`<div class="mini-list">${point('01',"Client and server","Explain the roles first.")}${point('02',"Network, address and service","Add the internet, the router, the ISP, DNS, the IP and the port.")}${point('03',"Protocols and the application","Connect TCP, TLS, HTTP, the backend and the response.")}</div>`,panel("INTERACTIVE BOARD",`<div class="board" id="board"></div><div class="board-description" id="boardDescription"></div><div class="step-controls"><button class="small-button" data-action="step-back" aria-label="Previous step">←</button><button class="small-button" data-action="step-next">Next step →</button><button class="small-button" data-action="step-reset" aria-label="Start the diagram again">↺</button><span class="step-text" id="stepCounter">01 / 9</span></div>`,"DRAW →")) },
  { n:'28', title:"Deeper questions", category:"REINFORCING WHAT YOU LEARNED", tag:"26 questions", foot:"Answer first yourself, then compare with the explanation.", notes:"The questions are for teacher-led discussion or self-review. They also revisit the networking topics from the first part of the lesson. Choosing a category changes the set of questions. Use the show-answer and next-question buttons.", render:() => layout(heading("Got it?<br><span class=\"accent\">Explain it.</span>","Explaining the process in your own words is stronger than a memorised definition.")+`<div class="question-categories">${["All","Network","DNS and routing",'Transport','Web'].map((c,i)=>`<button data-category="${c}" class="${i===0?'active':''}" aria-pressed="${i===0}">${c}</button>`).join('')}</div>`+callout("HOW TO DISCUSS","Give one example, show its place on the diagram and say what happens if it doesn't work."),panel("QUESTION CARD",`<div class="question-card" style="padding:0"><span class="eyebrow" style="color:#a6bb91" id="questionPosition"></span><h2 id="questionTitle"></h2><div class="answer" id="questionAnswer" hidden></div></div><div class="step-controls"><button class="small-button" data-action="answer" aria-expanded="false">Show the answer</button><button class="small-button" data-action="question-next">Next question →</button></div>`,"THINK IT OVER")) },
  { n:'29', title:"Independent task", category:"HANDS-ON PRACTICE", tag:"3 tasks", foot:"The ticks are saved in this browser. Tick each concept you can explain with an example.", notes:"Task 1: place USER → BROWSER → DNS → IP → ROUTER → ISP → SERVER → PORT → HTTPS → WEB APP → DATABASE → RESPONSE on a diagram and explain the arrows. Don't treat them as one physical path: drawing the port next to the server and DNS as a separate query branch is more accurate. Task 2: explain 10 terms in one process. Task 3: write a security question for 5 points.", render:() => `<div class="full-width">${heading("Now it's <span class=\"accent\">your turn.</span>","Draw the diagram on your own, place the terms in the process and ask security questions.")}<div class="wide-layout"><div><div class="assignment"><strong>01 / Redraw the diagram</strong><p>Connect USER, BROWSER, DNS, IP, ROUTER, ISP, SERVER, PORT, HTTPS, WEB APP, DATABASE and RESPONSE. Write what each arrow means.</p></div><div class="assignment"><strong>02 / Place the terms in the process</strong><p>Explain IP, DNS, router, port, TCP, TLS, HTTP, web server, web application and database in one shared process.</p></div><div class="assignment"><strong>03 / Look with a security eye</strong><p>Pick 5 points on the final diagram. Write at least one security question for each.</p></div></div>${panel("SELF-CHECK",`<div class="checklist">${checks.map((c,i)=>`<label><input type="checkbox" data-check="${i}"><span>${c}</span></label>`).join('')}</div><div class="check-progress" id="checkProgress"></div>`,'✓')}</div></div>` },
  { n:'30', title:"Final summary", category:"READY FOR THE NEXT STAGE", tag:"End of the lesson", foot:"Now you can answer \"how does a site work?\" with one overall diagram.", notes:"End the lesson with three anchor questions: how do we find the server, how do we talk to it, who processes the request? Next topics: networking and ports, HTTP, browser and web application security. If needed, go back to any section from the contents.", render:() => `<div class="full-width">${heading("The pieces came together.<br><span class=\"accent\">Now you have the full map.</span>","The path that began with client and server became one model from the browser to the database.")}<div class="summary-grid"><div class="summary-card reveal" style="--i:0"><div class="large-number">01</div><h3>Find and connect</h3><p>Domain → DNS → IP<br>Routers, the ISP and routing<br>TCP / UDP and ports</p></div><div class="summary-card reveal" style="--i:1"><div class="large-number">02</div><h3>Exchange messages</h3><p>HTTP request / response<br>Methods and status codes<br>Headers, cookies, sessions, TLS</p></div><div class="summary-card reveal" style="--i:2"><div class="large-number">03</div><h3>Process and check</h3><p>Web server → application → DB<br>Browser rendering<br>Security questions at every layer</p></div></div><div class="final-banner"><div><h3>A bridge to the next lessons ↗</h3><p>Networking and ports → HTTP → Browser and web application security</p></div><button data-action="restart">Watch from the start ↺</button></div></div>` }
]);

// The offline ZIP has no site to return to.
if (location.protocol === 'http:' || location.protocol === 'https:') {
  document.querySelector('.resource-return').hidden = false;
}

function indexFromHash() {
  const hash = location.hash.slice(1);
  if (hash.startsWith('topic-')) {
    const index = slides.findIndex(s => s.n === hash.slice(6));
    return index < 0 ? 0 : index;
  }
  return Math.max(0, Math.min(slides.length-1, (parseInt(hash,10)||1)-1));
}
let current = indexFromHash();
let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let step = 0;
let timer = null;
let questionCategory = "All";
let questionIndex = 0;
let checked = [];
try { const saved = JSON.parse(localStorage.getItem('web-asoslar-checks') || '[]'); if (Array.isArray(saved)) checked = saved.filter(x=>Number.isInteger(x) && x>=0 && x<checks.length); } catch (_) { /* Storage can be unavailable for local files. */ }
const $ = id => document.getElementById(id);

function render() {
  clearInterval(timer);
  step = 0;
  const s = slides[current];
  $('slide').innerHTML = `<article class="slide-content${s.topic?' detail-slide':''}"><div class="slide-topline"><span class="eyebrow">${s.n === '00' ? "WEB BASICS" : s.n + ' / ' + s.category}</span><span class="topic-tag">${s.tag}</span></div>${s.render()}<div class="slide-footer">${s.foot}</div></article>`;
  $('railNav').innerHTML = slides.map((x,i)=>`<button class="rail-item${i===current?' active':''}" data-go="${i}" aria-label="${x.n}: ${x.title}" ${i===current?'aria-current="step"':''} title="${x.title}">${x.n==='00'?'↗':x.n}</button>`).join('');
  renderContents();
  $('counter').innerHTML = `${String(current+1).padStart(2,'0')} <span>/ ${slides.length}</span>`;
  $('progress').style.width = `${(current+1)/slides.length*100}%`;
  $('prevButton').disabled = current === 0;
  $('nextButton').disabled = current === slides.length-1;
  $('notesText').textContent = s.notes;
  $('announcement').textContent = `${current+1} / ${slides.length}. ${s.title}`;
  document.title = `${s.title} — Web basics`;
  if (s.n==='18') setHttp('request');
  if (s.n==='19') setMethod(0);
  if (s.n==='26') filterGlossary('');
  if (s.n==='27' || foundationFlows[s.n]) updateStep();
  if (s.n==='28') { questionCategory="All"; questionIndex=0; updateQuestion(); }
  if (s.n==='29') { document.querySelectorAll('[data-check]').forEach(el=>el.checked=checked.includes(Number(el.dataset.check))); updateChecks(); }
  const activeRailItem = $('railNav').querySelector('[aria-current]');
  if (activeRailItem) $('railNav').scrollTop = activeRailItem.offsetTop - $('railNav').offsetTop - $('railNav').clientHeight / 2 + activeRailItem.clientHeight / 2;
  syncPlayback();
  startTimer();
}
function go(index) {
  const next = Math.max(0, Math.min(slides.length-1, index));
  if(next===current) return;
  current=next;
  try { history.replaceState(null,'',`#topic-${slides[current].n}`); } catch (_) { location.hash=`topic-${slides[current].n}`; }
  render();
  $('slide').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
}
function syncPlayback() {
  document.body.classList.toggle('paused',!playing);
  $('playButton').innerHTML = `${playing?'Ⅱ':'▷'} <span>${playing?"Animation":"Continue"}</span>`;
  $('playButton').setAttribute('aria-pressed',String(playing));
  $('playButton').title = playing ? "Pause the animation (Space)" : "Resume the animation (Space)";
}
function togglePlayback() { playing=!playing; syncPlayback(); startTimer(); }
function stepCount() { return foundationFlows[slides[current].n]?.length || ({'21':4,'23':6,'24':12,'27':9})[slides[current].n]||0; }
function startTimer() {
  clearInterval(timer);
  // The board is deliberately manual so a teacher controls its pace.
  if (playing && !document.hidden && ['21','23','24'].includes(slides[current].n)) timer=setInterval(()=>advanceStep(1,false),4500);
}
function advanceStep(delta, manual = true) {
  const count=stepCount();
  if (!count) return;
  step=(step+delta+count)%count;
  updateStep();
  if(manual) startTimer();
}
function updateStep() {
  const n=slides[current].n;
  if (foundationFlows[n]) updateFoundationStep(n, step);
  if(n==='21') document.querySelectorAll('[data-session]').forEach((e,i)=>e.classList.toggle('active',i===step));
  if(n==='23'||n==='24') {
    const data=n==='23'?browserSteps:journey;
    document.querySelectorAll('[data-step]').forEach((e,i)=>{e.classList.toggle('active',i===step);e.setAttribute('aria-pressed',String(i===step));});
    $('journeyDescription').textContent=data[step][1];
  }
  if(n==='27') {
    $('board').innerHTML=boardStages[step][0].map((x,i)=>`${i?'<span class="board-arrow">→</span>':''}<span class="board-node">${x}</span>`).join('');
    $('boardDescription').textContent=boardStages[step][1];
  }
  if($('stepCounter')) $('stepCounter').textContent=`${String(step+1).padStart(2,'0')} / ${stepCount()}`;
}
function setHttp(type) {
  document.querySelectorAll('[data-http]').forEach(el=>{const active=el.dataset.http===type;el.classList.toggle('active',active);el.setAttribute('aria-selected',String(active));});
  $('httpCode').innerHTML = type==='request' ? "<span class=\"code-green\">GET</span> /login <span class=\"code-gray\">HTTP/1.1</span>\n<span class=\"code-blue\">Host:</span> example.com\n<span class=\"code-blue\">User-Agent:</span> Browser\n<span class=\"code-blue\">Accept:</span> text/html\n\n<span class=\"code-gray\">← empty line; this request has no body</span>" : "<span class=\"code-gray\">HTTP/1.1</span> <span class=\"code-green\">200 OK</span>\n<span class=\"code-blue\">Content-Type:</span> text/html\n<span class=\"code-blue\">Content-Length:</span> 18\n\n<span class=\"code-orange\">&lt;html&gt;Hello&lt;/html&gt;</span>";
  $('httpCaption').textContent=type==='request'?"REQUEST LINE → HEADERS → EMPTY LINE → optional BODY":"STATUS LINE → HEADERS → EMPTY LINE → optional BODY";
}
function setMethod(i) {
  document.querySelectorAll('[data-method]').forEach((el,j)=>{el.classList.toggle('active',i===j);el.setAttribute('aria-pressed',String(i===j));});
  const m=methods[i];
  $('methodPreview').innerHTML=`${m[0]} ${m[2]} HTTP/1.1<br><span class="code-gray" style="font:11px 'DM Sans',Arial,sans-serif">${m[3]}</span>`;
}
function filterGlossary(query) {
  const items=glossary.filter(g=>g.join(' ').toLocaleLowerCase().includes(query.toLocaleLowerCase().trim()));
  $('glossaryGrid').innerHTML=items.length?items.map(g=>`<div class="glossary-item"><b>${g[0]}</b><small>${g[1]}</small><p>${g[2]}</p></div>`).join(''):"<p class=\"lead\">No term found. Try another word.</p>";
  $('glossaryCount').textContent=`${items.length} / ${glossary.length} terms`;
}
function updateQuestion() {
  const pool=questions.filter(q=>questionCategory==="All"||q[0]===questionCategory);
  questionIndex=(questionIndex+pool.length)%pool.length;
  const q=pool[questionIndex];
  $('questionPosition').textContent=`${q[0].toUpperCase()} / ${String(questionIndex+1).padStart(2,'0')} — ${pool.length}`;
  $('questionTitle').textContent=q[1];
  $('questionAnswer').textContent=q[2];
  $('questionAnswer').hidden=true;
  const button=document.querySelector('[data-action="answer"]');
  button.textContent="Show the answer";button.setAttribute('aria-expanded','false');
}
function updateChecks() {
  $('checkProgress').textContent=`${checked.length} / ${checks.length} skills${checked.length===checks.length?"— great, you're ready for the next stage!":"ticked"}`;
  try { localStorage.setItem('web-asoslar-checks',JSON.stringify(checked)); } catch (_) { /* The checklist remains usable without storage. */ }
}
function toggleNotes(force) {
  const show=typeof force==='boolean'?force:$('notesPanel').hidden;
  $('notesPanel').hidden=!show;
  $('notesButton').setAttribute('aria-expanded',String(show));
}
function renderContents() {
  const normalize = text => text.toLocaleLowerCase().replace(/[‘’ʼ']/g, '');
  const query = normalize($('contentsSearch').value.trim());
  const groups = [
    ["Getting started and the network", 0, 5],
    ["IP, domains and DNS", 6, 10],
    ["Routing, layers and transport", 11, 16],
    ["The web, HTTP and the browser", 17, 24],
    ["Security and reinforcement", 25, 30]
  ];
  let count = 0;
  $('contentsGrid').innerHTML = groups.map(([label, from, to]) => {
    const items = slides.map((s,i)=>({s,i})).filter(({s}) => {
      const topic = parseInt(s.n, 10);
      return topic >= from && topic <= to && normalize(`${s.n} ${s.title} ${s.notes} ${s.searchText || ''}`).includes(query);
    });
    count += items.length;
    if (!items.length) return '';
    return `<section class="contents-group"><h3>${label}</h3><div>${items.map(({s,i})=>`<button class="contents-item${i===current?' active':''}${s.topic?' contents-child':''}" data-go="${i}" ${i===current?'aria-current="step"':''}><b>${s.n==='00'?'↗':s.n}</b><span>${s.title}</span></button>`).join('')}</div></section>`;
  }).join('') || "<p>Nothing found. Try another word.</p>";
  $('contentsCount').textContent = `${count} / ${slides.length} slides · 30 main topics`;
}
function openContents() { $('contentsSearch').value=''; renderContents(); $('contentsDialog').showModal(); $('contentsSearch').focus(); }
async function fullscreen() {
  try { if(document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
  catch (_) { $('announcement').textContent="Full screen isn't available in this browser. Use the browser's F11 key."; }
}

document.addEventListener('click', event=>{
  const button=event.target.closest('button');
  if(!button) return;
  if(button.dataset.go!==undefined){$('contentsDialog').close();go(Number(button.dataset.go));return;}
  if(button.dataset.http) setHttp(button.dataset.http);
  if(button.dataset.method!==undefined) setMethod(Number(button.dataset.method));
  if(button.dataset.status!==undefined){ const i=Number(button.dataset.status);document.querySelectorAll('[data-status]').forEach((e,j)=>{e.classList.toggle('active',i===j);e.setAttribute('aria-pressed',String(i===j));});$('statusDetail').textContent=statuses[i][4]; }
  if(button.dataset.step!==undefined){step=Number(button.dataset.step);updateStep();startTimer();}
  if(button.dataset.security!==undefined){const i=Number(button.dataset.security);document.querySelectorAll('[data-security]').forEach((e,j)=>{e.classList.toggle('active',i===j);e.setAttribute('aria-pressed',String(i===j));});$('securityLabel').textContent=security[i][0];$('securityQuestion').textContent=security[i][2];}
  if(button.dataset.category){questionCategory=button.dataset.category;questionIndex=0;document.querySelectorAll('[data-category]').forEach(e=>{const active=e===button;e.classList.toggle('active',active);e.setAttribute('aria-pressed',String(active));});updateQuestion();}
  switch(button.dataset.action){
    case 'next':go(current+1);break;
    case 'restart':go(0);break;
    case 'step-next':advanceStep(1);break;
    case 'step-back':advanceStep(-1);break;
    case 'step-reset':step=0;updateStep();break;
    case 'answer':$('questionAnswer').hidden=!$('questionAnswer').hidden;button.textContent=$('questionAnswer').hidden?"Show the answer":"Hide the answer";button.setAttribute('aria-expanded',String(!$('questionAnswer').hidden));break;
    case 'question-next':questionIndex++;updateQuestion();break;
  }
});
$('nextButton').addEventListener('click',()=>go(current+1));
$('prevButton').addEventListener('click',()=>go(current-1));
$('playButton').addEventListener('click',togglePlayback);
$('contentsButton').addEventListener('click',openContents);
$('closeContents').addEventListener('click',()=>$('contentsDialog').close());
$('contentsDialog').addEventListener('click',e=>{if(e.target===$('contentsDialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
$('notesButton').addEventListener('click',()=>toggleNotes());
$('closeNotes').addEventListener('click',()=>toggleNotes(false));
$('fullscreenButton').addEventListener('click',fullscreen);
document.addEventListener('input',e=>{if(e.target.id==='glossarySearch')filterGlossary(e.target.value);if(e.target.id==='contentsSearch')renderContents();});
document.addEventListener('change',e=>{if(e.target.matches('[data-check]')){const i=Number(e.target.dataset.check);checked=checked.filter(x=>x!==i);if(e.target.checked)checked.push(i);updateChecks();}});
document.addEventListener('keydown',e=>{
  if(e.target.matches('input,textarea,select')||e.ctrlKey||e.metaKey||e.altKey) return;
  if($('contentsDialog').open) return;
  if(e.code==='Space'&&e.target.closest('button,a,summary')) return;
  switch(e.key){
    case 'ArrowRight':case 'PageDown':e.preventDefault();go(current+1);break;
    case 'ArrowLeft':case 'PageUp':e.preventDefault();go(current-1);break;
    case 'Home':e.preventDefault();go(0);break;
    case 'End':e.preventDefault();go(slides.length-1);break;
    case ' ':e.preventDefault();togglePlayback();break;
    case 'f':case 'F':fullscreen();break;
    case 'm':case 'M':openContents();break;
    case 'n':case 'N':toggleNotes();break;
    case 'Escape':toggleNotes(false);break;
  }
});
window.addEventListener('hashchange',()=>go(indexFromHash()));
document.addEventListener('visibilitychange',startTimer);
render();
