// Domain 1: General Security Concepts (Days 1–3, objectives 1.1–1.4)

// ── 1.1 controls ──
bq(1, "Control Types", "1.1", "A DLP agent holds any outgoing email that contains customer account numbers until a reviewer releases it. Which control type is this?",
  ["Preventive", "Detective", "Corrective", "Deterrent"],
  "The email is stopped before the data leaves, so the control prevents the loss. A tool that only alerted after sending would be detective.");
bq(1, "Control Types", "1.1", "Priya sets up file integrity monitoring that emails her when a file in the web root changes. Which control type has she deployed?",
  ["Detective", "Preventive", "Directive", "Compensating"],
  "FIM doesn't stop the change. It notices it and raises an alert, which is detective.");
bq(1, "Control Types", "1.1", "An organization publishes an acceptable use policy that tells staff what they may and may not do on company laptops. Which control type is a policy?",
  ["Directive", "Preventive", "Detective", "Corrective"],
  "Policies and procedures direct behavior. They don't technically stop anything, so they are directive controls.");
bq(1, "Control Types", "1.1", "A legacy controller can't be patched because its vendor went out of business. The team puts it behind a dedicated firewall that blocks the vulnerable service. What type of control is the firewall here?",
  ["Compensating", "Corrective", "Directive", "Deterrent"],
  "When the normal fix (a patch) isn't possible, a different control that reduces the same risk is a compensating control.");
bq(1, "Control Types", "1.1", "After ransomware hit a file server, Omar restores the data from immutable backups. Which control type does the restore represent?",
  ["Corrective", "Preventive", "Detective", "Compensating"],
  "Corrective controls fix the damage after an incident and return systems to normal.");
bq(1, "Control Types", "1.1", "Which of the following is the BEST example of a deterrent control?",
  ["A sign warning that the property is under 24-hour video surveillance", "A badge reader on the server room door", "An IDS that alerts on port scans", "Restoring a server from backup"],
  "A deterrent discourages an attacker from trying. The warning sign makes the target look risky; the badge reader prevents, the IDS detects, and the restore corrects.");
bq(1, "Control Types", "1.1", "Bright exterior lighting is installed around a warehouse loading dock. Which control type does lighting MOST directly provide?",
  ["Deterrent", "Corrective", "Compensating", "Directive"],
  "Well-lit areas discourage intruders who don't want to be seen. Lighting also helps cameras detect, but its primary type on the exam is deterrent.");
bq(1, "Control Categories", "1.1", "A router ACL that only allows a short list of source IP addresses to reach a management port belongs to which control category?",
  ["Technical", "Managerial", "Operational", "Physical"],
  "Controls enforced by hardware or software (ACLs, firewalls, encryption) are technical.");
bq(1, "Control Categories", "1.1", "Which of these is NOT a managerial control?",
  ["Deploying a next-generation firewall", "Conducting an annual risk assessment", "Writing a security plan", "Requiring security review in the change process"],
  "Managerial controls are about planning and oversight: risk assessments, plans, and governance processes. A firewall is a technical control.");
bq(1, "Control Categories", "1.1", "Fences, bollards, access control vestibules, and door locks all belong to which control category?",
  ["Physical", "Technical", "Operational", "Managerial"],
  "They protect the physical space, so they are physical controls.");
bq(1, "Control Categories", "1.1", "Jordan runs a quarterly risk assessment for the company. Which control category is this?",
  ["Managerial", "Technical", "Operational", "Physical"],
  "Risk assessments are management-level activities that guide decisions, which makes them managerial.");

// ── 1.2 fundamentals ──
bq(1, "CIA Triad", "1.2", "Full-disk encryption on company laptops PRIMARILY supports which security goal?",
  ["Confidentiality", "Integrity", "Availability", "Non-repudiation"],
  "Encryption keeps data unreadable to anyone who steals the device, which is confidentiality.");
bq(1, "CIA Triad", "1.2", "Which of the following controls does NOT primarily support availability?",
  ["Disk encryption", "An uninterruptible power supply", "A load balancer", "A second internet connection from a different ISP"],
  "UPSs, load balancers, and redundant links keep services running. Encryption protects confidentiality.");
bq(1, "CIA Triad", "1.2", "Tanya is worried that a planned patch window might run hours longer than scheduled and leave the customer portal down. Which part of the CIA triad is she concerned about?",
  ["Availability", "Integrity", "Confidentiality", "Authenticity"],
  "Unplanned downtime means users can't reach the service, which is an availability problem.");
bq(1, "Non-Repudiation", "1.2", "A security team wants its audit logs to prove later that they haven't been altered and who produced them. What should it do?",
  ["Hash the logs and digitally sign them", "Encrypt the logs with AES", "Compress and archive the logs", "Store the logs on a RAID 1 array"],
  "The hash shows the logs haven't changed, and the signature made with a private key ties them to their source. Encryption alone hides the logs but proves neither.");
bq(1, "Non-Repudiation", "1.2", "Which security property is MISSING when two parties share one symmetric key to protect their messages?",
  ["Non-repudiation", "Confidentiality", "Integrity", "Authentication"],
  "Both parties hold the same key, so either could have produced a message. Only a signature with a private key that one person holds gives non-repudiation.");
bq(1, "AAA", "1.2", "To authenticate a user, what must the user provide?",
  ["An identity claim plus one or more authentication factors", "A role assignment", "An identity-proofing document", "An accounting record"],
  "Authentication checks a claimed identity (such as a username) against one or more factors (password, token, biometric).");
bq(1, "AAA", "1.2", "Which credential is MOST commonly used to identify and authenticate both people and systems?",
  ["Digital certificates", "Usernames", "PINs", "Security questions"],
  "Certificates can be issued to users, servers, and devices alike. Usernames identify, but they don't authenticate anything by themselves.");
bq(1, "AAA", "1.2", "A network team wants central authentication for routers and switches. Which protocol is MOST commonly used for this?",
  ["RADIUS", "SAML", "OpenID Connect", "Kerberos"],
  "RADIUS (and TACACS+) handle AAA for network devices. SAML and OIDC are for web SSO; Kerberos is for Windows domains.");
bq(1, "AAA", "1.2", "Which authentication method is BEST suited to authenticating servers and other systems, not people?",
  ["Certificate-based authentication", "PIN-based authentication", "Knowledge-based questions", "Shared passwords stored in scripts"],
  "Systems can hold a private key and present a certificate on their own, without a human typing anything.");
bq(1, "Authorization Models", "1.2", "Ken uses an authentication service in which clients get a ticket-granting ticket and then use it to request service tickets. Which service is this?",
  ["Kerberos", "RADIUS", "TACACS+", "MS-CHAP"],
  "Ticket-granting tickets are the signature feature of Kerberos.");

bq(2, "Gap Analysis", "1.2", "What does a gap analysis compare?",
  ["Control objectives against the controls in place to meet them", "Two network segments and the links between them", "Compensating controls against the controls they replace", "Last year's budget against this year's"],
  "A gap analysis looks at where you want to be (objectives or a framework) versus what you have, and lists what's missing.");
bq(2, "Gap Analysis", "1.2", "Maria wants to measure her security program against an industry best-practice framework. Which activity fits?",
  ["A gap analysis", "A penetration test", "A vulnerability scan", "A tabletop exercise"],
  "Comparing the program as implemented to a best-practice framework is the definition of a gap analysis.");
bq(2, "Zero Trust", "1.2", "Which zero trust concept limits how far an attacker can get with one set of stolen credentials?",
  ["Threat scope reduction", "Implicit trust zones", "Single sign-on", "Federation"],
  "Zero trust grants least-privilege access per request, so a compromised credential reaches as little as possible. SSO and federation actually extend what one credential opens.");
bq(2, "Zero Trust", "1.2", "In a zero trust design, what is true about network location?",
  ["All communication is secured no matter which network zone it happens in", "Traffic inside the corporate LAN is trusted", "Only traffic in low-trust zones needs encryption", "High-trust zones can skip authentication"],
  "Zero trust removes implicit trust based on location: every connection is authenticated and protected.");
bq(2, "Zero Trust", "1.2", "Which of the following is NOT one of the pillars assessed in the CISA/NIST zero trust maturity model?",
  ["Business model", "Identity", "Devices", "Networks"],
  "The pillars are identity, devices, networks, applications and workloads, and data. The business model isn't one of them.");
bq(2, "ZT Architecture", "1.2", "In a zero trust architecture, which component DECIDES whether a subject gets access, using policy and data such as threat intelligence?",
  ["Policy engine", "Policy enforcement point", "Data plane", "Subject"],
  "The policy engine makes the decision; the policy administrator passes it on; the PEP enforces it on the data plane.");
bq(2, "ZT Architecture", "1.2", "Leah gets an authentication prompt when she tries to open a file share in her company's zero trust environment. Which component is she interacting with?",
  ["Policy enforcement point", "Policy engine", "Policy administrator", "Control plane"],
  "The PEP sits in the data path between the subject and the resource. It's what the user actually touches.");
bq(2, "ZT Architecture", "1.2", "In zero trust terms, what is a user's laptop or phone that requests access to a resource called?",
  ["A subject (or system)", "A policy engine", "A policy enforcement point", "A trust anchor"],
  "Subjects/systems are the users and devices that request access. The other options are architecture components.");
bq(2, "ZT Architecture", "1.2", "A zero trust system checks a request in real time, using the device's security posture, location, and threat data, before allowing it. What is this called?",
  ["Adaptive identity", "Implicit trust", "Static ACLs", "Federation"],
  "Adaptive identity (adaptive authentication) adjusts the decision to context instead of trusting a login once.");
bq(2, "Deception Tech", "1.2", "Sam puts a file named payroll_2025.xlsx on a file server nobody should touch and has DLP alert if it ever leaves the network. What has he deployed?",
  ["A honeyfile", "A honeynet", "A tarpit", "A sinkhole"],
  "A honeyfile is a decoy file. Any access or movement of it signals an intruder.");
bq(2, "Deception Tech", "1.2", "A group of decoy systems is set up across a network segment to study attackers' tools and behavior. What is it called?",
  ["A honeynet", "A honeytoken", "A honeyfile", "A DMZ"],
  "One decoy system is a honeypot. A network of them is a honeynet.");
bq(2, "Deception Tech", "1.2", "Nina adds a fake customer record with a unique email address to the production database. If that address ever receives mail, she knows the data was stolen. What is the fake record?",
  ["A honeytoken", "A honeypot", "A canary deployment", "A watermark"],
  "Honeytokens are fake data items (records, credentials, keys) whose use reveals a breach.");
bq(2, "Physical Controls", "1.2", "A company wants to stop vehicles, accidental or deliberate, from hitting a generator next to its parking lot. What should it install?",
  ["Bollards", "An access control vestibule", "Speed bumps", "A chain-link fence"],
  "Bollards are short, sturdy posts made to stop vehicles. A chain-link fence won't stop a car.");
bq(2, "Physical Controls", "1.2", "Which physical security control is the MOST flexible when a situation needs judgment or an exception?",
  ["Security guards", "Access badges", "Video surveillance", "Access control vestibules"],
  "People can adapt to unusual situations. They are also the most expensive control to keep running.");
bq(2, "Physical Controls", "1.2", "What must an intruder do to get through an access control vestibule (mantrap)?",
  ["Get through two doors in a row, where the second opens only after the first closes", "Get through one door by tailgating", "Present a PIN only", "Climb a fence"],
  "A vestibule has two interlocking doors, which defeats simple tailgating through a single door.");
bq(2, "Physical Controls", "1.2", "Which badge-entry design gives the MOST protection if a badge is stolen or cloned?",
  ["Requiring a PIN along with the badge", "Printing the user's photo on the badge", "Using barcode badges", "Using RFID badges"],
  "A PIN adds something you know, so a stolen badge alone isn't enough.");
bq(2, "Physical Controls", "1.2", "Which combination gives MFA for building entry: something you know AND something you have?",
  ["An access badge and a PIN", "A guard and a badge", "A vestibule and a key", "A guard and a vestibule"],
  "The badge is something you have and the PIN is something you know.");
bq(2, "Sensors & Lighting", "1.2", "Which sensor type detects heat signatures and is the common, affordable choice for open offices?",
  ["Infrared", "Microwave", "Pressure", "Ultrasonic"],
  "Passive infrared (PIR) sensors detect body heat and are cheap and stable. Microwave sensors can be too sensitive and reach through walls.");
bq(2, "Sensors & Lighting", "1.2", "A sensor hidden under a floor mat triggers when someone steps on it. What type of sensor is it?",
  ["Pressure", "Infrared", "Microwave", "Ultrasonic"],
  "Pressure sensors detect weight, such as footsteps.");
bq(2, "Sensors & Lighting", "1.2", "What advantage do microwave sensors have over infrared sensors?",
  ["They can sense motion through some walls and other obstacles", "They detect body heat", "They cost less", "They never cause false alarms"],
  "Microwave sensors cover more ground and penetrate some materials, but that also makes them prone to false alarms.");
bq(2, "Sensors & Lighting", "1.2", "Which of the following is a DETECTIVE physical control?",
  ["Video surveillance", "Bollards", "Fencing", "Locks"],
  "Cameras record and reveal what happened. Fences, bollards, and locks prevent or deter.");

bq(2, "Change Management", "1.3", "A major update failed and the service is down. According to change management best practice, what should the team do?",
  ["Follow the documented backout plan", "Declare a disaster", "Improvise a rollback", "Leave it until the next maintenance window"],
  "The backout plan, written before the change, is the pre-approved way to undo it.");
bq(2, "Change Management", "1.3", "What is the BEST way to estimate how much downtime a planned change will cause?",
  ["Perform the change in a test environment that mirrors production", "Average the downtime of recent changes", "Ask the vendor", "Assume the full maintenance window"],
  "Running the exact change in test shows real timings and surfaces dependency problems before production.");
bq(2, "Change Management", "1.3", "A firm reserves 1–3 a.m. every Sunday for planned changes. What is this time slot called?",
  ["A maintenance window", "Allocated downtime", "An outage budget", "A change freeze"],
  "Maintenance windows are pre-agreed times when changes and downtime are acceptable.");
bq(2, "Change Management", "1.3", "Which change management activity usually involves ONLY the IT team, not business stakeholders?",
  ["Writing the technical backout plan", "Impact analysis", "Change approval", "Choosing the maintenance window"],
  "The backout steps are technical. Impact, approval, and timing all need input from the business.");
bq(2, "Change Management", "1.3", "Database connectivity, access to the authentication system, and network time are examples of what in change management?",
  ["Dependencies", "Allow lists", "Standard operating procedures", "Restricted activities"],
  "A dependency is anything the changed system needs in order to work. Missing one can break the change.");
bq(2, "Change Management", "1.3", "What is the MOST common concern about restarting a production application during an urgent patch?",
  ["The downtime during the restart", "That the restart changes the configuration", "That the patch will be skipped", "That logging stops permanently"],
  "Restarts make the service unavailable for a while, so plan for that downtime.");
bq(2, "Change Management", "1.3", "Which step should come IMMEDIATELY after an application is restarted as part of a change?",
  ["Validation testing to confirm it works", "Closing the change ticket", "A vulnerability scan", "Updating the diagrams"],
  "First confirm the application works. Documentation and scans come afterward.");
bq(2, "Change Management", "1.3", "Why can a website ALLOW list be hard to live with?",
  ["Every needed site must be added by hand, and anything missing breaks work until it's added", "Allow lists let any unknown site through", "Allow lists can't be applied to web traffic", "Allow lists are easy to bypass"],
  "Allow lists are secure (deny by default) but take constant upkeep.");
bq(2, "Change Management", "1.3", "Which activity BEST helps an impact analysis for a planned change?",
  ["A list of dependencies for the affected systems", "A copy of the backout plan", "The vendor's marketing sheet", "A list of everyone in IT"],
  "Knowing what depends on the system shows what the change could break.");
bq(2, "Documentation", "1.3", "Which of these is NOT a typical post-change documentation task?",
  ["Updating vendor contracts", "Updating network diagrams", "Updating procedures", "Updating policies"],
  "Changes affect diagrams, procedures, and sometimes policies. Contracts aren't part of routine change documentation.");
bq(2, "Documentation", "1.3", "A development team uses Git to track every change to its code. Which change management practice is this?",
  ["Version control", "Backout planning", "Stakeholder analysis", "SOP writing"],
  "Git is a version control system: it records each version, who changed it, and why.");
bq(2, "Documentation", "1.3", "Which of these is NOT a common feature of source code version control systems?",
  ["Regression testing", "Atomic commits", "Branching and tagging", "File history"],
  "Version control stores and labels changes. Regression testing is done by test tools.");
bq(2, "Documentation", "1.3", "What term describes the documented, consistent steps an organization follows for every change?",
  ["Standard operating procedures", "A backout plan", "A change freeze", "An impact analysis"],
  "SOPs make sure each change is handled the same, approved way.");

// ── 1.4 crypto ──
bq(3, "Crypto Basics", "1.4", "Which is a currently recommended symmetric encryption algorithm?",
  ["AES-256", "DES", "SHA-1", "RC4"],
  "AES-256 is the modern standard. DES and RC4 are broken, and SHA-1 is a (weak) hash, not encryption.");
bq(3, "Crypto Basics", "1.4", "Which of the following is NOT a transport encryption protocol?",
  ["SAML", "TLS", "IPsec", "SSH"],
  "SAML exchanges authentication assertions. TLS, IPsec, and SSH encrypt data in transit.");
bq(3, "Crypto Basics", "1.4", "Which protocol is MOST often used to add encryption to existing application protocols (HTTP, SMTP, LDAP)?",
  ["TLS", "SSH", "S/MIME", "MPLS"],
  "HTTPS, SMTPS, and LDAPS are all the original protocol wrapped in TLS.");
bq(3, "Symmetric vs Asymmetric", "1.4", "What do we call encryption in which every participant uses the same key?",
  ["Symmetric", "Asymmetric", "Hashing", "Elliptic curve"],
  "Symmetric = one shared secret key. Asymmetric uses a public/private key pair.");
bq(3, "Symmetric vs Asymmetric", "1.4", "Five people each want a private channel with every other person using ONLY symmetric keys. How many keys are needed?",
  ["10", "5", "20", "25"],
  "n(n−1)/2 = 5×4/2 = 10. With asymmetric encryption, 5 key pairs would do.");
bq(3, "Symmetric vs Asymmetric", "1.4", "How many key pairs do four people need to communicate securely with asymmetric encryption?",
  ["4", "1", "8", "12"],
  "Each person needs one key pair and shares the public key with everyone else.");
bq(3, "Asymmetric in Action", "1.4", "Elena encrypts a message to Raj with public key encryption. Which key decrypts it?",
  ["Raj's private key", "Raj's public key", "Elena's private key", "Elena's public key"],
  "You encrypt with the recipient's public key, so only the recipient's private key can decrypt.");
bq(3, "Encryption Levels", "1.4", "A user needs files protected at rest AND while being copied between file shares, with per-user control. Which solution fits?",
  ["File-level encryption", "Full-disk encryption", "Partition encryption", "Volume encryption"],
  "File encryption travels with the file and can be tied to individual users. Disk, volume, and partition encryption only protect data while it sits on that disk.");
bq(3, "Encryption Levels", "1.4", "When is data on a full-disk-encrypted laptop MOST at risk?",
  ["While the user is logged in and using it", "While it's powered off", "During shutdown", "While it's locked at the pre-boot screen"],
  "Once unlocked, the disk's contents are readable to anything running as the user, such as malware.");
bq(3, "Encryption Levels", "1.4", "Lisa wants stolen laptops to reveal nothing if they're off or locked. Which encryption should she use?",
  ["Full-disk encryption", "File-level encryption", "Transport encryption", "Database field encryption"],
  "FDE protects everything on the drive, including the OS, temporary files, and swap.");
bq(3, "Encryption Levels", "1.4", "Which technology is record-level encryption MOST associated with?",
  ["Databases", "Removable USB drives", "Audio files", "Physical disks"],
  "Databases can encrypt at the level of a whole database (TDE), a column/field, or a record.");
bq(3, "Encryption Levels", "1.4", "Which of these is NOT a common type of database encryption?",
  ["Sensitivity-based encryption", "Transparent data encryption", "Column-level encryption", "Field-level encryption"],
  "TDE, column-level, field-level, and record-level are real database options. Sensitivity-based isn't a standard type.");
bq(3, "Encryption Levels", "1.4", "Brian regularly emails contract files to partners. Which encryption fits this use?",
  ["File-level encryption", "Full-disk encryption", "Volume encryption", "Partition encryption"],
  "Only file encryption stays with the file after it leaves the device.");
bq(3, "Hashing", "1.4", "Which approach checks a file's integrity against an original copy without known weaknesses?",
  ["Compare SHA-256 hashes of both files", "Compare MD5 hashes", "Compare SHA-1 hashes", "Compare AES-encrypted copies"],
  "MD5 and SHA-1 have practical collision attacks. AES is encryption, not a hash.");
bq(3, "Salting & Stretching", "1.4", "Which technique makes brute-forcing a weak password harder by forcing each guess to take more computing time?",
  ["Key stretching", "Key rotation", "Key escrow", "Tokenization"],
  "Key stretching (PBKDF2, bcrypt, Argon2) runs the hash many times, so every guess costs more.");
bq(3, "Salting & Stretching", "1.4", "An attacker using rainbow tables sees that two users with the same password have different hashes. What protection is in place?",
  ["Salting", "Key stretching alone", "Password encryption", "Hash rotation"],
  "A unique random salt per password makes identical passwords hash differently and defeats precomputed tables.");
bq(3, "Salting & Stretching", "1.4", "Which salt design is MOST secure?",
  ["A unique random salt generated for each stored hash", "One salt stored in the database for all users", "One salt hard-coded in the program", "A new salt every time the password is checked"],
  "Each hash gets its own salt, stored next to it. A salt that changed at every check would make verification impossible.");
bq(3, "Salting & Stretching", "1.4", "Which of these is NOT a good way to make stolen password files hard to crack?",
  ["Encrypting the plaintext passwords with a symmetric key", "Adding a salt", "Adding a pepper", "Using bcrypt or Argon2"],
  "Encrypted passwords can be decrypted if the key leaks. Passwords should be hashed with a slow, salted algorithm.");
bq(3, "Key Exchange", "1.4", "Diffie-Hellman and RSA are both examples of which kind of solution?",
  ["Key exchange algorithms", "Hashing algorithms", "Certificate revocation methods", "Block ciphers"],
  "Both can be used to agree on or deliver a symmetric session key securely.");
bq(3, "Key Exchange", "1.4", "Which problem does asymmetric encryption solve by publishing public keys?",
  ["Securely exchanging keys", "Collision resistance", "Key length", "Speed of bulk encryption"],
  "Without it, two parties would need a secure channel just to share a secret key.");
bq(3, "Digital Signatures", "1.4", "Which key does Murali use to digitally sign a file?",
  ["His private key", "His public key", "The recipient's public key", "The recipient's private key"],
  "Signing uses the signer's private key. Anyone can verify with the matching public key.");
bq(3, "Digital Signatures", "1.4", "Derek receives a digitally signed message. What does he need from the sender to verify the signature?",
  ["The sender's public key", "The sender's private key", "Derek's private key", "A shared secret key"],
  "The public key checks a signature made with the matching private key.");
bq(3, "Digital Signatures", "1.4", "Jack is emailing a file to a company he has never worked with. How can he give them a way to verify its integrity and origin?",
  ["Digitally sign the file", "Send its hash in a separate email", "Encrypt it with AES", "Send the file size separately"],
  "A signature proves both that the file is unchanged and who sent it. A hash in another email could be faked by the same attacker.");
bq(3, "Digital Signatures", "1.4", "What does code signing produce?",
  ["A hash of the software signed with the developer's private key", "A copy of the code encrypted with the developer's public key", "A hash signed with the developer's public key", "The code encrypted with a symmetric key"],
  "Code signing hashes the code and signs that hash with the private key, so users can check who made it and that it hasn't changed.");
bq(3, "Certificates", "1.4", "Valerie needs one certificate that covers shop.example.com, help.example.com, and future subdomains. Which certificate should she get?",
  ["A wildcard certificate (*.example.com)", "A self-signed certificate", "A root certificate", "A CRL certificate"],
  "A wildcard certificate covers every subdomain at one level.");
bq(3, "Certificates", "1.4", "An attacker stole the private keys behind a company's TLS certificates. What should it do FIRST?",
  ["Revoke the certificates so they're listed on the CA's CRL, then reissue with new keys", "Switch to self-signed certificates", "Change the hostnames", "Wait for the certificates to expire"],
  "A compromised key means anyone can impersonate the site. Revocation tells clients to stop trusting those certificates now.");
bq(3, "Certificates", "1.4", "Which protocol checks a certificate's revocation status in real time?",
  ["OCSP", "CRL", "TLS", "CSR"],
  "OCSP answers \"good, revoked, or unknown\" for one certificate, identified by its serial number. A CRL is a downloadable list.");
bq(3, "Certificates", "1.4", "Which of these is NOT a reason a certificate would appear on a CRL?",
  ["It expired", "Its private key was compromised", "The issuing CA was compromised", "It was issued by mistake"],
  "An expired certificate is invalid on its own; it isn't revoked. CRLs list certificates revoked before they expire.");
bq(3, "Certificates", "1.4", "A server admin runs: openssl req -new -newkey rsa:2048 -nodes -keyout web.key -out web.csr. What did they create?",
  ["A new private key and a certificate signing request", "A signed certificate", "A revocation request", "An OCSP response"],
  "\"req -new\" makes a CSR (and -newkey a key pair). A CA still has to sign it.");
bq(3, "Certificates", "1.4", "What is a self-signed certificate's main drawback?",
  ["It doesn't chain to a trusted root, so clients warn about or reject it", "It can't encrypt traffic", "It can't be used internally", "It expires after one day"],
  "Self-signed certificates encrypt fine, but nobody vouches for them, so trust validation fails unless you install them manually.");
bq(3, "Certificates", "1.4", "Which of the following is NOT usually part of a CSR?",
  ["The organization's phone number", "The common name (server name)", "The organization's legal name", "The public key"],
  "A CSR holds the subject details (CN, O, OU, location, sometimes an email) and the public key. A phone number isn't a standard field.");
bq(3, "Certificates", "1.4", "What do third-party (bring-your-own) certificates let cloud customers do?",
  ["Use certificates for their own domains instead of the provider's domain", "Avoid all certificate costs", "Pick older TLS versions", "Skip CA validation"],
  "Uploading your own certificate lets the service present your domain name securely.");
bq(3, "PKI", "1.4", "What holds the root of trust in a certificate chain?",
  ["The root CA certificate", "A wildcard certificate", "The server certificate", "The CSR"],
  "Trust flows down from the root certificate that clients already trust.");
bq(3, "PKI", "1.4", "Why do organizations use subordinate (intermediate) CAs?",
  ["They issue certificates while the root CA stays offline and protected", "They review CSRs for the root", "They audit the root CA", "They only issue wildcard certificates"],
  "Keeping the root offline limits its exposure. Intermediates do the day-to-day signing, and one can be revoked without replacing the root.");
bq(3, "PKI", "1.4", "Yasmine uploads each laptop's BitLocker recovery key to a protected central repository that admins can use in emergencies. What is this?",
  ["Key escrow", "A hardware security module", "Perfect forward secrecy", "Key stretching"],
  "Key escrow stores copies of keys with a trusted party so data can be recovered.");
bq(3, "PKI", "1.4", "Rafael accidentally emailed his PRIVATE key to coworkers. What should he do?",
  ["Generate a new key pair, revoke the old certificate, and tell people about the new public key", "Ask everyone to delete the email", "Keep using it unless he sees misuse", "Encrypt the old key"],
  "A private key that has left your control can't be made secret again. Replace it.");
bq(3, "Crypto Tools", "1.4", "Which hardware component on a motherboard generates, stores, and protects keys and supports secure boot?",
  ["TPM", "HSM", "CPU cache", "NIC"],
  "The TPM is a chip on the board. HSMs are separate appliances or cards built for high-volume key work.");
bq(3, "Crypto Tools", "1.4", "A cloud provider offers a dedicated HSM. Which capability is it UNLIKELY to provide?",
  ["Validating a server's secure boot process", "Generating keys", "Encrypting and decrypting data", "Creating digital signatures"],
  "Secure boot measurement is a TPM job on the host itself. HSMs do key management and crypto operations.");
bq(3, "Crypto Tools", "1.4", "Which cloud service is built to store and manage secrets and keys?",
  ["A key management system (KMS)", "A certificate authority", "A CSR", "A CASB"],
  "Cloud KMS services (and secrets managers) store, rotate, and control use of keys and secrets.");
bq(3, "Crypto Tools", "1.4", "Apple devices keep keys and biometric data in an isolated part of the system-on-chip. What is it called?",
  ["A secure enclave", "A TPM", "An HSM", "A screened subnet"],
  "The Secure Enclave is a separate processor inside the SoC (best known on iOS devices).");
bq(3, "Crypto Tools", "1.4", "A secure module checks each signed stage as a system boots and reports whether the boot was trustworthy. What is the module called?",
  ["A root of trust", "A boot hash", "A key escrow agent", "A certificate authority"],
  "A hardware root of trust (such as a TPM) anchors measured and secure boot.");
bq(3, "Crypto Tools", "1.4", "Michelle wants to store secrets in the cloud with the HIGHEST security and will pay more for it. What should she choose?",
  ["A dedicated hardware HSM", "A shared cloud HSM", "A virtual TPM", "A secrets file in object storage"],
  "Dedicated (single-tenant) hardware HSMs give the strongest isolation and assurance.");
bq(3, "Obfuscation", "1.4", "A database replaces card numbers with random values and keeps the mapping in a separate, protected lookup table. What is this?",
  ["Tokenization", "Hashing", "Masking", "Steganography"],
  "Tokenization swaps real values for tokens; the token vault maps them back.");
bq(3, "Obfuscation", "1.4", "A shopping site shows a stored card as XXXX-XXXX-XXXX-4821. Which technique is this?",
  ["Data masking", "Tokenization", "Hashing", "Field encryption"],
  "Masking hides part of the value on display while showing enough for the user to recognize it.");
bq(3, "Obfuscation", "1.4", "A forensic analyst thinks extra data is hidden inside an image file an attacker kept. What is this technique called?",
  ["Steganography", "Tokenization", "Image hashing", "Masking"],
  "Steganography hides data inside other files, such as images or audio.");
bq(3, "Obfuscation", "1.4", "Support agents need to confirm a caller's identity without seeing full customer records. Which method fits BEST?",
  ["Data masking (show only partial values, such as the last four digits)", "Steganography", "Hashing the whole record", "Full-disk encryption"],
  "Masking shows just enough to verify and hides the rest.");
bq(3, "Blockchain", "1.4", "Which TWO features define a blockchain ledger? (Choose two.)", 2,
  ["It is shared among participants", "It is immutable", "Any participant can edit past entries", "It is stored on one central server"],
  "Every participant holds a copy of the ledger, and recorded blocks can't be changed.");
bq(3, "Blockchain", "1.4", "A wrong transaction was recorded on a public blockchain. How is it fixed?",
  ["A new correcting transaction is added; both stay in the record", "The original is deleted", "The original is edited", "Miners vote to remove the block"],
  "Because the ledger is immutable, mistakes are fixed with new transactions, never by editing history.");
bq(3, "Blockchain", "1.4", "Who can join an open public blockchain ledger?",
  ["Anyone, at any time", "Only members approved by vote", "Only the ledger's creator", "Only certificate holders"],
  "Open public ledgers are permissionless. Anyone can read and take part.");
bq(3, "Blockchain", "1.4", "What is true of a decentralized blockchain?",
  ["No single person or group controls it", "Only cryptocurrency data can be stored", "The submitter can change data later", "It lives on elected central servers"],
  "Control is spread across all participants.");
