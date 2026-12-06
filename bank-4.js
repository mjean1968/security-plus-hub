// Domain 4: Security Operations (Days 11–16, objectives 4.1–4.9)

// ── 4.1 / 4.2 ──
bq(11, "Secure Baselines", "4.1", "What is a standard, secure starting configuration applied to every new device called?",
  ["A baseline configuration", "A setup guide", "A golden ticket", "A preinstall checklist"],
  "Baselines are established, deployed, and then maintained.");
bq(11, "Secure Baselines", "4.1", "After choosing the CIS benchmark that matches its Linux distribution, what should a team do NEXT?",
  ["Review it and adjust settings that don't fit the organization", "Deploy it straight to production", "Install SELinux first", "Pick a deployment tool"],
  "Benchmarks are a starting point. Tailor them before testing and deploying.");
bq(11, "Secure Baselines", "4.1", "What is a CIS benchmark?",
  ["A set of recommended secure configuration settings for a product", "A performance test", "A vulnerability database", "A list of default insecurities"],
  "CIS benchmarks are consensus hardening guides.");
bq(11, "Secure Baselines", "4.1", "Which tool is BEST for deploying and maintaining a secure Windows baseline across an entire domain?",
  ["Group Policy", "Manual configuration", "One-off scripts", "Task Manager"],
  "GPOs push and continuously re-apply settings to domain-joined machines.");
bq(11, "Secure Baselines", "4.1", "Making sure services like echo, rsh, and telnet aren't enabled is an example of what?",
  ["Hardening a Linux system", "Preventing SQL injection", "Hardening Windows", "Patching"],
  "Turning off legacy and insecure services is classic Linux hardening.");
bq(11, "Secure Baselines", "4.1", "Turning off unneeded services, applying the baseline, and patching a server before deployment is called what?",
  ["OS hardening", "Configuration drift", "Endpoint lockdown", "Security uplift"],
  "Hardening reduces the attack surface before the system goes live.");
bq(11, "Secure Baselines", "4.1", "With no known vulnerabilities on the routers, which hardening gives the BIGGEST benefit?",
  ["Disable unnecessary services", "Move management to a VLAN", "Install the newest patch", "Enable SNMP logging"],
  "Every service that isn't running is attack surface that's gone.");
bq(11, "Secure Baselines", "4.1", "Why configure NTP authentication on network switches?",
  ["To make sure time comes from a trusted source", "To encrypt logs", "To stop time capture", "To enable NTP"],
  "Accurate, trusted time keeps logs and certificates reliable.");
bq(11, "Secure Baselines", "4.1", "Old ICS/SCADA devices can't be updated. Which hardening options are MOST likely available? (Choose two.)", 2,
  ["Isolation", "Segmentation", "Host-based firewalls", "Host-based IPS"],
  "You usually can't install software on them, so protect them from the network side.");
bq(11, "Secure Baselines", "4.1", "What is the common challenge when hardening IoT devices?",
  ["They have few security options", "They can't run current OSes", "Benchmarks are outdated", "Management tools only support new devices"],
  "Many IoT devices expose almost no security settings.");
bq(11, "Secure Baselines", "4.1", "For a SaaS application, which hardening is the customer MOST able to do?",
  ["Least privilege for user accounts and roles", "Host firewalls", "OS configuration", "Physical security"],
  "In SaaS the customer controls identity and access settings, not the infrastructure.");
bq(11, "Mobile & Wireless", "4.1", "Which deployment model gives the organization the LEAST control and the user the MOST choice?",
  ["BYOD", "COPE", "CYOD", "COBO"],
  "Bring your own device: the user owns the device and picks it.");
bq(11, "Mobile & Wireless", "4.1", "Staff pick from a list of approved devices the company buys and manages. Which model is this?",
  ["CYOD", "BYOD", "COPE", "VDI"],
  "Choose your own device = a choice from a list, but company-owned.");
bq(11, "Mobile & Wireless", "4.1", "Under COPE, what can an employee do?",
  ["Use a company-provided device for work and reasonable personal use", "Choose any device", "Use only their own device", "Use it for business only"],
  "Corporate-owned, personally enabled.");
bq(11, "Mobile & Wireless", "4.1", "Which MDM technology BEST keeps company apps and data separate on personal BYOD phones?",
  ["Containerization", "Full-device encryption", "Remote wipe of the whole device", "Storage segmentation alone"],
  "A managed container can be secured and wiped without touching personal data.");
bq(11, "Mobile & Wireless", "4.1", "Which MDM feature stops corporate devices from working outside company buildings?",
  ["Geofencing", "IP filtering", "Patch management", "Push notifications"],
  "Geofencing applies policy based on the device's location.");
bq(11, "Mobile & Wireless", "4.1", "Which MDM feature pushes the company's standard marketing documents to every phone?",
  ["Content management", "Application management", "Remote wipe", "Push notifications"],
  "Content management distributes and controls documents and data.");
bq(11, "Mobile & Wireless", "4.1", "Which is NOT a mobile hardening step?",
  ["Jailbreaking the device", "Disabling unused Bluetooth", "Strong screen lock", "Installing updates"],
  "Jailbreaking removes OS security. It's the opposite of hardening.");
bq(11, "Mobile & Wireless", "4.1", "A stolen company phone led to a breach. What would have prevented it MOST effectively?",
  ["Full-device encryption enforced by MDM", "A firewall change", "A DLP rule", "A URL filter"],
  "Encryption plus a passcode makes the stolen phone's data unreadable.");
bq(11, "Mobile & Wireless", "4.1", "Which is the MOST secure Wi-Fi connection?",
  ["WPA3-Enterprise", "WPA3-Personal", "WPA2-Personal", "WEP"],
  "Enterprise mode uses individual credentials through 802.1X, on top of WPA3's encryption.");
bq(11, "Mobile & Wireless", "4.1", "What makes WPA3-Personal stronger than WPA2-PSK?",
  ["SAE (Simultaneous Authentication of Equals) replaces the PSK handshake", "PKI", "TLS", "EAP"],
  "SAE resists offline dictionary attacks against the passphrase.");
bq(11, "Mobile & Wireless", "4.1", "WPA3-Enterprise authenticates users after association with which technology?",
  ["802.1X", "LDAP", "Kerberos", "SAML"],
  "802.1X carries EAP to a RADIUS server.");
bq(11, "Mobile & Wireless", "4.1", "Which EAP method gives the strongest authentication for WPA3-Enterprise?",
  ["EAP-TLS (certificates on both sides)", "LEAP", "EAP-PSK", "EAP-MD5"],
  "Mutual certificate authentication resists credential theft. LEAP is broken.");
bq(11, "Mobile & Wireless", "4.1", "Which encryption protects WPA3 data over the air?",
  ["AES", "3DES", "RC4", "SHA-256"],
  "WPA3 uses AES (GCMP/CCMP). SHA-256 is a hash, not a cipher.");
bq(11, "Mobile & Wireless", "4.1", "What should a team do FIRST when designing access point placement and planning for RF interference?",
  ["Conduct a site survey", "Contact the FCC", "Turn off all APs", "Port scan"],
  "Site surveys measure the RF environment and coverage needs.");
bq(11, "Mobile & Wireless", "4.1", "What shows Wi-Fi signal strength across a floor plan visually?",
  ["A heat map", "A war walk", "An SSID plot", "A spectrum chart"],
  "Heat maps color-code coverage, so weak spots stand out.");
bq(11, "Mobile & Wireless", "4.1", "What's the BEST way to secure data sent over a cellular connection?",
  ["Use a VPN", "Make sure it's on the carrier's towers", "Patch the phone", "Apply a baseline"],
  "You don't control the carrier's network. Encrypt end to end.");
bq(11, "Mobile & Wireless", "4.1", "Which is a legitimate Bluetooth security concern?",
  ["Bluejacking and bluesnarfing", "Bluetooth has no encryption", "Short range", "Fingerprinting only"],
  "Unsolicited messages and data theft are real Bluetooth risks.");
bq(11, "Application Security", "4.1", "An app accepts only numbers within set ranges, with length limits and allowed-value lists. What is this?",
  ["Input validation", "Schema validation only", "String injection", "Buffer overflow prevention only"],
  "Checking type, length, range, and allowed values is input validation.");
bq(11, "Application Security", "4.1", "Which is NOT an input validation best practice?",
  ["Doing validation only on the client", "Validating on a trusted server", "Validating all client data", "Checking types and ranges"],
  "Client-side checks are easy to bypass. The server must validate.");
bq(11, "Application Security", "4.1", "What does the Secure attribute on a cookie do?",
  ["Makes sure the cookie is only sent over HTTPS", "Encrypts it on disk", "Stores it on the server", "Deletes it after use"],
  "Secure = HTTPS only. HttpOnly blocks JavaScript access.");
bq(11, "Application Security", "4.1", "A developer manually reviews source code for flaws before it's built. What is this?",
  ["Static analysis", "Dynamic analysis", "Fuzzing", "Penetration testing"],
  "Static analysis examines code without running it.");
bq(11, "Application Security", "4.1", "Fuzzing is an example of what?",
  ["Dynamic analysis", "Static analysis", "Code review", "Threat modeling"],
  "Fuzzers throw random or malformed input at running software.");
bq(11, "Application Security", "4.1", "Which testing method BEST checks that business logic is handled correctly?",
  ["Static code analysis / review", "Fuzzing", "Baselining", "Version control"],
  "Logic flaws need someone to understand what the code is supposed to do. Random input rarely finds them.");
bq(11, "Application Security", "4.1", "Where should suspicious malware be run to see everything it does safely?",
  ["In a sandbox", "On a production PC", "On a honeypot", "Nowhere"],
  "Sandboxes isolate execution so behavior can be watched without risk.");
bq(11, "Application Security", "4.1", "Which open-source tool runs and analyzes malware in an automated sandbox?",
  ["Cuckoo", "strings", "Sn1per", "scanless"],
  "Cuckoo Sandbox detonates samples and reports their behavior.");
bq(11, "Application Security", "4.1", "Code is in its final pre-production environment, which matches production. Which environment is this?",
  ["Staging", "Development", "Test", "Production"],
  "Staging mirrors production for final validation.");
bq(11, "Application Security", "4.1", "How should access to a paid API be limited and tracked per customer?",
  ["API keys issued to each customer", "Firewall rules by IP", "Shared passwords", "An IPS"],
  "Keys identify, authorize, and meter each client.");
bq(11, "Asset Management", "4.2", "A company acquires a firm with no asset inventory. What's the hardware-security concern?",
  ["Nobody can tell if systems are missing", "No warranty", "Scans won't run", "Lifecycle management"],
  "You can't protect, or notice the loss of, assets you don't know about.");
bq(11, "Asset Management", "4.2", "Equipment over $500 gets an RFID tag. Which policy usually requires this?",
  ["Asset management", "Change management", "Acceptable use", "Incident response"],
  "Tagging and tracking assets is asset management.");
bq(11, "Asset Management", "4.2", "What role do port scans play in asset tracking?",
  ["Enumerating assets on the network", "Tracking versions", "Providing OSINT", "None"],
  "Scans discover devices, including ones missing from the inventory.");
bq(11, "Asset Management", "4.2", "Which is NOT part of asset tracking?",
  ["Sanitization", "Identifying owners", "Recording acquisition dates", "Data classification"],
  "Sanitization belongs to disposal, not tracking.");
bq(11, "Asset Management", "4.2", "A disposal vendor must prove drives were destroyed properly. What should be requested?",
  ["A certificate of destruction (certification)", "A data retention policy", "Photos", "A device log"],
  "Certification is formal proof of sanitization or destruction.");
bq(11, "Asset Management", "4.2", "How can data be made certainly unrecoverable on SSDs?",
  ["Physical destruction (shredding)", "Zero-wiping", "Reformatting", "Degaussing"],
  "Wear leveling defeats overwriting, and degaussing doesn't work on flash.");
bq(11, "Asset Management", "4.2", "Which is NOT a valid way to sanitize a hard drive?",
  ["Quick formatting", "Degaussing", "Physical destruction", "Overwriting with zeros"],
  "A quick format only removes the file table. The data stays.");
bq(11, "Asset Management", "4.2", "Which situation makes data recovery LEAST possible?",
  ["The disk was degaussed", "A file was deleted", "A quick format", "A smaller file overwrote a larger one"],
  "Degaussing scrambles the magnetic domains on a hard drive.");

// ── 4.3 ──
bq(12, "Vulnerability Management", "4.3", "A scanner flags Apache as vulnerable, but the server is fully patched (distros backport fixes). What happened?",
  ["A false positive", "A false negative", "Update failure", "Version mismatch only"],
  "The scanner reported a problem that isn't there.");
bq(12, "Vulnerability Management", "4.3", "An up-to-date scanner misses a vulnerability the admin knows is present. What is this?",
  ["A false negative", "A false positive", "A silent patch", "A missing update"],
  "A real problem went undetected.");
bq(12, "Vulnerability Management", "4.3", "Which scan gives the MOST insight into vulnerabilities on systems?",
  ["Authenticated (credentialed) scans", "Unauthenticated scans", "Port scans", "Penetration tests only"],
  "Logging in lets the scanner see installed patches and configurations.");
bq(12, "Vulnerability Management", "4.3", "CVE is an example of what kind of feed or source?",
  ["A vulnerability feed (a common list of identifiers)", "A threat actor feed", "An infrastructure list", "An exploit kit"],
  "CVE gives each publicly known vulnerability a unique ID.");
bq(12, "Vulnerability Management", "4.3", "What THREE metric groups make up a CVSS score?",
  ["Base, temporal (threat), environmental", "Scope, impact, environmental", "Risk, threat, impact", "Time, risk, scope"],
  "Base = the flaw itself; temporal/threat = exploit maturity; environmental = your context. (CVSS 4.0 renames temporal as \"threat\" and adds a supplemental group.)");
bq(12, "Vulnerability Management", "4.3", "A vulnerability scores 3.0 in CVSS. What is it?",
  ["Low severity", "Medium", "High", "Critical"],
  "0.1–3.9 low, 4.0–6.9 medium, 7.0–8.9 high, 9.0–10 critical.");
bq(12, "Vulnerability Management", "4.3", "Which prioritization accounts for the organization's OWN situation?",
  ["CVSS scores that include environmental metrics", "CVSS base scores", "Vendor severity", "Alphabetical order"],
  "Environmental metrics adjust the score to how the asset matters to you.");
bq(12, "Vulnerability Management", "4.3", "The percentage of an asset's value lost in an incident is called what?",
  ["Exposure factor", "ALE", "Depreciation", "ARO"],
  "EF × asset value = SLE.");
bq(12, "Vulnerability Management", "4.3", "Someone reports a flaw to a vendor's program and receives $10,000. What is this?",
  ["A bug bounty", "A ransom", "A zero-day sale", "Responsible disclosure fee"],
  "Bug bounties pay researchers for valid findings.");
bq(12, "Vulnerability Management", "4.3", "Bug bounty programs are a type of what?",
  ["Responsible disclosure program", "Contracted pentest", "Third-party bounty", "Threat feed"],
  "They give researchers a sanctioned way to report flaws.");
bq(12, "Vulnerability Management", "4.3", "Information gathered from publicly available sources for intelligence is called what?",
  ["OSINT", "OPSEC", "STIX", "ELINT"],
  "Open-source intelligence.");
bq(12, "Vulnerability Management", "4.3", "A paid, vetted-subscriber-only threat feed is what kind of intelligence?",
  ["Proprietary (third-party commercial)", "OSINT", "Government", "Dark web"],
  "Closed, paid sources are proprietary.");
bq(12, "Vulnerability Management", "4.3", "A hospital uses threat data from Health-ISAC. What type of source is this?",
  ["An information-sharing organization", "OSINT", "Dark web", "Proprietary vendor"],
  "ISACs share threat intelligence within an industry.");
bq(12, "Vulnerability Management", "4.3", "A researcher uses Tor to browse breach-dump sites run by threat actors. What source is this?",
  ["The dark web", "An ISAC", "Proprietary feed", "Threat map"],
  "Hidden services reached through Tor are the dark web.");
bq(12, "Vulnerability Management", "4.3", "Which process checks open-source dependencies for known-vulnerable versions?",
  ["Package monitoring (SCA)", "Port scanning", "Static analysis of your own code", "Fagan inspection"],
  "Software composition analysis tracks the packages you use and their CVEs.");
bq(12, "Vulnerability Management", "4.3", "Unsupported building-automation IoT devices are moved to a protected VLAN behind a jump server. Which remediation is this?",
  ["A compensating control", "Patching", "Insurance", "An exemption"],
  "There's no patch, so other controls reduce the risk.");
bq(12, "Vulnerability Management", "4.3", "An unpatchable critical server crashes every time it's scanned. What's the BEST course?",
  ["Document an exemption, exclude it from automated scans, and add compensating controls", "Report it and demand immediate replacement", "Unplug it", "Buy insurance only"],
  "Formal exceptions plus compensating controls manage risk you can't remove.");
bq(12, "Vulnerability Management", "4.3", "After patching a critical vulnerability, what usually comes next to confirm it worked?",
  ["Rescan", "Reboot", "Audit", "Mark as false positive"],
  "A rescan validates the remediation.");
bq(12, "Vulnerability Management", "4.3", "How can a company PROVE to customers that remediation in its card environment is complete?",
  ["Have third-party auditors validate the remediation", "Send its own rescan reports", "Let customers scan it", "Compare its own scans"],
  "Independent validation carries the most weight for attestation.");
bq(12, "Vulnerability Management", "4.3", "Which is NOT a technical control for addressing a vulnerability?",
  ["Insurance", "Patching", "Segmentation", "Firewalling"],
  "Insurance transfers financial risk. It doesn't fix anything.");
bq(12, "Vulnerability Management", "4.3", "A scan reports a service on TCP 8080. What is it MOST likely?",
  ["HTTP (alternate web port)", "SSH", "RDP", "MySQL"],
  "8080 is the common alternate HTTP port.");
bq(12, "Vulnerability Management", "4.3", "A scan finds TCP 22 and 443 open. What services are these?",
  ["SSH and HTTPS", "Telnet and HTTP", "FTP and SMB", "SSH and SMB"],
  "22 = SSH, 443 = HTTPS.");
bq(12, "Vulnerability Management", "4.3", "Which port does secure LDAP (LDAPS) use?",
  ["636", "389", "443", "53"],
  "389 is plain LDAP; 636 is LDAP over TLS.");
bq(12, "Vulnerability Management", "4.3", "Which is the MINIMUM firewall opening to let web servers reach MS SQL in the internal zone?",
  ["TCP 1433", "TCP 3389 and 1433", "TCP 8080", "TCP 139 and 445"],
  "Only open what's needed: SQL Server's port.");
bq(12, "Vulnerability Management", "4.3", "Nessus is what kind of tool?",
  ["Vulnerability scanner", "Fuzzer", "WAF", "Protocol analyzer"],
  "Nessus (and OpenVAS) scan for known vulnerabilities.");
bq(12, "Vulnerability Management", "4.3", "What should be done FIRST to pick the best fix for a vulnerability in a scan report?",
  ["Read the CVE details and the vendor's advisory", "Disable the web server", "Upgrade everything", "Disable the service"],
  "Understand the issue and the recommended fix before acting.");

// ── 4.4 ──
bq(13, "Monitoring & Alerting", "4.4", "Which tool aggregates logs, correlates them automatically, and reports?",
  ["A SIEM", "MDM", "A jump server", "SDN"],
  "Correlation across sources is the SIEM's core job.");
bq(13, "Monitoring & Alerting", "4.4", "Failed-login alerts page the team constantly because of normal typos. What should they do next?",
  ["Tune the alerts (thresholds and conditions)", "Disable them", "Move them to email", "Ignore them"],
  "Tuning cuts false positives so real alerts get attention.");
bq(13, "Monitoring & Alerting", "4.4", "Which SIEM view shows whether malware infections are above normal this week?",
  ["Trends dashboard", "Alerts dashboard", "Sensors dashboard", "Bandwidth dashboard"],
  "Trends compare current levels against the baseline over time.");
bq(13, "Monitoring & Alerting", "4.4", "The antimalware tool moves infected files to a safe location without deleting them. What setting is this?",
  ["Quarantine", "Purge", "Retention", "Deep freeze"],
  "Quarantine isolates the file for later analysis or restore.");
bq(13, "Monitoring & Alerting", "4.4", "What helps measure and monitor security settings against NIST 800-53 controls?",
  ["SCAP", "CVSS", "SAML", "CVE"],
  "SCAP standardizes automated configuration checking.");
bq(13, "Monitoring & Alerting", "4.4", "What shows how much bandwidth was used and where traffic went during an incident?",
  ["NetFlow", "A firewall alone", "DLP", "Packet flow"],
  "Flow data records who talked to whom, how much, and when.");
bq(13, "Monitoring & Alerting", "4.4", "Which is NOT a flow-monitoring technology?",
  ["IPsec", "NetFlow", "sFlow", "IPFIX"],
  "IPsec is a VPN protocol.");
bq(13, "Monitoring & Alerting", "4.4", "Which tool collects logs but is NOT a flow monitor?",
  ["NXLog", "NetFlow", "IPFIX", "sFlow"],
  "NXLog is a log shipper, not a source of traffic flows.");
bq(13, "Monitoring & Alerting", "4.4", "Tools like PRTG and Cacti poll SNMP to provide what?",
  ["Bandwidth and device monitoring", "Authentication logs", "Email metadata", "Forensic images"],
  "SNMP polling graphs interface and device performance.");
bq(13, "Monitoring & Alerting", "4.4", "Which protocol manages network devices while protecting configuration data with authentication and encryption?",
  ["SNMPv3", "SNMPv1", "TLS only", "RADIUS"],
  "v1 and v2c use cleartext community strings. v3 adds auth and encryption.");
bq(13, "Monitoring & Alerting", "4.4", "Which tool stops sensitive data like SSNs from leaving systems and networks?",
  ["DLP", "SIEM", "Stateful firewall", "OEM"],
  "Data loss prevention inspects and blocks sensitive data in motion.");
bq(13, "Monitoring & Alerting", "4.4", "What must usually happen BEFORE data can be protected by DLP?",
  ["Classifying and tagging the data", "Hashing it", "Encrypting it", "Applying MAC"],
  "DLP rules key off the data's type or label.");
bq(13, "Monitoring & Alerting", "4.4", "A logon-auditing policy logs only FAILURE events. What's the concern?",
  ["Successful logons aren't logged", "Logs fill too fast", "Failures aren't logged", "Policy won't apply"],
  "Attackers with valid credentials succeed, and those logins go unrecorded.");
bq(13, "Monitoring & Alerting", "4.4", "A malware hash from a feed is MOST useful through which tool?",
  ["EDR", "Firewall", "System logs", "Router"],
  "EDR sees the files on endpoints and can match their hashes.");

// ── 4.5 ──
bq(14, "Firewalls & Filtering", "4.5", "Which iptables rule drops SSH from 10.0.10.0/24 to this host?",
  ["iptables -A INPUT -p tcp --dport 22 -s 10.0.10.0/24 -j DROP", "iptables -A OUTPUT -p udp --dport 22 -s 10.0.10.0/24 -j DROP", "iptables -D INPUT -p tcp --dport 21 -s 10.0.10.0/24 -j DROP", "iptables -A INPUT -p udp --dport 22 -j BLOCK"],
  "Append (-A) to INPUT, TCP port 22, source subnet, target DROP.");
bq(14, "Firewalls & Filtering", "4.5", "An ACL reads: deny tcp any any eq http; permit ip any any; deny tcp any any eq https. What does it do?",
  ["Blocks HTTP only (the HTTPS deny never matches)", "Blocks HTTP and HTTPS", "Blocks web attacks", "Inspects web traffic"],
  "Rules are processed top-down. \"Permit ip any any\" matches HTTPS before the last line.");
bq(14, "Firewalls & Filtering", "4.5", "Which cloud feature acts like a virtual firewall for instances?",
  ["Security groups", "Dynamic resource allocation", "VPC endpoints", "Instance awareness"],
  "Security groups allow or deny traffic to cloud instances.");
bq(14, "Firewalls & Filtering", "4.5", "Chrome must be allowed through Windows Defender Firewall. What rule is needed?",
  ["Add Chrome as an allowed application", "Allow inbound 80/443 from the internet", "Allow outbound 80/443 only", "All of these"],
  "Host firewalls are often application-based. Allow the app.");
bq(14, "Firewalls & Filtering", "4.5", "Which detection method BEST identifies new, unknown attacks?",
  ["Anomaly/behavior-based detection", "Signature-based", "IP-based", "Port-based"],
  "Signatures only match attacks already known.");
bq(14, "Firewalls & Filtering", "4.5", "What does an IPS need to build a signature for a new SQL injection attack?",
  ["The SQL code/payload pattern used", "The source IP", "The source port", "A file hash"],
  "Signatures match content in the traffic.");
bq(14, "Firewalls & Filtering", "4.5", "Which web filtering capability uses the most current threat data?",
  ["Reputation services", "URL scanning only", "Agent-based filtering", "Static category lists"],
  "Reputation feeds update constantly as new malicious sites appear.");
bq(14, "Firewalls & Filtering", "4.5", "A phishing email with a malicious link is still in inboxes and can't be removed. What protects users FASTEST?",
  ["DNS filtering to block the link's domain", "Disconnect the internet", "Block the sender's IP", "Turn on email reputation"],
  "Blocking resolution of the domain stops every click at once.");
bq(14, "Firewalls & Filtering", "4.5", "Which tool provides mandatory access control on Linux?",
  ["SELinux", "Group Policy", "CIS benchmarks", "Containers"],
  "SELinux (and AppArmor) enforce MAC policies.");
bq(14, "Firewalls & Filtering", "4.5", "How should an unsecure protocol be protected in transit on the LAN?",
  ["Wrap it in TLS", "Use SD-WAN", "Encrypt files with AES", "Hash with SHA-1"],
  "TLS tunneling (stunnel and similar) adds encryption to cleartext protocols.");
bq(14, "Firewalls & Filtering", "4.5", "Telnet, rsh, and FTP have what in common?",
  ["They are unsecure (cleartext) protocols", "They're file transfer protocols", "They're core protocols", "They're encrypted"],
  "Replace them with SSH and SFTP.");
bq(14, "Email Security", "4.5", "Which email framework lists the servers allowed to send mail for a domain?",
  ["SPF", "DKIM", "DMARC", "S/MIME"],
  "SPF is a DNS record of authorized sending IPs.");
bq(14, "Email Security", "4.5", "Which email framework lets receiving servers verify, with a digital signature, that a message came from the domain and wasn't altered?",
  ["DKIM", "SPF", "DMARC", "SMTP"],
  "DKIM signs messages, and the public key is published in DNS.");
bq(14, "Email Security", "4.5", "Which tells receiving servers to reject mail that fails SPF/DKIM checks, and reports back?",
  ["DMARC", "SPF", "DKIM", "TLS"],
  "DMARC sets the policy (none/quarantine/reject) and sends reports.");
bq(14, "Email Security", "4.5", "Which device applies policy and anti-phishing defenses BEFORE mail reaches users?",
  ["An email security gateway", "A WAF", "A DKIM appliance", "A proxy"],
  "Gateways filter spam, malware, and phishing at the perimeter.");
bq(14, "Email Security", "4.5", "SSNs were emailed out by an attacker. What stops more leaks while business continues normally?",
  ["A DLP rule blocking SSNs in email", "Blocking all outbound mail", "An IDS rule", "Gateway antimalware"],
  "DLP targets just the sensitive content.");
bq(14, "Endpoint & NAC", "4.5", "A NAC that recognizes devices by hardware address can be bypassed how?",
  ["MAC cloning", "Spoofing an IP", "DoS on the NAC", "It can't be"],
  "MAC addresses are easy to fake. Stronger NAC uses 802.1X with certificates.");
bq(14, "Endpoint & NAC", "4.5", "A NAC must keep unpatched systems off the network and see full details on configuration, AV, and patches. Which type?",
  ["Agent-based, pre-admission", "Agentless, pre-admission", "Agentless, post-admission", "Agent-based, post-admission"],
  "Agents give deep posture data. Pre-admission checks before the device connects.");
bq(14, "Endpoint & NAC", "4.5", "Which tool detects ransomware by behavior and gives a dashboard of endpoint activity?",
  ["EDR", "IPS", "NAC", "DLP"],
  "EDR records endpoint behavior and enables response.");
bq(14, "Endpoint & NAC", "4.5", "Which is NOT one of EDR's main visibility components?",
  ["Malware analysis", "Data search", "Data exploration", "Suspicious activity detection"],
  "EDR's core is collecting, searching, and exploring endpoint data and detecting suspicious activity. Deep malware analysis is a separate discipline.");
bq(14, "Endpoint & NAC", "4.5", "Which tool alerts when files on a web server are changed?",
  ["File integrity monitoring", "Drive encryption", "File availability monitoring", "DLP"],
  "FIM hashes files and reports any change.");
bq(14, "Endpoint & NAC", "4.5", "What uses machine learning to spot users behaving abnormally?",
  ["UEBA", "SIEM alone", "DMARC", "EDR only"],
  "User and entity behavior analytics baselines normal activity and flags deviations.");
bq(14, "Endpoint & NAC", "4.5", "For the BEST malware coverage, how should antivirus be deployed?",
  ["One vendor on all PCs and servers, for visibility and support", "Multiple vendors on every system", "Different vendors on PCs and servers", "Workstations only"],
  "One managed product gives central visibility. Running multiple AV engines on one host causes conflicts.");

// ── 4.6 ──
bq(15, "Identity & Access", "4.6", "Users at a lower level must not see data at a higher level. Which access model fits?",
  ["MAC", "DAC", "RBAC", "SAML"],
  "Mandatory access control enforces labels and clearances.");
bq(15, "Identity & Access", "4.6", "Which model uses labels such as Confidential and Secret?",
  ["MAC", "RBAC", "DAC", "ABAC"],
  "MAC = labels and clearances set by policy.");
bq(15, "Identity & Access", "4.6", "Users can set permissions on their own shared folders. Which model is this?",
  ["DAC", "MAC", "RBAC", "ABAC"],
  "Discretionary: the owner decides.");
bq(15, "Identity & Access", "4.6", "Which access control do Windows NTFS and standard Linux permissions use by default?",
  ["DAC", "MAC", "RBAC", "Rule-based"],
  "Owners control their files' permissions.");
bq(15, "Identity & Access", "4.6", "Which model grants permissions based on job position?",
  ["RBAC", "MAC", "DAC", "ABAC"],
  "Role-based: permissions attach to roles, and users get roles.");
bq(15, "Identity & Access", "4.6", "Access is granted because the user is a data steward, during 8–5, from a compliant known workstation. Which model?",
  ["ABAC", "RBAC", "Rule-based", "MAC"],
  "Combining several attributes (role, time, device posture) is attribute-based.");
bq(15, "Identity & Access", "4.6", "Remote salespeople are sometimes rejected by ABAC. What's the ABAC-specific cause?",
  ["Location attributes not matching policy", "Wrong password", "ABAC blocks remote access", "Firewalls block ABAC"],
  "ABAC policies often include geography. Travel triggers denials.");
bq(15, "Identity & Access", "4.6", "Student workers shouldn't log in with faculty accounts at night. What's MOST effective?",
  ["Time-of-day restrictions", "Usage auditing", "Password length", "Credential management"],
  "Block logins outside approved hours.");
bq(15, "Identity & Access", "4.6", "A new HR supervisor is given the same rights as an existing one. What's the issue?",
  ["Provisioning should be based on the role, not copied from another user", "He's too junior", "They work with different staff", "He shouldn't see her files"],
  "Copying a user brings along their accumulated extra rights (privilege creep).");
bq(15, "Identity & Access", "4.6", "Only staff in the London office should get building access. Which model fits best?",
  ["Rule-based or attribute-based (location attribute)", "MAC", "DAC", "Role-based only"],
  "A rule or attribute (office = London) controls access.");
bq(15, "Identity & Access", "4.6", "What is it called when individuals get only the permissions they need?",
  ["Least privilege", "Zero trust", "Provisioning", "Separation of duties"],
  "Least privilege limits the damage from compromise or mistakes.");
bq(15, "Identity & Access", "4.6", "A service asks for date of birth, SSN, and previous addresses at signup. What is this?",
  ["Identity proofing", "Provisioning", "Federation", "Deprovisioning"],
  "Proofing confirms that a person is who they claim to be before an account is created.");
bq(15, "Identity & Access", "4.6", "Which is MOST useful for identity proofing?",
  ["A government-issued ID", "A Gmail account", "A Facebook account", "A credit card"],
  "Official IDs are the strongest evidence of identity.");
bq(15, "Identity & Access", "4.6", "\"Sign in with Google\" on a third-party site is an example of what?",
  ["Federation", "AAA", "Privilege creep", "Kerberos"],
  "An outside identity provider is trusted across organizations.");
bq(15, "Identity & Access", "4.6", "Which XML-based open standard exchanges authentication and authorization data between parties?",
  ["SAML", "OAuth", "RADIUS", "NTLM"],
  "SAML assertions are XML.");
bq(15, "Identity & Access", "4.6", "Which protocol is used for cloud-based AUTHORIZATION, delegating access without sharing passwords?",
  ["OAuth", "Kerberos", "SAML", "LDAP"],
  "OAuth issues access tokens. OpenID Connect adds authentication on top.");
bq(15, "Identity & Access", "4.6", "To integrate with Google and Microsoft identity providers with the MOST interoperability, which standard?",
  ["OAuth 2.0 / OpenID Connect", "Kerberos", "LDAP", "Active Directory"],
  "Major cloud IdPs all support OAuth/OIDC.");
bq(15, "Identity & Access", "4.6", "Users have too many passwords and write them down. What helps MOST?",
  ["Single sign-on (SSO)", "MFA", "SAML only", "LDAP"],
  "SSO means one strong login instead of many.");
bq(15, "Identity & Access", "4.6", "Which is NOT a privileged access management (PAM) component?",
  ["Password persistence", "Just-in-time permissions", "Password vaulting", "Ephemeral credentials"],
  "PAM rotates and expires credentials. It doesn't make them persist.");
bq(15, "Identity & Access", "4.6", "Admins need emergency root passwords that are checked out, logged, and changed after use. What fits?",
  ["An enterprise password vault / PAM manager", "EAP", "MFA", "Passwordless"],
  "Vaults control checkout, record it, and rotate the password.");
bq(15, "Identity & Access", "4.6", "What is a common rule for service accounts in access control standards?",
  ["They can't log in interactively", "Only admins get them", "They must use MFA", "They never expire"],
  "Service accounts run services. A human shouldn't log in with them.");
bq(15, "MFA & Passwords", "4.6", "A system requires a PIN AND a password. How many authentication FACTORS is that?",
  ["One (both are something you know)", "Two", "Three", "Four"],
  "Two items of the same type don't make multifactor.");
bq(15, "MFA & Passwords", "4.6", "A fingerprint is which factor?",
  ["Something you are", "Something you have", "Something you know", "Somewhere you are"],
  "Biometrics are inherence factors.");
bq(15, "MFA & Passwords", "4.6", "Which MFA token type is MOST secure?",
  ["Hardware security keys/tokens", "Authenticator apps", "SMS codes", "Longer passwords"],
  "Hardware keys (FIDO2) resist phishing and SIM swapping.");
bq(15, "MFA & Passwords", "4.6", "What is the MAIN threat to static (unchanging) MFA codes?",
  ["Theft", "Collisions", "Brute force", "Clock drift"],
  "A code that never changes works for whoever steals it.");
bq(15, "MFA & Passwords", "4.6", "Which biometric is usually MOST accepted by employees?",
  ["Fingerprint", "Retina", "Iris", "Voice"],
  "Fingerprints are familiar and non-invasive. Retina scans feel intrusive.");
bq(15, "MFA & Passwords", "4.6", "What should users be given for passwordless authentication?",
  ["A FIDO2 security key", "A password manager", "An RFID card", "A biometric token"],
  "Security keys replace passwords with public-key credentials.");
bq(15, "MFA & Passwords", "4.6", "Which does NOT meet a passwordless requirement?",
  ["A PIN-based factor alone", "Windows Hello", "An authenticator app push", "A FIDO2 key"],
  "A PIN on its own is just a shorter password.");
bq(15, "MFA & Passwords", "4.6", "Which setting stops users from switching back and forth between two passwords?",
  ["Password history", "Complexity", "Length", "MFA"],
  "History remembers previous passwords and blocks reusing them.");
bq(15, "MFA & Passwords", "4.6", "What do password history and minimum password age do together?",
  ["Prevent password reuse", "Stop brute force", "Stop attackers from resetting passwords", "Enforce expiration"],
  "Minimum age stops users from cycling through the history quickly.");
bq(15, "MFA & Passwords", "4.6", "Which setting has the GREATEST effect against brute-force cracking?",
  ["Longer minimum length", "Password history", "Expiration", "Shorter passwords"],
  "Each added character multiplies the search space.");
bq(15, "MFA & Passwords", "4.6", "Users pick common words as passwords. What helps MOST?",
  ["Require complexity (or block common or breached passwords)", "Increase length only", "Change passwords more often", "SSO"],
  "Blocking dictionary words, or requiring variety, stops trivial guesses.");
bq(15, "MFA & Passwords", "4.6", "Employees reuse work passwords on outside sites that get breached. Which policy limits the damage MOST?",
  ["Password expiration", "Length", "Complexity", "Minimum age"],
  "Of these settings, only forced expiration eventually retires a password that leaked elsewhere. MFA and breached-password checks are even better.");

// ── 4.7 – 4.9 ──
bq(16, "Automation", "4.7", "Audits found inconsistent settings and patch levels across systems. Which automation benefit matters MOST here?",
  ["Enforcing baselines", "Scaling", "Reaction time", "Workforce multiplier"],
  "Automation applies the same configuration everywhere, every time.");
bq(16, "Automation", "4.7", "Staff complain about repetitive manual steps securing each new endpoint. What's the fix?",
  ["Automation and scripting", "Fewer devices", "Baselines only", "Moving to the cloud"],
  "Script it once, and run it reliably every time.");
bq(16, "Automation", "4.7", "Which is NOT an advantage of automated provisioning over manual?",
  ["Auditability exists only with automation", "Consistency", "Speed", "Fewer mistakes"],
  "Manual processes can be audited too. Consistency, speed, and accuracy are automation's real gains.");
bq(16, "Automation", "4.7", "When building ticket-automation scripts, which long-term concern matters MOST?",
  ["Ongoing supportability", "Initial cost", "Existing technical debt", "Single point of failure"],
  "Scripts need owners and maintenance, or they rot.");
bq(16, "Automation", "4.7", "Which is NOT a benefit of auto-creating tickets from reported phishing emails?",
  ["Automated phishing prevention", "Tracking resolution", "Correlating related reports", "Triggering further actions"],
  "Tickets organize the response. They don't prevent phishing.");
bq(16, "Automation", "4.7", "A script runs: get-service -ComputerName 10.1.1.101 | where Name -eq WinDefend | Stop-Service | Set-Service -StartupType Disabled. What does it do?",
  ["Stops and disables Windows Defender", "Starts Defender", "Only stops Defender", "Enables Defender"],
  "Stop-Service stops it, and Set-Service -StartupType Disabled keeps it off.");
bq(16, "Incident Response", "4.8", "What are the incident response phases in order?",
  ["Preparation, detection, analysis, containment, eradication, recovery, lessons learned", "Detection, preparation, containment, analysis, recovery, eradication, lessons learned", "Preparation, containment, detection, eradication, analysis, recovery", "Analysis, detection, preparation, recovery, containment"],
  "CompTIA's IR process in order.");
bq(16, "Incident Response", "4.8", "Recovery is complete. What phase comes next?",
  ["Lessons learned", "Preparation", "Detection", "Documentation"],
  "Review what happened and improve before the next incident.");
bq(16, "Incident Response", "4.8", "Quarantine and isolation belong to which IR phase?",
  ["Containment", "Detection", "Eradication", "Recovery"],
  "Containment stops the spread.");
bq(16, "Incident Response", "4.8", "Wiping a drive and reinstalling from known-good media is which IR activity?",
  ["Eradication (with recovery to follow)", "Containment", "Detection", "Lessons learned"],
  "Eradication removes the threat completely.");
bq(16, "Incident Response", "4.8", "Adding firewall rules and patching to address an incident is OFTEN part of which phase?",
  ["Recovery", "Preparation", "Detection", "Analysis"],
  "Recovery restores operations securely and closes the hole that was used.");
bq(16, "Incident Response", "4.8", "Using an IoC feed so the SIEM correlates malicious activity belongs to which phase?",
  ["Detection", "Preparation", "Containment", "Eradication"],
  "IoCs help spot incidents.");
bq(16, "Incident Response", "4.8", "Searching logs for suspicious after-hours admin account creation, without any alert, is called what?",
  ["Threat hunting", "Root cause analysis", "Eradication", "IoC creation"],
  "Hunting proactively looks for threats that tools missed.");
bq(16, "Incident Response", "4.8", "Reviewing advisories and bulletins to learn which threats the organization faces is part of what?",
  ["Threat hunting", "Incident response", "Pen testing", "Vuln scanning"],
  "Threat intel guides what hunters look for.");
bq(16, "Incident Response", "4.8", "Team members talk through what they'd do in a scenario. What is this?",
  ["A tabletop exercise", "A simulation", "A failover test", "A pentest"],
  "Tabletops are discussion-based and touch no systems.");
bq(16, "Incident Response", "4.8", "Staff perform actual recovery actions, without affecting production, to time them. What is this?",
  ["A simulation", "A tabletop", "A plan review", "A failover test"],
  "Simulations practice hands-on in a safe setting.");
bq(16, "Incident Response", "4.8", "Which RCA technique asks \"why\" repeatedly to get from symptom to cause?",
  ["Five Whys", "Fishbone (Ishikawa) diagram", "Five Ws", "Recursion analysis"],
  "Each answer becomes the next \"why?\" (A fishbone groups many causes into categories.)");
bq(16, "Incident Response", "4.8", "Why were attackers able to take the web cluster offline? Which process answers that?",
  ["Root cause analysis", "Threat hunting", "Lessons learned", "Recovery"],
  "RCA finds the underlying cause so it can be fixed.");
bq(16, "Incident Response", "4.8", "Which is NOT a valid reason for an IR plan?",
  ["It prevents incidents from happening", "It helps responders act under stress", "It prepares the organization", "It may be legally required"],
  "Plans guide the response. They don't stop incidents.");
bq(16, "Incident Response", "4.8", "Which group is NOT usually a core part of an internal incident response team?",
  ["Law enforcement", "Security analysts", "Management", "Communications/PR"],
  "Law enforcement may be contacted, but it isn't on your team.");
bq(16, "Incident Response", "4.8", "Which part of a forensic playbook is a state breach-notification law MOST likely to affect?",
  ["How quickly affected people must be notified", "Whether to call police", "Staff certifications", "How many residents can be told"],
  "Notification laws set deadlines and content requirements.");
bq(16, "Forensics & Data Sources", "4.8", "Which is LEAST volatile in the order of volatility?",
  ["Backups and archived media", "CPU cache", "RAM", "Local disk"],
  "Collect the most volatile data first: cache, RAM, then disk, then backups.");
bq(16, "Forensics & Data Sources", "4.8", "What documents the control, transfer, analysis, and disposition of evidence?",
  ["Chain of custody", "Evidence log only", "Paper trail", "Digital footprint"],
  "Chain of custody proves the evidence wasn't tampered with.");
bq(16, "Forensics & Data Sources", "4.8", "How do you prove a forensic image matches the original drive?",
  ["Hash both and compare", "Make a third image", "Compare directory listings", "Photograph both drives"],
  "Identical hashes mean identical bits.");
bq(16, "Forensics & Data Sources", "4.8", "To preserve a server for forensics, what should NOT be done?",
  ["All of these: power it off, pull the drive while it's running, or leave users on it", "Only turning it off", "Only pulling the drive", "Only leaving it in use"],
  "Each one destroys or changes evidence. Capture volatile data and image it properly.");
bq(16, "Forensics & Data Sources", "4.8", "What's the best way to collect a VMware VM for forensics?",
  ["Take a snapshot with the hypervisor's built-in tools", "dd to an external drive", "dd to an internal drive", "Pull the host's drives"],
  "Snapshots capture the VM's disk and memory state consistently.");
bq(16, "Forensics & Data Sources", "4.8", "Why record video of a drive being removed from a system?",
  ["To document chain of custody and provenance", "To meet order of volatility", "To prove guilt", "To preserve data"],
  "Video shows exactly how the evidence was handled.");
bq(16, "Forensics & Data Sources", "4.8", "How should physical artifacts collected in an investigation be documented?",
  ["Photograph, label, and add them to chain-of-custody records", "Image them with dd", "Give them to police", "Ask a lawyer"],
  "Every item gets documented and tracked.");
bq(16, "Forensics & Data Sources", "4.8", "Which forensic technique depends on correctly set system clocks?",
  ["Timelining", "Disk hashing", "Disk acquisition", "Metadata viewing"],
  "Timelines merge events from many sources by timestamp.");
bq(16, "Forensics & Data Sources", "4.8", "Users accidentally deleted files. What gives the BEST recovery chance?",
  ["Don't save files or make changes to the system", "Reboot with the reset switch", "Turn off secure delete", "Defragment"],
  "New writes can overwrite the deleted data's blocks.");
bq(16, "Forensics & Data Sources", "4.8", "A company is notified of upcoming litigation. What must it do?",
  ["Identify and preserve relevant data, overriding normal deletion schedules", "Carry on as usual", "Hand data to police", "Hire a firm to hold it"],
  "A legal hold suspends normal retention and deletion for covered data.");
bq(16, "Forensics & Data Sources", "4.8", "Which legal action makes the other party preserve related records?",
  ["A legal hold notice", "E-discovery notice", "Chain-of-custody letter", "Order of volatility"],
  "Legal holds require preservation for the case.");
bq(16, "Forensics & Data Sources", "4.8", "Which policy decides how long logs are kept?",
  ["Retention policy", "Backup policy", "Classification policy", "Legal hold policy"],
  "Retention sets how long data is kept before it's deleted.");
bq(16, "Forensics & Data Sources", "4.8", "Which grep command counts lines containing event101 in logfile.txt?",
  ["grep -c 'event101' logfile.txt", "grep logfile.txt -n 'event101'", "grep -n event101", "grep logfile.txt -c"],
  "-c prints the number of matching lines. Pattern first, then the file.");
bq(16, "Forensics & Data Sources", "4.8", "Where is a Microsoft Office document's author recorded?",
  ["In the file's metadata", "In the filename", "In Office logs", "In the Windows application log"],
  "Documents store author, dates, and editing details as metadata.");
bq(16, "Forensics & Data Sources", "4.8", "Where can the server an email came from be found?",
  ["In the message headers", "In the footer", "In the To: field", "In the From: field"],
  "Received: headers trace each server hop.");
bq(16, "Forensics & Data Sources", "4.9", "Windows outages line up with another system's processes, and odd traffic is suspected. Which data source helps MOST?",
  ["A packet capture", "SIEM logs", "A forensic drive copy", "Enabling a firewall"],
  "Packet captures show exactly what is being sent.");
bq(16, "Forensics & Data Sources", "4.9", "Which log should be checked for SQL injection against a Linux web app?",
  ["The web server access log", "The security log", "DNS log", "auth.log"],
  "The request URLs and parameters appear in the web logs.");
bq(16, "Forensics & Data Sources", "4.9", "Where are authentication failures logged on Red Hat Linux?",
  ["/var/log/secure", "/var/log/auth.log", "/var/log/fail", "/var/log/events"],
  "RHEL uses /var/log/secure. Debian/Ubuntu use /var/log/auth.log.");
bq(16, "Forensics & Data Sources", "4.9", "Which Windows log records errors from installed applications?",
  ["Application log", "Security log", "Setup log", "System log"],
  "App errors go to the Application log. Logons go to Security.");
bq(16, "Forensics & Data Sources", "4.9", "Which log source BEST identifies a network-based DDoS?",
  ["IDS/IPS logs", "Endpoint logs", "OS security logs", "Authentication logs"],
  "Network sensors see the flood traffic.");
bq(16, "Forensics & Data Sources", "4.9", "A web app is hosted on a cloud provider's managed web service. Where are traffic logs found?",
  ["The cloud service's own web logs", "Syslog on the customer's server", "Apache logs on-premises", "Nowhere"],
  "With managed services, the provider exposes the logs through its console or API.");
bq(16, "Forensics & Data Sources", "4.9", "How is metadata in a JPEG reviewed?",
  ["With a metadata (EXIF) viewer", "Convert to GIF", "Download from the author", "Hash the file"],
  "EXIF tools show camera, GPS, and time data.");
bq(16, "Forensics & Data Sources", "4.9", "What does Windows Task Manager help with when identifying malware?",
  ["Process auditing", "Dynamic analysis", "CVSS matching", "Vulnerability scanning"],
  "It shows running processes and their resource use.");
