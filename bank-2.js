// Domain 2: Threats, Vulnerabilities & Mitigations (Days 4–6, objectives 2.1–2.5)

// ── 2.1 actors & motivations ──
bq(4, "Threat Actors", "2.1", "Which threat actor is MOST likely to be behind an advanced persistent threat (APT)?",
  ["A nation-state", "A hacktivist", "An unskilled attacker", "Shadow IT"],
  "APTs need patience, money, and custom tools over months or years. That's the profile of a state-sponsored group.");
bq(4, "Threat Actors", "2.1", "Rank these actors from MOST to LEAST sophisticated: hacktivists, nation-states, organized crime, shadow IT.",
  ["Nation-states, organized crime, hacktivists, shadow IT", "Organized crime, nation-states, shadow IT, hacktivists", "Hacktivists, nation-states, organized crime, shadow IT", "Shadow IT, hacktivists, organized crime, nation-states"],
  "States have the most resources, organized crime has money and skill, hacktivists vary, and shadow IT isn't even trying to attack.");
bq(4, "Threat Actors", "2.1", "A university's most common attackers are students trying to change grades with tools they found online. Which actor type is this?",
  ["Unskilled attackers", "Nation-states", "Hacktivists", "Organized crime"],
  "Low-skill attackers use ready-made tools for small personal goals. They have the fewest resources of any actor.");
bq(4, "Threat Actors", "2.1", "A marketing team quietly runs its own unpatched server for a tool IT didn't provide. What has the security team found?",
  ["Shadow IT", "An insider threat", "A hacktivist", "An unskilled attacker"],
  "Shadow IT is technology used without IT's knowledge or approval. It's usually not malicious, but it creates risk.");
bq(4, "Threat Actors", "2.1", "An HR team pays for a SaaS app with department credit cards without telling central IT. How should this be categorized?",
  ["Shadow IT", "Espionage", "An APT", "A supply chain attack"],
  "Unapproved services bought around IT are shadow IT.");
bq(4, "Threat Actors", "2.1", "An employee installs a remote access Trojan on the accounting server so they can get in from home. What type of threat is this?",
  ["An insider threat", "A zero-day", "A misconfiguration", "Shadow IT"],
  "Someone with legitimate access who abuses it is an insider threat, and insiders are among the most dangerous actors.");
bq(4, "Threat Actors", "2.1", "Which attribute does NOT usually describe organized crime groups?",
  ["Internal", "Well funded", "Sophisticated", "External"],
  "Organized crime attacks from outside the organization.");
bq(4, "Motivations", "2.1", "Which motivation is MOST typical of a nation-state actor?",
  ["Espionage", "Financial gain", "Blackmail", "Revenge"],
  "States mostly want intelligence, influence, or war capabilities. Money is organized crime's main driver.");
bq(4, "Motivations", "2.1", "Which threat actor is MOST likely driven by profit?",
  ["Organized crime", "Hacktivists", "Nation-states", "Unskilled attackers"],
  "Ransomware, fraud, and data theft for sale are organized crime's business.");
bq(4, "Motivations", "2.1", "Attackers deface a company's website with messages attacking its environmental policies. Who is MOST likely responsible?",
  ["Hacktivists", "A nation-state", "Organized crime", "An unskilled attacker"],
  "Political or ideological messaging is the mark of hacktivists.");
bq(4, "Motivations", "2.1", "A former employee threatens to publish company data they copied unless they get a payment. Which motivation is this?",
  ["Blackmail", "Espionage", "Service disruption", "Philosophical belief"],
  "Pay me or I release the data is blackmail (extortion).");
bq(4, "Motivations", "2.1", "Which motivation is NOT usually associated with ransomware gangs?",
  ["Revenge", "Financial gain", "Blackmail", "Data exfiltration"],
  "Ransomware is about money: encrypt, steal data, and threaten to leak it. Revenge is personal and not their model.");
bq(4, "Motivations", "2.1", "Which motivation is LEAST associated with APT actors?",
  ["Ethical hacking", "War", "Espionage", "Data exfiltration"],
  "APTs serve state goals. \"Ethical\" motivation describes bug bounty hunters and authorized testers.");

// ── 2.2 vectors & surfaces ──
bq(4, "Phishing", "2.2", "What separates phishing from ordinary spam?",
  ["Phishing tries to steal credentials or other information", "Phishing is only sent to executives", "Phishing always arrives by SMS", "Phishing always includes malware"],
  "Spam advertises. Phishing tricks people into giving up data or access.");
bq(4, "Phishing", "2.2", "What is phishing done by text message called?",
  ["Smishing", "Vishing", "Bluejacking", "Whaling"],
  "SMS phishing = smishing. Voice phishing = vishing.");
bq(4, "Phishing", "2.2", "Callers claiming to run a survey for a big vendor ask employees about their systems and software. What is this?",
  ["Vishing", "Spear phishing", "Robocalling", "War dialing"],
  "Voice-based social engineering is vishing.");
bq(4, "Phishing", "2.2", "Paolo gets an email from his usual supplier's address, payments@acme-supp1y.com (a digit 1 in place of the l), asking him to send future payments to a new bank account. What attack is this?",
  ["Business email compromise", "Smishing", "Vishing", "Watering hole"],
  "BEC uses spoofed or hijacked business email to redirect payments or data. The look-alike domain is the giveaway.");
bq(4, "Phishing", "2.2", "Which is NOT a common business email compromise technique?",
  ["Sending from the target's personal email account", "Using a compromised mailbox", "Spoofing a near-identical address", "Using malware to take over email accounts"],
  "BEC impersonates business senders. The victim's own personal account isn't part of the playbook.");
bq(4, "Phishing", "2.2", "Which is NOT a typical BEC defense?",
  ["Deleting every attachment from all email", "Requiring MFA on email accounts", "Verifying payment changes by phone using a known number", "Training staff to spot look-alike domains"],
  "Stripping all attachments would break the business. The other three are standard BEC controls.");
bq(4, "Social Engineering", "2.2", "A tester calls an employee, claims to be IT support fixing a reported problem, and asks for personal details to \"confirm who they're talking to.\" Which technique is this?",
  ["Pretexting", "Shoulder surfing", "Watering hole", "Tailgating"],
  "Pretexting is inventing a believable scenario (the pretext) to get information.");
bq(4, "Social Engineering", "2.2", "A tester wears a delivery company's uniform and insists a package must be signed for by a specific executive. Which technique is this?",
  ["Impersonation", "Whaling", "Watering hole", "Typosquatting"],
  "Pretending to be someone trusted (a courier, technician, or coworker) is impersonation.");
bq(4, "Social Engineering", "2.2", "Attackers compromise an industry forum that a target company's engineers visit every day and plant malware on it. What attack is this?",
  ["Watering hole", "Typosquatting", "Pharming", "Spear phishing"],
  "A watering hole attack infects a site the target group trusts and visits.");
bq(4, "Social Engineering", "2.2", "Someone registers examp1e-bank.com, one character off the real bank's domain, and hosts a fake login page. What is this?",
  ["Typosquatting", "Domain hijacking", "DNS poisoning", "Session hijacking"],
  "Typosquatting relies on users mistyping or misreading a domain.");
bq(4, "Social Engineering", "2.2", "Bots flood social media with deliberately false claims about a company to hurt it. Which term fits BEST?",
  ["Disinformation", "Misinformation", "Impersonation", "Pretexting"],
  "Disinformation is false on purpose. Misinformation is false but shared without intent to deceive.");
bq(4, "Social Engineering", "2.2", "An AI chatbot makes up citations to articles that don't exist. How is this classified?",
  ["Misinformation", "Disinformation", "Phishing", "Brand impersonation"],
  "The false information wasn't created to deceive, so it's misinformation.");
bq(4, "Social Engineering", "2.2", "What is the BEST defense against callers impersonating employees to the help desk?",
  ["Verify identity with information that isn't public, or call back a known number", "Don't publish the help desk number", "Only accept calls during business hours", "Ask the caller for their employee ID"],
  "Facts that can't be looked up (or a callback to a number on file) defeat impersonators. Employee IDs are often easy to find.");
bq(4, "Social Engineering", "2.2", "Which BEST defines social engineering?",
  ["Using people skills to manipulate someone into revealing information or granting access", "Searching through trash", "Copying software illegally", "Sending spam"],
  "Social engineering targets the human, not the technology.");
bq(4, "Attack Surfaces", "2.2", "Which threat vector does Windows' handling of autorun.inf files affect MOST?",
  ["Removable devices", "Open service ports", "Unsecured Wi-Fi", "Watering hole sites"],
  "Autorun can launch code automatically from inserted USB drives and discs.");
bq(4, "Attack Surfaces", "2.2", "Which is the MOST common file-based threat?",
  ["Malware hidden in files and attachments", "XSS", "BEC", "Vishing"],
  "Malicious documents, executables, and archives are the classic file-based vector.");
bq(4, "Attack Surfaces", "2.2", "What is the main threat-vector difference between agent-based and agentless security tools?",
  ["Agentless tools have no installed agent that could itself be vulnerable", "Agentless tools use no resources", "Agents can't be patched", "Agentless tools can't scan"],
  "Every installed agent adds software, and so attack surface, to each endpoint.");
bq(4, "Attack Surfaces", "2.2", "Ines worries that public chat apps like Discord could bring threats into the company. What MOST effectively shrinks this attack surface?",
  ["Provide an approved, organization-controlled messaging platform", "Deploy EDR everywhere", "Buy a messaging-aware firewall", "Block all instant messaging"],
  "A managed platform lets the organization control who's in it, what's shared, and how it's logged.");
bq(4, "Attack Surfaces", "2.2", "Which is NOT a common SMS-based threat vector?",
  ["SMS-delivered images", "Malicious links", "Smishing", "Attacks on SMS-based MFA codes"],
  "Links, smishing, and intercepted SMS codes are the real risks. Plain images aren't a typical SMS vector.");
bq(4, "Attack Surfaces", "2.2", "Which technique drives image-based threat vectors?",
  ["Steganography", "Hashing", "Tokenization", "Encryption"],
  "Malicious code or data can be hidden inside images with steganography.");
bq(4, "Supply Chain", "2.2", "Asking how long a vendor has been in business, and how many clients it has, during procurement helps prevent what?",
  ["Supply chain security issues", "Integration bugs", "Licensing disputes", "Shadow IT"],
  "Vendor stability and track record are basic supply chain due diligence.");
bq(4, "Supply Chain", "2.2", "How can a company BEST manage threats that come through its managed service provider (MSP)?",
  ["Make sure the contract covers security duties and liability", "Run vulnerability scans against the MSP", "Hold joint IR drills only", "Demand the MSP's admin passwords"],
  "Contracts define what the MSP must do and who pays if it fails. You usually can't scan another company.");
bq(4, "Supply Chain", "2.2", "Buying network gear through a gray-market importer creates which risk?",
  ["All of these: no vendor support, no warranty, and an unverified source", "Only lost warranty", "Only no support", "None if the price is lower"],
  "Gray-market gear can be counterfeit or tampered with, and the manufacturer won't support it.");
bq(4, "Supply Chain", "2.2", "Which purchase choice BEST prevents devices from being tampered with before they arrive?",
  ["Buying directly from the manufacturer (OEM)", "Buying from a gray-market seller", "Buying from a local reseller", "Buying used"],
  "Fewer hands in the chain means fewer chances to modify the hardware.");
bq(4, "Supply Chain", "2.2", "Which is NOT a usual hardware-supplier concern?",
  ["Malicious software added to default OS images", "Malicious hardware designs", "Malicious firmware", "Late deliveries"],
  "OS images are a software supply chain concern. Hardware suppliers raise design, firmware, and availability risks.");
bq(4, "Supply Chain", "2.2", "What is the MOST significant supply chain risk from a SaaS provider?",
  ["A breach at the provider exposes your data", "Late hardware shipments", "The provider's office hours", "Their marketing materials"],
  "With SaaS, your data lives on their systems. Their compromise is your breach.");
bq(4, "Supply Chain", "2.2", "A web app uses open-source libraries supplied by a third party. What supply chain concern should be raised?",
  ["No control over the open-source dependencies and their vulnerabilities", "Open source can't be audited", "Open source never gets updates", "Open source can't be licensed"],
  "Each dependency (and its own dependencies) can bring in vulnerabilities you don't control.");

// ── 2.3 vulnerabilities ──
bq(4, "Memory Injection", "2.3", "An attacker makes a running process load a malicious library so their code runs inside that process. What is this?",
  ["DLL injection", "Buffer overflow", "Directory traversal", "Session hijacking"],
  "DLL injection forces a target process to load attacker code from a library.");
bq(4, "Memory Injection", "2.3", "Which coding practice helps prevent DLL injection or hijacking?",
  ["Loading DLLs by fully qualified path", "Banning DLLs entirely", "Letting users choose DLLs", "Running a DLL scanner"],
  "Searching the path lets an attacker plant a DLL with the same name. Absolute paths load only the intended file.");
bq(4, "Buffer Overflow", "2.3", "What attack sends more data to a variable than it can hold?",
  ["Buffer overflow", "Cross-site scripting", "Bluesnarfing", "Race condition"],
  "The extra data spills into nearby memory and can overwrite code or return addresses.");
bq(4, "Buffer Overflow", "2.3", "A tester can put a 64-bit value into a 4-byte integer field. What is this flaw?",
  ["Integer overflow", "Buffer overflow", "Memory leak", "Race condition"],
  "A number too big for its integer type wraps around, which is an integer overflow.");
bq(4, "Race Conditions & Updates", "2.3", "A multithreaded app sometimes crashes when two threads change the same variable at once. What kind of flaw is this?",
  ["Race condition", "Buffer overflow", "Logic bomb", "Improper error handling"],
  "The result depends on which thread wins the race.");
bq(4, "Race Conditions & Updates", "2.3", "Two checkout sessions both check stock, see one item left, and both sell it. What is the BEST fix that still lets the app scale?",
  ["Lock the resource while one process uses it", "Run only one instance", "Give each process its own copy of the data", "Delete the file after each use"],
  "Locking closes the time-of-check/time-of-use gap and keeps concurrency possible.");
bq(4, "Race Conditions & Updates", "2.3", "Which term is NOT part of race condition vocabulary?",
  ["Time-of-change", "Time-of-check", "Time-of-use", "Target of evaluation"],
  "TOC/TOU are the race condition terms, and the objectives also list target of evaluation. \"Time-of-change\" isn't one.");
bq(4, "Race Conditions & Updates", "2.3", "Updates for an app are signed with the vendor's private key. What would a tester need to ship a malicious update the app accepts?",
  ["The vendor's private signing key", "The vendor's public key", "A hash collision with a malicious file", "Admin access to one PC"],
  "Signature checks pass only for files signed with the trusted private key.");
bq(4, "Misconfigurations", "2.3", "Someone sets /etc to 777 permissions on a Linux server. How should this be reported?",
  ["Open or weak permissions", "Privilege escalation", "Improper file handling", "Not a problem"],
  "777 lets anyone read, write, and execute. That's a dangerous misconfiguration.");
bq(4, "Misconfigurations", "2.3", "A troubleshooting rule \"ALLOW FROM ANY:TCP 80 TO ANY:ANY\" was put at the top of a data center firewall. How should it be labeled?",
  ["A misconfiguration", "An injection attack", "A race condition", "A jailbreak"],
  "An over-broad rule left at the top of the ruleset opens the network. It's a configuration error.");
bq(4, "Misconfigurations", "2.3", "What cloud vulnerability results when admins don't manage AWS security groups carefully?",
  ["Misconfiguration", "Insecure APIs", "Malicious insiders", "Zero-days"],
  "Overly open security groups are among the most common causes of cloud breaches.");
bq(4, "SQL Injection", "2.3", "An input of ' OR 1=1-- returns every row of a users table. What attack is this?",
  ["SQL injection", "XSS", "Directory traversal", "Replay"],
  "The quote breaks out of the query, OR 1=1 is always true, and -- comments out the rest.");
bq(4, "SQL Injection", "2.3", "IPS rules block a single quote ' and the string OR 1=1 in HTTP requests. What is being stopped?",
  ["SQL injection", "Buffer overflows", "Replay attacks", "Directory traversal"],
  "Those are the classic SQLi markers.");
bq(4, "XSS & CSRF", "2.3", "An attacker posts JavaScript in a comment box, and it runs in other visitors' browsers. What is this?",
  ["Cross-site scripting (XSS)", "SQL injection", "CSRF", "Clickjacking"],
  "Stored XSS stores the script on the site so it runs for everyone who views the page.");
bq(4, "XSS & CSRF", "2.3", "Which attack abuses a website's trust in an already logged-in user by sending forged requests from that user's browser?",
  ["Cross-site request forgery (CSRF/XSRF)", "Cross-site scripting", "Session replay", "Buffer overflow"],
  "XSS exploits the user's trust in the site. CSRF exploits the site's trust in the user.");
bq(4, "XSS & CSRF", "2.3", "Which of the following does NOT help stop server-side request forgery (SSRF)?",
  ["Stripping SQL keywords from requests", "Blocking localhost and internal addresses", "Blocking sensitive internal URLs", "Allow-list filtering of destinations"],
  "SSRF tricks the server into calling internal URLs. SQL filtering is aimed at a different attack.");
bq(4, "Hardware & Firmware", "2.3", "A vendor says the hardware an organization uses is reaching end-of-life. What should the organization do?",
  ["Plan to replace it before support ends", "Buy it all again right away", "Isolate it today", "Keep it indefinitely"],
  "End-of-life means patches will stop. Plan the migration while you still have time.");
bq(4, "Hardware & Firmware", "2.3", "What is the PRIMARY security concern with legacy hardware?",
  ["No more patches or updates", "It fails more often", "It's slower", "It uses more power"],
  "Unpatched flaws stay exploitable forever.");
bq(4, "Hardware & Firmware", "2.3", "What MOST effectively prevents malicious firmware from being installed by accident?",
  ["Only install digitally signed, verified firmware", "Scan firmware with antivirus", "Only use encrypted firmware", "Never update firmware"],
  "Signature checks confirm the firmware really came from the vendor and wasn't altered.");
bq(4, "Hardware & Firmware", "2.3", "Which is NOT a firmware defense used by device vendors?",
  ["Input validation of user input", "Signed updates", "Encrypted firmware", "Code review of firmware"],
  "Input validation protects applications. Firmware defenses are signing, encryption, and code review.");
bq(4, "Hypervisors", "2.3", "An advisory describes a flaw that lets code inside a VM run code on the hypervisor host. What vulnerability is this?",
  ["VM escape", "Resource reuse", "Jailbreaking", "Sideloading"],
  "Breaking out of the guest into the host is VM escape, the worst-case virtualization flaw.");
bq(4, "Hypervisors", "2.3", "A new cloud VM disk still holds another tenant's old data. What issue is this?",
  ["Resource reuse", "VM escape", "Chain of custody", "Legal hold"],
  "Storage or memory handed out again without being wiped leaks the previous user's data.");
bq(4, "Hypervisors", "2.3", "What BEST prevents resource-reuse data leaks for VM storage?",
  ["Encrypting volumes when they're created", "Firmware updates", "Smaller cluster sizes", "Reformatting drives"],
  "Data encrypted with a key that's destroyed later is unreadable to the next tenant.");
bq(4, "Mobile Devices", "2.3", "Someone installs an iPhone app store that isn't Apple's (such as Cydia). What does this tell you about the phone?",
  ["It's jailbroken", "It has malware", "It's controlled over SSH", "It's managed by MDM"],
  "Alternate app stores on iOS need a jailbreak to remove Apple's restrictions.");
bq(4, "Mobile Devices", "2.3", "What MUST an Android user do first to sideload apps?",
  ["Copy the app package to the phone (then allow installs from unknown sources)", "Jailbreak the phone", "Disable antivirus", "Install a package manager"],
  "Android allows sideloading by design. You just need the APK on the device and the setting turned on. Jailbreaking (rooting) isn't required.");
bq(4, "Mobile Devices", "2.3", "Which tool BEST stops staff from sideloading Android apps without taking away other features?",
  ["Mobile device management (MDM)", "Disabling the Play Store", "EDR", "A firewall"],
  "MDM policy can block unknown sources while the device stays fully usable.");
bq(4, "Zero-Day & Crypto Vulns", "2.3", "Which BEST describes a zero-day vulnerability?",
  ["A flaw the vendor doesn't know about yet, or hasn't patched, so defenders have had zero days to fix it", "A flaw exploitable in zero days", "A flaw never exploited", "A flaw that grants zero access"],
  "Zero-days have no patch yet, so signature tools usually miss them.");
bq(4, "Zero-Day & Crypto Vulns", "2.3", "Three antivirus products can't detect a file that's clearly acting like malware. What is MOST likely happening?",
  ["A zero-day or new, unknown malware", "A worm", "A RAT", "A rootkit"],
  "No signature exists yet, so signature-based AV can't recognize it.");
bq(4, "Zero-Day & Crypto Vulns", "2.3", "A scanner says software is vulnerable to a cryptographic downgrade attack. What's the risk?",
  ["An attacker can force a weaker algorithm or protocol, making the traffic easier to break", "Encryption gets turned off completely", "Old software versions get reinstalled", "Passwords get hashed with MD5"],
  "Downgrade attacks force both sides to negotiate the weakest option they share.");
bq(4, "Zero-Day & Crypto Vulns", "2.3", "Which is NOT a common cryptographic attack?",
  ["Magic key attack", "Downgrade", "Collision", "Birthday"],
  "\"Magic key\" isn't a real attack class.");

// ── 2.4 malicious activity ──
bq(5, "Malware Types", "2.4", "Software on a bank's database server will delete files if a certain employee is ever terminated. What is it?",
  ["Logic bomb", "Worm", "Rootkit", "Trojan"],
  "Malware that waits for a trigger condition is a logic bomb.");
bq(5, "Malware Types", "2.4", "Malware spreads quickly across a network through a vulnerable service with no user action. What is it?",
  ["A worm", "A virus", "A Trojan", "A logic bomb"],
  "Worms spread by themselves. Viruses need a user to run an infected file.");
bq(5, "Malware Types", "2.4", "Infected machines inside a network flood an outside target with packets. What BEST describes these machines?",
  ["A botnet used for DDoS", "A SYN flood only", "A backdoor", "A rootkit"],
  "Compromised machines under remote control form a botnet. Their combined flood is a DDoS.");
bq(5, "Malware Types", "2.4", "Several hosts keep connecting to changing remote systems on TCP 6667. What is the MOST likely cause?",
  ["Botnet command and control over IRC", "P2P downloads", "Alternate web port", "Remote desktop"],
  "Port 6667 is IRC, an old favorite for botnet C2.");
bq(5, "Malware Types", "2.4", "A pop-up demands bitcoin to decrypt files, and the files' extensions have changed. What is this?",
  ["Ransomware", "Rootkit", "Logic bomb", "Whaling"],
  "Encrypting files and demanding payment is ransomware.");
bq(5, "Malware Types", "2.4", "A new laptop comes with several toolbars, trial apps, and weather widgets preinstalled. What is this software called?",
  ["Bloatware", "Spyware", "Rootware", "Ransomware"],
  "Unwanted but generally harmless vendor software is bloatware, a type of potentially unwanted program.");
bq(5, "Malware Types", "2.4", "Software sends a workstation's IP, OS, screen resolution, and installed apps to a remote server without consent. How should it be classified?",
  ["Spyware", "Bloatware", "A Trojan", "A keylogger"],
  "Covertly collecting and sending information about the user or system is spyware.");
bq(5, "Malware Types", "2.4", "Which behavior MOST suggests a rootkit?",
  ["Unusual network traffic from processes the OS doesn't show", "A ransom note", "Deleted files", "Port scanning"],
  "Rootkits hide themselves from the OS, so the evidence is activity that local tools can't explain.");
bq(5, "Malware Types", "2.4", "Malware gives an external attacker administrator-level control and hides deep in the OS. What is it?",
  ["A rootkit", "A logic bomb", "A multipartite virus", "Adware"],
  "Rootkits give privileged, hidden access.");
bq(5, "Malware Types", "2.4", "Malware copies itself to workstations through a shared network folder when users open infected files. What is it MOST likely?",
  ["A virus", "A Trojan", "A keylogger", "A rootkit"],
  "It spreads through infected files that users open, which is how a virus spreads.");
bq(5, "Trojans, RATs & Keyloggers", "2.4", "A sales manager's PC slowed down after he installed a free stock-trading app, and spyware was found. What BEST explains it?",
  ["A Trojan", "A logic bomb", "A rootkit", "A macro virus"],
  "A Trojan looks like useful software but carries a hidden payload.");
bq(5, "Trojans, RATs & Keyloggers", "2.4", "Unknown software that opens a port for remote access appeared at the same time as a small shareware app. What is it?",
  ["A Trojan (RAT)", "A worm", "A logic bomb", "Bloatware"],
  "It came hidden in a program the user installed and gives remote access, so it's a remote access Trojan.");
bq(5, "Trojans, RATs & Keyloggers", "2.4", "After malware was found on a PC, the user's passwords started showing up in attacker logins. What should be looked for?",
  ["A keylogger", "A worm", "A rootkit only", "Bloatware"],
  "Keyloggers record typed credentials.");
bq(5, "Trojans, RATs & Keyloggers", "2.4", "An attacker logged into an MFA-protected console using a user's password AND a valid one-time code. Which malware MOST likely made this possible?",
  ["A keylogger capturing both in real time", "A virus", "A worm", "A logic bomb"],
  "A keylogger can grab the password and the current code as they're typed and replay them right away.");

bq(5, "Physical Attacks", "2.4", "RFID badges at a company also require a 6-digit PIN. What attack is the PIN meant to stop?",
  ["Badge cloning", "Piggybacking", "On-path", "Shoulder surfing"],
  "A cloned badge alone won't open the door without the PIN.");
bq(5, "Physical Attacks", "2.4", "What gives the BROADEST detection of brute-force physical attacks (forced doors, broken windows)?",
  ["An alarm system", "A patrolling guard", "Occasional inspections", "Unmonitored cameras"],
  "Alarms watch every entry point all the time and react immediately.");
bq(5, "Physical Attacks", "2.4", "What monitoring BEST detects environmental attacks on a data center, such as someone disabling the HVAC?",
  ["Temperature and humidity sensors", "Video cameras", "Intrusion alarms", "Log analysis"],
  "Environmental attacks change the room's conditions, so measure them directly.");
bq(5, "Physical Attacks", "2.4", "A second keyboard plugged into a public kiosk came just before a malware infection. What should the investigator look for?",
  ["A malicious USB cable or device posing as a keyboard", "A worm", "A Trojan download", "Nothing physical"],
  "Malicious USB devices can pose as keyboards and type commands automatically.");

bq(5, "DoS & DDoS", "2.4", "Spoofed queries are sent to open DNS resolvers, and they flood the victim with large replies. What attack is this?",
  ["Reflected (amplified) DDoS", "DNS flood", "Supersized query attack", "Mirrored DoS"],
  "Small spoofed requests produce big responses sent to the victim: reflection plus amplification.");
bq(5, "DoS & DDoS", "2.4", "What key step does an amplified DDoS need?",
  ["Spoofing the victim's IP address as the source of requests", "An on-path position", "Reversing the victim's IP", "Spoofing replies from the amplifier"],
  "The amplifier sends its large reply to whatever source address the request claims.");
bq(5, "DoS & DDoS", "2.4", "Hundreds of IPs send small GET requests for one large file. What is happening?",
  ["A DDoS aimed at exhausting resources", "A DoS exploiting a bug", "A buffer overflow", "An on-path attack"],
  "Many sources make it distributed, and big responses to small requests burn bandwidth and CPU.");
bq(5, "DoS & DDoS", "2.4", "Which indicator is MOST associated with denial of service?",
  ["Resource inaccessibility", "Impossible travel", "Missing logs", "Blocked content"],
  "Services that people can't reach are the visible symptom of DoS.");
bq(5, "DoS & DDoS", "2.4", "In a shared-responsibility cloud, how can a customer tell if they're under DoS?",
  ["Review and turn on the provider's monitoring and anti-DoS tools", "Call the provider's ISP", "Nothing can be done", "Ask the provider to stop it"],
  "Cloud providers offer customer-side metrics, logs, and DDoS protection. Use them.");
bq(5, "DNS Attacks", "2.4", "A company's DNS records were changed at the registrar using credentials stolen from an admin's PC. What attack is this?",
  ["Domain (DNS) hijacking", "DNS amplification", "DNS poisoning", "DNS flood"],
  "Taking over the registration or account and changing records is hijacking.");
bq(5, "DNS Attacks", "2.4", "A company's DNS server returns attacker IP addresses for legitimate domains. What attack is this?",
  ["DNS poisoning", "Domain hijacking", "Typosquatting", "An APT"],
  "Poisoning corrupts a DNS server's (or cache's) answers.");
bq(5, "DNS Attacks", "2.4", "A few users say a site \"doesn't look right,\" but the web server has no record of their visits. What's the MOST likely cause?",
  ["Their DNS is pointing them to a fake site (pharming or poisoning)", "SQL injection", "XSS", "CSRF"],
  "If they never reached the real server, their name resolution sent them somewhere else. Typosquatting is also possible.");
bq(5, "On-Path & Wireless", "2.4", "What is the MOST likely sign of an on-path attack on a local subnet?",
  ["The ARP table maps the gateway's IP to an unexpected MAC address", "External DNS gives wrong answers", "TLS falls back to an older version", "A URL is modified"],
  "ARP spoofing puts the attacker between hosts and the gateway, so the gateway's MAC changes.");
bq(5, "On-Path & Wireless", "2.4", "An attacker relays traffic between a client and a server. What can they see?",
  ["Only unencrypted traffic", "All traffic, encrypted or not", "Only traffic addressed to them", "Nothing"],
  "Properly encrypted traffic stays protected even when it's relayed.");
bq(5, "On-Path & Wireless", "2.4", "Which is the MOST secure Wi-Fi option?",
  ["WPA3", "WPA2-Personal", "WPA2-Enterprise", "WEP"],
  "WPA3 is the current standard. (WPA3-Enterprise is stronger still.)");
bq(5, "On-Path & Wireless", "2.4", "A network uses neither WPA2 nor WPA3 (it's open). What can an eavesdropper capture?",
  ["All network traffic not encrypted at a higher layer", "Only headers", "Only DNS", "Nothing"],
  "Without Wi-Fi encryption, every frame is readable over the air.");
bq(5, "On-Path & Wireless", "2.4", "In crowded places, someone gets unwanted messages pushed to their phone over Bluetooth. What is this?",
  ["Bluejacking", "Bluesnarfing", "Evil twin", "Rogue AP"],
  "Bluejacking sends unsolicited messages. Bluesnarfing steals data.");
bq(5, "On-Path & Wireless", "2.4", "Data is silently pulled off a phone over an unexplained Bluetooth connection. What is this?",
  ["Bluesnarfing", "Bluejacking", "Evil twin", "War driving"],
  "Unauthorized data theft over Bluetooth is bluesnarfing.");
bq(5, "On-Path & Wireless", "2.4", "Which is NOT a threat on a hotel's WIRED network?",
  ["Evil twins", "Packet capture", "Network attacks", "Worms"],
  "Evil twins are fake wireless access points. They don't apply to a wired jack.");

bq(5, "Application Attacks", "2.4", "A log shows GET /viewarticle.php?view=../../../config.txt. What attack is this?",
  ["Directory traversal", "Buffer overflow", "Directory recursion", "XSS"],
  "../ sequences climb out of the web root to read other files.");
bq(5, "Application Attacks", "2.4", "A request includes ?file=../../../etc/passwd%00.png. What attack is it, and what does it try to return?",
  ["Directory traversal; /etc/passwd", "Replay; passwd.png", "Directory traversal; passwd00.png", "SQL injection; the users table"],
  "%00 is a null byte that cuts off the \".png\", so the server opens /etc/passwd.");
bq(5, "Application Attacks", "2.4", "An attacker uses a web app flaw to get root on the server. What is this?",
  ["Privilege escalation", "XSS", "SQL injection", "Race condition"],
  "Going from limited access to root/admin is (vertical) privilege escalation.");
bq(5, "Application Attacks", "2.4", "A user discovers he can use su to run programs as a coworker with the same access level. What is this?",
  ["Horizontal privilege escalation", "Vertical privilege escalation", "Replay", "Forgery"],
  "Moving sideways to another account at the same level is horizontal escalation.");
bq(5, "Application Attacks", "2.4", "A fake cmd.exe in System32 can run as administrator. What attack is this?",
  ["Privilege escalation", "Buffer overflow", "Replay", "On-path"],
  "Replacing a trusted binary to gain admin rights is privilege escalation.");
bq(5, "Replay Attacks", "2.4", "An IPS sees the same SESSIONID used from two very different IP addresses. What should be investigated?",
  ["Session replay or hijacking", "SQL injection", "XSS", "SSRF"],
  "A stolen session token reused from another host is a replay of the session.");
bq(5, "Replay Attacks", "2.4", "What usually comes FIRST in a credential replay attack?",
  ["Capturing credentials with an on-path position", "Brute forcing", "SQL injection", "Phishing for MFA"],
  "You have to capture something before you can replay it.");
bq(5, "Replay Attacks", "2.4", "Which protocol is MOST associated with credential relay attacks?",
  ["NTLM", "TLS", "RDP", "SQL"],
  "NTLM challenge-response can be relayed to another server (NTLM relay).");

bq(5, "Crypto Attacks", "2.4", "What do you call two different files that produce the same hash?",
  ["A collision", "A birthday attack", "A downgrade", "A rainbow match"],
  "A collision is the result. The birthday attack is a way of finding one.");
bq(5, "Crypto Attacks", "2.4", "How does a birthday attack against a digital signature work?",
  ["Make variants of a malicious document until one's hash matches the legitimate document's hash", "Match file dates", "Encrypt both documents", "Match file sizes"],
  "If the hashes match, the signature on the good document also validates the bad one.");
bq(5, "Crypto Attacks", "2.4", "What is the BEST way to stop TLS downgrade attacks on a web server?",
  ["Disable fallback to old protocol versions and weak cipher suites", "Require new browsers", "Run an IDS", "Use a longer certificate"],
  "If weak options aren't offered, the attacker has nothing to downgrade to.");

bq(5, "Password Attacks", "2.4", "Logs show many different accounts each tried with the same small set of common passwords. What is this?",
  ["Password spraying", "Brute force", "Dictionary attack on one account", "Credential stuffing with unique passwords"],
  "Spraying tries a few passwords across many accounts to avoid lockouts.");
bq(5, "Password Attacks", "2.4", "Software tries a series of passwords against one account, changing each slightly. What attack is this?",
  ["Brute force", "Rainbow table", "Spraying", "Session hijacking"],
  "Systematically trying variations on a target account is brute force.");
bq(5, "Password Attacks", "2.4", "Which TWO files are the usual targets of offline password attacks? (Choose two.)", 2,
  ["The Windows SAM", "Linux /etc/shadow", "Linux /etc/passwd", "The Windows Registry hive for user settings"],
  "SAM and /etc/shadow hold the password hashes. /etc/passwd hasn't stored hashes for years.");

bq(5, "Indicators of Compromise", "2.4", "A user logs in from Lagos, then 40 minutes later from Toronto. Which indicator is this?",
  ["Impossible travel", "Concurrent sessions", "Resource inaccessibility", "Blocked content"],
  "No one can physically travel that far that fast.");
bq(5, "Indicators of Compromise", "2.4", "When are concurrent sessions MOST likely a sign of compromise?",
  ["When one account is active from two different locations at once", "On the same PC", "On two PCs issued to the same user", "In the same building"],
  "One person can't be in two places at the same time.");
bq(5, "Indicators of Compromise", "2.4", "Linux audit.log is empty, yet the server has been up for a month. What is MOST likely?",
  ["The log was wiped (missing logs)", "A reboot", "A permissions error", "Normal behavior"],
  "Attackers clear logs to hide what they did.");
bq(5, "Indicators of Compromise", "2.4", "An hourly backup script ran several times in the last hour. Which indicator is this?",
  ["Out-of-cycle logging", "Concurrent session usage", "Missing logs", "Impossible travel"],
  "Activity happening outside its normal schedule is out-of-cycle.");
bq(5, "Indicators of Compromise", "2.4", "One home directory suddenly filled /usr with hundreds of new files. Which indicator is this?",
  ["Resource consumption", "Resource inaccessibility", "Blocked content", "Impossible travel"],
  "Unexpected use of disk, CPU, or bandwidth is resource consumption.");
bq(5, "Indicators of Compromise", "2.4", "A system keeps hitting a DNS sinkhole that redirects known-bad domains. Which indicator is this?",
  ["Blocked content", "Resource inaccessibility", "Missing logs", "Published/documented"],
  "Repeated attempts to reach blocked sites suggest something on the host is trying to call out.");
bq(5, "Indicators of Compromise", "2.4", "An account is locked out after repeated failed logins. What should admins do FIRST to look for malicious activity?",
  ["Review the authentication logs", "Reset the password", "Open an incident", "Interview the user"],
  "The logs show where the attempts came from and whether this is an attack or a typo.");
bq(5, "Indicators of Compromise", "2.4", "Unusual outbound traffic, logins from odd places, and spikes in database reads are all examples of what?",
  ["Indicators of compromise", "Threat maps", "OSINT", "Predictive analysis"],
  "They're the observable traces an attack leaves behind.");
bq(5, "Indicators of Compromise", "2.4", "Which log confirms or rules out impossible travel for logins to a Linux server?",
  ["/var/log/auth.log", "/var/log/cron.log", "/var/log/messages", "/var/log/kern.log"],
  "auth.log (or /var/log/secure on RHEL) records logins and their sources.");
bq(5, "Indicators of Compromise", "2.4", "Where should you look for concurrent session use in a web app?",
  ["Authentication logs", "Antivirus logs", "Firewall logs only", "DHCP logs"],
  "Sessions start at login, so the authentication logs show overlaps.");

// ── 2.5 mitigation (Day 6) ──
bq(6, "Segmentation & Access", "2.5", "Workloads of different sensitivity share one virtualization cluster. What keeps a breach in one from spreading?",
  ["Segmentation", "Monitoring", "Application allow listing", "Least privilege"],
  "Separate segments (VLANs, security groups) limit lateral movement between sensitivity levels.");
bq(6, "Segmentation & Access", "2.5", "Admin rights are checked out only when needed and removed when the task is done. Which principle is this?",
  ["Least privilege (just-in-time access)", "Segmentation", "Isolation", "Configuration enforcement"],
  "Permissions exist only for as long as they're needed.");
bq(6, "Segmentation & Access", "2.5", "Which control on Cisco routers allows or denies traffic by IP address, port, and protocol?",
  ["ACLs", "VLANs", "HIPS", "NAC"],
  "Access control lists filter packets on those fields.");
bq(6, "Segmentation & Access", "2.5", "Which ACL stops hosts in 10.10.10.0/24 from using SSH into 10.10.20.0/24?",
  ["DENY IP 10.10.10.0/24 * 10.10.20.0/24 22", "PERMIT IP 10.10.10.0/24 * 10.10.20.0/24 22", "DENY IP 10.10.20.0/24 * 10.10.10.0/24 22", "PERMIT IP 10.10.20.0/24 * 10.10.10.0/24 22"],
  "Source = the users' subnet, destination = the target subnet, port 22, action deny.");
bq(6, "Segmentation & Access", "2.5", "A compromised host must be stopped from affecting others right away. What should happen?",
  ["Isolate it", "Scan it with antivirus", "Patch it", "Change default passwords"],
  "Isolation cuts its network access, so nothing spreads while you investigate.");
bq(6, "Segmentation & Access", "2.5", "A legacy system with known flaws can't be fixed. Which is NOT an acceptable isolation or segmentation option?",
  ["Relying on the outdated OS to confuse attackers", "Disconnecting it from the network", "Putting it behind a dedicated firewall", "Moving it to a protected VLAN"],
  "Obscurity isn't a control.");
bq(6, "Segmentation & Access", "2.5", "A company needs the MOST control over which applications can run on its laptops, whatever the admin effort. What should it use?",
  ["An application allow list", "An application deny list", "An ACL", "Segmentation"],
  "Allow lists run only approved software. That's the strictest model, and the most work to maintain.");
bq(6, "Segmentation & Access", "2.5", "Under an application allow list, how does an employee get a new app?",
  ["Request it, and admins approve and add it", "Install it as admin", "Add it to the list themselves", "Jailbreak the PC"],
  "Users can't change the allow list. Changes go through IT.");
bq(6, "Hardening", "2.5", "Which hardening step BEST protects workstations from ransomware?",
  ["Install endpoint protection (EPP/EDR)", "Install a host firewall", "Install a HIPS", "Remove unneeded software"],
  "Endpoint protection detects and blocks ransomware behavior on the host.");
bq(6, "Hardening", "2.5", "A traveling salesperson uses untrusted hotel networks. What hardening BEST protects the laptop from network attacks?",
  ["A host-based firewall", "Disk encryption", "EDR", "XDR"],
  "A host firewall blocks unsolicited inbound connections on any network.");
bq(6, "Hardening", "2.5", "A stolen laptop shouldn't lead to a data breach. Which hardening technique fits BEST?",
  ["Encryption", "HIPS", "Disabling ports", "Changing default passwords"],
  "Encrypted drives are useless to the thief.");
bq(6, "Hardening", "2.5", "Removing unneeded software from a new laptop does what?",
  ["Shrinks the attack surface AND reduces future patching", "Speeds up boot only", "Encrypts the disk", "Meets backup requirements"],
  "Less software means fewer vulnerabilities and fewer things to patch.");
bq(6, "Hardening", "2.5", "Which is NOT a common anti-malware hardening step?",
  ["Disk encryption", "EDR", "Limiting admin rights", "Antivirus"],
  "Encryption protects data at rest. It doesn't stop malware from running.");
bq(6, "Hardening", "2.5", "New networked printers have web management pages. What should be done FIRST?",
  ["Change the default administrator password", "Update the firmware", "Change the IP address", "Disable all services"],
  "Default credentials are published online and are attackers' first try.");
bq(6, "Hardening", "2.5", "A device's scan shows TCP 22, 80, and 443 open. Policy allows only encrypted management. Which port should be closed?",
  ["80", "22", "443", "22 and 80"],
  "HTTP (80) is cleartext. SSH (22) and HTTPS (443) are encrypted.");
bq(6, "Hardening", "2.5", "An nmap scan shows TCP 23 open. What's the issue?",
  ["Telnet is cleartext and should be disabled (use SSH)", "Low ports must all be closed", "SSH is insecure", "Ports below 1024 must be firewalled"],
  "Port 23 = Telnet, which sends credentials in plain text.");
bq(6, "Hardening", "2.5", "Port 1433 is open on a server. What attacks should be expected?",
  ["Attacks on Microsoft SQL Server", "Oracle attacks", "Web attacks", "Print server attacks"],
  "1433 = MS SQL. Oracle uses 1521.");
bq(6, "Hardening", "2.5", "TCP 515 is exposed to the internet. What should be reported?",
  ["An exposed print server (LPD)", "An exposed camera", "A UPS console", "An exposed IoT hub"],
  "515 is the line printer daemon.");
bq(6, "Hardening", "2.5", "Why do hardening checklists say to disable unneeded ports and protocols?",
  ["To reduce the attack surface", "To speed up scans", "To reduce log volume", "To free up ports"],
  "Every listening service is something that could be exploited.");
bq(6, "Hardening", "2.5", "A team wants to deploy HIPS with third-party threat feeds on servers. What concern should be expected?",
  ["False positives could block legitimate traffic and cause outages", "It breaks least privilege", "It bypasses allow lists", "It weakens segmentation"],
  "Prevention systems act inline, so a bad rule can stop real business traffic.");
bq(6, "Hardening", "2.5", "A company wants a tool on desktops that actively blocks attacks using signatures, heuristics, and anomaly detection. What fits?",
  ["HIPS", "HIDS", "Firewall", "Antimalware only"],
  "The P in HIPS = prevention. HIDS only detects.");
bq(6, "Hardening", "2.5", "What's the FIRST step after a 9.6 CVSS Windows vulnerability is announced?",
  ["Check whether a patch is available", "Isolate every system", "Disable the service", "Install a firewall"],
  "Patching is the primary fix. Compensating controls come in if there isn't a patch.");
bq(6, "Hardening", "2.5", "What's the BEST fix for a Linux kernel vulnerability?",
  ["Patch the operating system (kernel)", "Patch the application", "Install a HIPS", "Segment the server"],
  "The kernel is part of the OS, so update it.");
bq(6, "Hardening", "2.5", "Microsoft Intune and Jamf provide which mitigation?",
  ["Configuration enforcement", "Decommissioning", "Segmentation", "HIPS"],
  "MDM/UEM tools push and enforce configuration baselines.");
bq(6, "Hardening", "2.5", "A server held sensitive data and is being decommissioned. Which step protects the data?",
  ["Physically destroy (or securely sanitize) the drives", "Reformat the drives", "Remove it from inventory", "Destroy the whole server"],
  "Reformatting leaves data recoverable. Destroying the drives is enough; the chassis doesn't matter.");
bq(6, "Hardening", "2.5", "After the drives are wiped or destroyed, what usually comes next in decommissioning?",
  ["Removing the system from inventory", "Wiping RAM", "Removing memory", "Re-imaging"],
  "Inventory and asset records are updated last, so you can account for every asset.");
bq(6, "Hardening", "2.5", "Which tool BEST identifies and alerts on issues across thousands of servers' logs?",
  ["A SIEM", "Centralized logging alone", "An IPS", "EDR"],
  "A SIEM collects AND correlates logs and generates alerts.");
bq(6, "Hardening", "2.5", "What is encryption's PRIMARY purpose as an enterprise control?",
  ["Preserving confidentiality", "Availability", "Least privilege", "Physical security"],
  "Encryption keeps data secret from anyone without the key.");
bq(6, "Hardening", "2.5", "Which mitigation uses VLANs to separate systems?",
  ["Segmentation", "Encryption", "HIPS", "Patching"],
  "VLANs are the most common way to segment a network.");
