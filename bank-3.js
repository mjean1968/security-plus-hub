// Domain 3: Security Architecture (Days 7–10, objectives 3.1–3.4)

bq(7, "Cloud & Virtualization", "3.1", "In IaaS, who is responsible for patching the guest operating system?",
  ["The customer", "The cloud provider", "The hypervisor vendor", "Nobody; it's automatic"],
  "In IaaS the provider runs the hardware and hypervisor. Everything from the OS up is the customer's job.");
bq(7, "Cloud & Virtualization", "3.1", "Which cloud model leaves the customer responsible for the LEAST?",
  ["SaaS", "PaaS", "IaaS", "On-premises"],
  "In SaaS, the provider runs everything except your data, users, and settings.");
bq(7, "Cloud & Virtualization", "3.1", "Which describes infrastructure as code (IaC)?",
  ["Defining servers and networks in version-controlled templates that deploy the same way every time", "Writing apps in the cloud", "Running code on bare metal", "Encrypting infrastructure"],
  "IaC (Terraform, CloudFormation) makes environments repeatable and reviewable, which reduces configuration drift.");
bq(7, "Cloud & Virtualization", "3.1", "What security benefit do containers give compared with running many apps on one OS?",
  ["Each app runs isolated with only its own dependencies", "Containers can't be breached", "Containers need no patching", "Containers encrypt memory"],
  "Containers isolate processes and package minimal dependencies, though they share the host kernel.");
bq(7, "Cloud & Virtualization", "3.1", "Which architecture runs code only in response to events, with no servers for the customer to manage?",
  ["Serverless", "IaaS", "Microservices on VMs", "Mainframe"],
  "Serverless (functions) shifts server management to the provider. You secure the code and its permissions.");
bq(7, "Cloud & Virtualization", "3.1", "Why are ICS/SCADA systems hard to secure?",
  ["They run for decades, often can't be patched, and availability comes first", "They always use encryption", "They're never networked", "They run modern OSes"],
  "Long lifecycles and the cost of downtime mean segmentation is often the main protection.");
bq(7, "Cloud & Virtualization", "3.1", "What does software-defined networking (SDN) separate?",
  ["The control plane from the data plane", "Users from devices", "IPv4 from IPv6", "Encryption from hashing"],
  "SDN centralizes control (decisions) apart from the forwarding hardware.");
bq(7, "Cloud & Virtualization", "3.1", "What is the MAIN security challenge with embedded systems and RTOS devices?",
  ["Limited resources and few update or hardening options", "Too many security features", "They're always cloud managed", "They can't connect to networks"],
  "Constrained hardware leaves little room for agents, encryption, or regular patches.");
bq(8, "Network Security Design", "3.2", "A firewall has three interfaces: internet, a network of public web servers, and the internal LAN. What architecture is this?",
  ["A screened subnet (DMZ)", "An air gap", "A jump server", "A VPN"],
  "Public-facing servers sit in a separate zone so a compromise there doesn't expose the LAN.");
bq(8, "Network Security Design", "3.2", "Admins must reach servers in a secure zone only through one hardened, monitored host. What is that host called?",
  ["A jump server (jump box)", "A proxy server", "A load balancer", "A honeypot"],
  "Jump servers concentrate admin access in one place you can control and log.");
bq(8, "Network Security Design", "3.2", "A device sits inline and can block traffic as it passes through. What is this called?",
  ["Active, inline deployment (like an IPS)", "Passive tap", "Port mirroring", "SPAN"],
  "Inline devices can block. Taps and SPAN ports only copy traffic to sensors.");
bq(8, "Network Security Design", "3.2", "If a firewall fails, which setting keeps traffic blocked instead of letting it all through?",
  ["Fail-closed", "Fail-open", "Fail-safe for availability", "Bypass mode"],
  "Fail-closed (fail-secure) favors security. Fail-open favors availability.");
bq(8, "Network Security Design", "3.2", "Which firewall type makes decisions at layer 7 and understands applications (for example, telling Facebook chat from Facebook games)?",
  ["Next-generation firewall (NGFW)", "Packet-filtering firewall", "Stateless ACL", "Circuit-level gateway"],
  "NGFWs inspect application-layer data and identify the application in use.");
bq(8, "Network Security Design", "3.2", "Which device inspects HTTP traffic specifically to block attacks like SQL injection and XSS?",
  ["A web application firewall (WAF)", "A stateful firewall", "A NAC", "A router ACL"],
  "WAFs understand web requests and filter application-layer attacks.");
bq(8, "Network Security Design", "3.2", "Remote workers need an encrypted tunnel to the corporate network. Which TWO technologies are commonly used? (Choose two.)", 2,
  ["IPsec VPN", "TLS/SSL VPN", "SNMPv1", "Telnet"],
  "IPsec and TLS are the two common VPN foundations.");
bq(8, "Network Security Design", "3.2", "What does SD-WAN provide?",
  ["Centrally managed routing across many WAN links, such as broadband, LTE, and MPLS", "Wireless encryption", "Endpoint antivirus", "Certificate issuance"],
  "SD-WAN picks paths across links in software. It often pairs with SASE for security.");
bq(8, "Network Security Design", "3.2", "Which model delivers network security (SWG, CASB, ZTNA, firewall) as a cloud service at the edge?",
  ["SASE", "SCADA", "SOAR", "SIEM"],
  "Secure Access Service Edge combines networking and security in the cloud.");
bq(8, "Network Security Design", "3.2", "802.1X port security relies on which component to check credentials?",
  ["An authentication server, typically RADIUS", "A DHCP server", "A DNS server", "A proxy"],
  "The switch (authenticator) passes EAP to RADIUS before it opens the port.");
bq(9, "Data Protection", "3.3", "Data moving across the network between two servers is in which state?",
  ["In transit (in motion)", "At rest", "In use", "Archived"],
  "Data being sent is in transit. TLS and IPsec protect it.");
bq(9, "Data Protection", "3.3", "Data loaded into RAM and being processed is in which state?",
  ["In use", "At rest", "In transit", "Sovereign"],
  "Data in use is hardest to protect. Secure enclaves and memory encryption help.");
bq(9, "Data Protection", "3.3", "Laws requiring that citizens' data stay in their own country are about what?",
  ["Data sovereignty / geographic restrictions", "Data masking", "Tokenization", "Retention"],
  "Sovereignty means data is subject to the laws of the country where it's stored.");
bq(9, "Data Protection", "3.3", "Which classification is usually the MOST restrictive for commercial organizations?",
  ["Confidential / restricted", "Public", "Internal", "Sensitive"],
  "Labels vary, but confidential/restricted data gets the strongest protection.");
bq(9, "Data Protection", "3.3", "What is the purpose of labeling data by classification?",
  ["To apply the right protection, such as DLP rules and access controls, for each data type", "To speed up backups", "To compress data", "To speed up databases"],
  "Labels tell people and tools how to handle the data. DLP needs data classified first.");
bq(9, "Data Protection", "3.3", "Which method makes data USELESS to anyone who doesn't have the key, while authorized users can still get the original back?",
  ["Encryption", "Hashing", "Masking", "Steganography"],
  "Encryption is reversible with the key. Hashing isn't reversible.");
bq(10, "Resilience & Recovery", "3.4", "Which backup site has hardware, network, and up-to-date data, ready to take over almost immediately?",
  ["Hot site", "Warm site", "Cold site", "Mobile site"],
  "Hot = ready now. Warm = hardware but needs data. Cold = space and power only.");
bq(10, "Resilience & Recovery", "3.4", "A company has a building with power and cooling but no equipment as its recovery location. What is it?",
  ["A cold site", "A hot site", "A warm site", "A cloud region"],
  "Cold sites are cheapest and slowest to bring online.");
bq(10, "Resilience & Recovery", "3.4", "Which backup type copies only the changes since the LAST backup of any kind, making restores the slowest?",
  ["Incremental", "Differential", "Full", "Snapshot"],
  "Restoring needs the full backup plus every incremental after it. A differential restore needs just the full plus the latest differential.");
bq(10, "Resilience & Recovery", "3.4", "Which RAID level stripes data with parity across 3+ disks and survives one disk failure?",
  ["RAID 5", "RAID 0", "RAID 1", "RAID 10 with two disks"],
  "RAID 5 = striping plus distributed parity. RAID 0 has no redundancy, and RAID 1 is mirroring.");
bq(10, "Resilience & Recovery", "3.4", "Which TWO items handle short power problems and longer outages? (Choose two.)", 2,
  ["UPS", "Generator", "Load balancer", "Surge protector only"],
  "A UPS bridges seconds to minutes; generators run for hours or days.");
bq(10, "Resilience & Recovery", "3.4", "What makes a backup resistant to ransomware?",
  ["Immutable or offline (air-gapped) copies that malware can't change", "More frequent full backups on the same share", "Compression", "Storing backups on the file server"],
  "If ransomware can reach the backup, it encrypts the backup too.");
bq(10, "Resilience & Recovery", "3.4", "Spreading traffic across several servers so one failure doesn't take the service down is called what?",
  ["Load balancing / clustering (high availability)", "Multipathing", "Journaling", "Snapshots"],
  "High availability removes single points of failure.");
bq(10, "Resilience & Recovery", "3.4", "Which test actually fails production over to the secondary site?",
  ["A failover test", "A tabletop exercise", "A simulation", "A plan review"],
  "Tabletops only talk it through, and simulations practice without touching production. A failover test does it for real.");
bq(10, "Resilience & Recovery", "3.4", "What does journaling MAINLY improve?",
  ["The RPO: less data is lost because recent transactions can be replayed", "The MTBF", "The RTO only", "Power redundancy"],
  "Journals record changes continuously, so you can recover to a point close to the failure.");
bq(10, "Resilience & Recovery", "3.4", "All of a company's internet traffic goes through one link. What is this?",
  ["A single point of failure", "Load balancing", "High availability", "Multipathing"],
  "One link failing takes everything down. Add a second ISP or path.");
