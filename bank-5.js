// Domain 5: Security Program Management & Oversight (Days 17–20, objectives 5.1–5.6)

// ── 5.1 governance ──
bq(17, "Governance & Policy", "5.1", "Which document describes how users may and may not use the organization's network, systems, and services?",
  ["Acceptable use policy (AUP)", "Business continuity policy", "Incident response policy", "A standard"],
  "The AUP sets the rules for using company resources.");
bq(17, "Governance & Policy", "5.1", "An employee runs a side business on a company PC, installing personal software and using its USB ports. Which policy addresses this?",
  ["Acceptable use policy", "Clean desk policy", "Mandatory vacation", "Job rotation"],
  "Personal and unauthorized use of company systems is an AUP violation.");
bq(17, "Governance & Policy", "5.1", "What are the four types of documents in a typical security policy framework?",
  ["Policies, standards, procedures, guidelines", "Laws, policies, practices, standards", "Policies, practices, procedures, playbooks", "Registers, audits, scans, reports"],
  "Policies state intent, standards set mandatory specifics, procedures give the steps, and guidelines advise.");
bq(17, "Governance & Policy", "5.1", "What is the key difference between policies and standards?",
  ["Policies state intent; standards define the specific mandatory rules that carry out the policy", "Third parties write policies", "Policies are optional", "There's no difference"],
  "For example: a policy says \"encrypt sensitive data,\" and the standard says \"AES-256.\"");
bq(17, "Governance & Policy", "5.1", "Which BEST describes guidelines?",
  ["Advice that helps people comply with policies and standards (not mandatory)", "Mandatory requirements", "Step-by-step processes", "High-level principles"],
  "Guidelines are recommendations. Procedures are the mandatory steps.");
bq(17, "Governance & Policy", "5.1", "\"All web traffic must use HTTPS\" is what type of standard?",
  ["Encryption", "Access control", "Password", "Physical security"],
  "It specifies how data in transit is encrypted.");
bq(17, "Governance & Policy", "5.1", "\"Accounts can only log in during the employee's working hours\" comes from which standard?",
  ["Access control", "Encryption", "Password", "Physical security"],
  "Time-based login limits are access control rules.");
bq(17, "Governance & Policy", "5.1", "Setting the required fence height belongs to which standard?",
  ["Physical security", "Access control", "Business continuity", "Onboarding"],
  "Fences, lighting, and locks are physical security.");
bq(17, "Governance & Policy", "5.1", "Which is the best default encryption algorithm for an encryption standard when strength is critical?",
  ["AES-256", "AES-128", "SHA-2", "SHA-1"],
  "AES-256 is the strongest common symmetric option. SHA algorithms are hashes, not ciphers.");
bq(17, "Governance & Policy", "5.1", "Banning password hints and storing passwords only as salted hashes are examples of what?",
  ["Password standards", "MFA", "Biometrics", "Knowledge-based passwords"],
  "These are specific password rules, which makes them a standard (following NIST 800-63B).");
bq(17, "Governance & Policy", "5.1", "Why does NIST 800-63B advise against security questions like \"mother's maiden name\"?",
  ["The answers are often easy to find through searches and social media", "Users forget them", "They aren't a factor", "They're stored badly"],
  "Knowledge-based answers are rarely secret.");
bq(17, "Governance & Policy", "5.1", "Choosing Agile with CI/CD would be documented in which policy?",
  ["Software development lifecycle (SDLC)", "Business continuity", "Disaster recovery", "Incident response"],
  "The SDLC policy defines how software is built and released.");
bq(17, "Governance & Policy", "5.1", "What should a change management POLICY include?",
  ["High-level statements of how changes are reviewed, approved, and implemented", "Step-by-step approval procedures", "Change ticket templates", "A list of regulations"],
  "Policies are high level. The detailed steps belong in procedures.");
bq(17, "Governance & Policy", "5.1", "Which is NOT a typical change type in a change policy?",
  ["Legislated changes", "Standard (pre-approved) changes", "Emergency changes", "Normal changes"],
  "Standard, normal, and emergency are the usual categories.");
bq(17, "Governance & Policy", "5.1", "A document states, at a high level, how the organization will handle major incidents and its overall stance. What is it?",
  ["An incident response policy", "A runbook", "An IR standard", "An IR process"],
  "Policy = intent and stance. Playbooks and runbooks hold the detailed steps.");
bq(17, "Governance & Policy", "5.1", "What separates a BC PLAN from a BC POLICY?",
  ["The plan describes how to respond; the policy states high-level intent", "They're the same", "The policy has the steps", "The plan is legal"],
  "Plans and procedures are actionable. Policies set direction.");
bq(17, "Governance & Policy", "5.1", "A team gets a document with step-by-step ransomware handling. What is it?",
  ["A playbook", "The IR policy", "A DR handbook", "A standard"],
  "Playbooks give specific steps for specific incident types.");
bq(17, "Governance & Policy", "5.1", "After writing the high-level IR policy, what should Kelly create for handling specific attacks like DDoS?",
  ["Playbooks", "Standards", "Guidelines", "Regulations"],
  "Playbooks put the policy into action, one incident type at a time.");
bq(17, "Governance & Policy", "5.1", "A card brand's \"What to do if compromised\" document says to notify within 3 days and preserve evidence. What is it?",
  ["A procedure", "A policy", "A checklist", "A playbook"],
  "Required actions in a set order are a procedure.");
bq(17, "Governance & Policy", "5.1", "Which is NOT a typical part of offboarding?",
  ["Copying files to a USB drive for the departing employee", "Returning equipment", "Disabling accounts", "Changing shared passwords"],
  "Sending company data out with someone who's leaving is a data leak.");
bq(17, "Governance & Policy", "5.1", "After leaving a job, someone can still log in to email and shares. What was skipped?",
  ["Offboarding", "An exit interview", "Job rotation", "Governance"],
  "Deprovisioning accounts is the key offboarding step.");
bq(17, "Governance & Policy", "5.1", "A new hire completes orientation, receives credentials, and takes security training. What process is this?",
  ["Onboarding", "Identity proofing", "MAC", "Enrollment"],
  "Onboarding brings people in securely.");
bq(17, "Governance & Policy", "5.1", "A group gives strategic oversight, meets a few times a year, and doesn't run daily operations. What is it?",
  ["A board", "A committee", "A regulator", "An investor group"],
  "Boards set direction and provide oversight.");
bq(17, "Governance & Policy", "5.1", "Who elects a public company's board of directors?",
  ["Shareholders", "Employees", "The CEO", "Regulators"],
  "Shareholders elect the board to oversee the company on their behalf.");
bq(17, "Governance & Policy", "5.1", "Who typically sets up an audit committee?",
  ["The board of directors", "The security office", "Shareholders", "External auditors"],
  "Audit committees are board committees.");
bq(17, "Governance & Policy", "5.1", "Business units manage their own security as they see fit. What governance is this?",
  ["Decentralized", "Centralized", "Board-based", "Committee-based"],
  "Authority is pushed down to the units.");
bq(17, "Governance & Policy", "5.1", "Governance that brings in paid outside experts alongside internal staff is MOST like what?",
  ["Committee-based", "Board-based", "Government-based", "Market-based"],
  "Committees often include outside subject matter experts.");
bq(17, "Governance & Policy", "5.1", "Who is NOT usually a member of an internal security governance committee?",
  ["Regulators", "Subject matter experts", "Management", "Internal legal counsel"],
  "Regulators oversee from the outside.");
bq(17, "Governance & Policy", "5.1", "A US federal agency regulating banks' security practices is which governance structure?",
  ["Government entity", "Board", "Shareholder", "Centralized"],
  "Government bodies impose external governance.");
bq(17, "Governance & Policy", "5.1", "Which source is LEAST useful when reviewing security policies?",
  ["NDAs", "Security logs and reports", "Staff feedback", "Regulation changes"],
  "NDAs protect information. They don't measure whether policy is working.");
bq(17, "Governance & Policy", "5.1", "Which is NOT a regulatory scope a policy must consider?",
  ["Corporate", "Local/regional", "National", "Global"],
  "Regulations come from local, national, and global authorities, not from the company itself.");
bq(17, "Data Roles", "5.1", "Who decides the purposes and means of processing personal data?",
  ["The data controller", "The data processor", "The data custodian", "The data subject"],
  "Controllers decide why and how. Processors act on their instructions.");
bq(17, "Data Roles", "5.1", "What do data processors do?",
  ["Process data on behalf of a controller", "Own the data", "Decide how data is used", "Assign data labels"],
  "They follow the controller's instructions.");
bq(17, "Data Roles", "5.1", "An analytics firm analyzes a company's customer data to find market trends for that company. What is the firm?",
  ["A data processor", "A data controller", "A data owner", "A custodian"],
  "It processes the data for the company, which remains the controller.");
bq(17, "Data Roles", "5.1", "A card payment company processes transactions for merchants worldwide. What is its privacy role?",
  ["Data processor", "Data controller", "Data steward", "Data subject"],
  "It processes card data on the merchants' behalf.");
bq(17, "Data Roles", "5.1", "The person whose personal data is collected is called what?",
  ["The data subject", "The data owner", "The controller", "The processor"],
  "GDPR rights such as erasure belong to data subjects.");
bq(17, "Data Roles", "5.1", "Who assigns classification labels to data?",
  ["The data owner", "The custodian", "The privacy officer", "The sysadmin"],
  "Owners are accountable for classifying and protecting their data.");
bq(17, "Data Roles", "5.1", "Which is NOT a typical duty of a data owner?",
  ["Processing the data", "Classifying it", "Protecting it", "Ensuring its quality"],
  "Owners are accountable. Others (processors, custodians) handle the data day to day.");
bq(17, "Data Roles", "5.1", "Who handles storage and use of data and implements business rules for it?",
  ["Data custodian/steward", "Data owner", "Data processor", "Data subject"],
  "Custodians and stewards run the day-to-day data operations.");
bq(17, "Data Roles", "5.1", "What does a data steward do?",
  ["Carries out data use and security policies", "Creates data", "Interprets laws", "Oversees the whole lifecycle"],
  "Stewards put the owner's policies into practice.");
bq(17, "Data Roles", "5.1", "Which data role is usually MOST senior?",
  ["Data owner", "Data controller", "Data steward", "Data processor"],
  "Owners are senior leaders accountable for a data set.");

// ── 5.2 risk ──
bq(18, "Risk Management", "5.2", "Which TWO factors are combined to describe risk? (Choose two.)", 2,
  ["Probability (likelihood)", "Impact", "Acceptance", "SLE"],
  "Risk = likelihood × impact.");
bq(18, "Risk Management", "5.2", "Experts rate risks from low to high based on their experience. What type of assessment is this?",
  ["Qualitative", "Quantitative", "Ad hoc", "Continuous"],
  "Qualitative uses ratings and judgment, not dollar figures.");
bq(18, "Risk Management", "5.2", "Which method assigns dollar values and probabilities to risks?",
  ["Quantitative risk assessment", "Qualitative", "Change management", "Vulnerability assessment"],
  "Quantitative uses AV, EF, SLE, ARO, and ALE.");
bq(18, "Risk Management", "5.2", "What's a key drawback of quantitative compared with qualitative analysis?",
  ["It needs detailed financial data", "It's subjective", "It needs systems expertise", "It gives clear answers"],
  "Good numbers can be hard to get.");
bq(18, "Risk Management", "5.2", "If timely completion matters more than rigorous detail, which assessment fits?",
  ["Qualitative", "Quantitative", "External", "Internal"],
  "Expert ratings are faster than gathering numbers.");
bq(18, "Risk Management", "5.2", "Assessments needed for regulatory compliance are MOST often done how?",
  ["As recurring assessments", "Ad hoc", "One-time", "Continuously"],
  "Regulations usually require periodic (for example, annual) assessments.");
bq(18, "Risk Management", "5.2", "Which risk assessment style matches a CI/CD pipeline?",
  ["Continuous", "Ad hoc", "One-time", "Third-party"],
  "Constant change calls for constant assessment.");
bq(18, "Risk Management", "5.2", "A one-off assessment is needed of an outdated server the business depends on, before deciding whether to retire it. Which type?",
  ["One-time", "Continuous", "Ad hoc", "Third-party"],
  "A single assessment for a specific decision.");
bq(18, "Risk Management", "5.2", "Buying cybersecurity insurance is which strategy?",
  ["Transfer", "Accept", "Avoid", "Mitigate"],
  "The financial impact shifts to the insurer.");
bq(18, "Risk Management", "5.2", "Deploying a WAF against a known SQL injection attack is which strategy?",
  ["Mitigate", "Transfer", "Accept", "Avoid"],
  "Controls reduce the likelihood or impact.");
bq(18, "Risk Management", "5.2", "Management overrules a proposed phone ban and allows phones in the office anyway. Which strategy?",
  ["Accept", "Avoid", "Transfer", "Mitigate"],
  "They knowingly live with the risk.");
bq(18, "Risk Management", "5.2", "Flood risk at a data center is unacceptable, so the company relocates it. Which strategy is this, and what happened?",
  ["Avoidance, because the risk exceeded the organization's threshold", "Acceptance", "Transfer", "Control failure"],
  "Leaving the risky location removes the risk.");
bq(18, "Risk Management", "5.2", "An unpatchable industrial RTOS is too expensive to replace. Policy says retire it. How can it be kept?",
  ["Request a formal exception", "Transfer the risk", "Document it only", "Ignore the policy"],
  "Exceptions formally approve a deviation, usually with compensating controls.");
bq(18, "Risk Management", "5.2", "A company knows it will be out of GDPR compliance for a year while fixing systems. What is it using?",
  ["An exception", "Transfer", "Avoidance", "Mitigation"],
  "Temporarily operating outside a requirement, with approval, is an exception.");
bq(18, "Risk Management", "5.2", "What's the RIGHT way to approve a system's deviation from a security process?",
  ["All of these: a risk assessment, isolating if needed, and approval through change management", "Only a risk assessment", "Only isolating it", "Only approval"],
  "Exceptions need analysis, controls, and formal approval.");
bq(18, "Risk Management", "5.2", "Patching systems as soon as patches are released is which strategy?",
  ["Mitigation", "Acceptance", "Avoidance", "Transference"],
  "Patches reduce the chance of exploitation.");
bq(18, "Risk Management", "5.2", "Adding bandwidth and servers to absorb DoS attacks is which strategy?",
  ["Mitigation", "Avoidance", "Transfer", "Acceptance"],
  "It lowers the impact of the attack.");
bq(18, "Risk Management", "5.2", "Network segmentation after a malware outbreak is which strategy?",
  ["Mitigate", "Avoid", "Transfer", "Accept"],
  "It limits how far the malware can spread.");
bq(18, "Risk Management", "5.2", "Continuing the current plan but preparing a contingency in case the risk happens is which strategy?",
  ["Accept", "Transfer", "Avoid", "Mitigate"],
  "The risk is accepted. The contingency only prepares for it.");
bq(18, "Risk Management", "5.2", "Hiring a contractor to fully handle a security risk the company lacks the skills for is which strategy?",
  ["Transfer", "Accept", "Mitigate", "Avoid"],
  "Responsibility moves to a third party.");
bq(18, "Risk Management", "5.2", "Categorizing RESIDUAL risk matters MOST for which response?",
  ["Risk acceptance", "Mitigation", "Avoidance", "Transfer"],
  "Whatever is left after controls is what you accept.");
bq(18, "Risk Management", "5.2", "A company will accept up to $10M a year in risk-related losses to pursue its goals. What is this?",
  ["Risk appetite", "Risk acceptance", "Ad hoc risk", "Conservative tolerance"],
  "Appetite is how much risk the organization is willing to take on overall.");
bq(18, "Risk Management", "5.2", "Which describes the point (impact × probability) at which a risk will be accepted or handled?",
  ["Risk threshold", "Risk appetite", "Ad hoc level", "Third-party level"],
  "Below the threshold, accept. Above it, act.");
bq(18, "Risk Management", "5.2", "A government entity with strict regulations will probably have which risk appetite?",
  ["Conservative", "Expansionary", "Neutral", "Authoritarian"],
  "Low tolerance for risk is conservative.");
bq(18, "Risk Management", "5.2", "A company willing to accept significant risk to grow has which risk appetite?",
  ["Expansionary", "Conservative", "Neutral", "Limited"],
  "Expansionary appetites take on risk to grow.");
bq(18, "Risk Management", "5.2", "Which appetite balances risk and goals?",
  ["Neutral", "Conservative", "Expansionary", "Reactionary"],
  "Neutral sits in the middle.");
bq(18, "Risk Management", "5.2", "Which is NOT a recognized risk appetite term?",
  ["Intentional", "Neutral", "Expansionary", "Conservative"],
  "The three appetite terms are expansionary, conservative, and neutral.");
bq(18, "Risk Management", "5.2", "Which document lists and rates an organization's risks?",
  ["Risk register", "Risk appetite plan", "Quantitative register", "Assessment report"],
  "The register tracks each risk with its owner, rating, and response.");
bq(18, "Risk Management", "5.2", "What summarizes the risk register's key items visually for senior leaders?",
  ["A risk matrix (heat map)", "An SLE report", "An ALE report", "A KPI list"],
  "A matrix of likelihood vs. impact is quick to read.");
bq(18, "Risk Management", "5.2", "What shows leadership how risk changed over time in an easy visual?",
  ["Risk trend analysis", "Ad hoc reports", "Risk registers", "Event reports"],
  "Trends show whether the program is working.");
bq(18, "Risk Management", "5.2", "Someone is responsible for making sure risks to the main app's customer data are managed. What role is that?",
  ["Risk owner", "Board member", "Auditor", "Processor"],
  "Each risk in the register has a named owner.");
bq(18, "Risk Management", "5.2", "Which is NOT a characteristic of a useful key risk indicator?",
  ["Inexpensive", "Actionable", "Measurable", "Relevant"],
  "Good KRIs are relevant, measurable, and actionable. Cost isn't one of the criteria.");
bq(18, "Risk Management", "5.2", "A breach exposed thousands of customers' personal data. Which impact is LEAST relevant?",
  ["Availability loss", "Reputation", "Financial", "Data loss"],
  "Nothing went offline. It was a confidentiality breach.");
bq(18, "Risk Management", "5.2", "Which impact is an individual MOST likely to suffer from a PII breach?",
  ["Identity theft", "IP theft", "Fines", "Reputation damage"],
  "Stolen personal data enables fraud against the individual.");
bq(18, "Risk Math & BIA", "5.2", "How is SLE calculated?",
  ["Asset value × exposure factor", "ALE × ARO", "AV × ARO", "MTTR × EF"],
  "SLE = AV × EF.");
bq(18, "Risk Math & BIA", "5.2", "How is ALE calculated?",
  ["SLE × ARO", "AV × EF", "EF ÷ SLE", "SLE ÷ EF"],
  "Annualized loss = loss per event × events per year.");
bq(18, "Risk Math & BIA", "5.2", "Customer data is worth $800,000 and would lose 25% of its value if exposed. What is the SLE?",
  ["$200,000", "$25,000", "$320,000", "$600,000"],
  "$800,000 × 0.25 = $200,000.");
bq(18, "Risk Math & BIA", "5.2", "An asset worth $40,000 has a 50% exposure factor and an ARO of 3. What is the ALE?",
  ["$60,000", "$20,000", "$40,000", "$120,000"],
  "SLE = $20,000; × 3 = $60,000.");
bq(18, "Risk Math & BIA", "5.2", "A $20,000 asset has a 30% EF and a 50% ARO. What is the SLE?",
  ["$6,000", "$3,000", "$10,000", "$14,000"],
  "SLE uses only AV × EF: $20,000 × 0.30 = $6,000. (ALE would be $3,000.)");
bq(18, "Risk Math & BIA", "5.2", "A major breach happens once every 5 years. What ARO should be used?",
  ["0.2", "5", "0.5", "20"],
  "Once in 5 years = 1/5 = 0.2 per year.");
bq(18, "Risk Math & BIA", "5.2", "Someone estimates an ARO of 4. How often do they expect the event?",
  ["Four times a year", "Once every four years", "Once every four months", "Once a year for four years"],
  "ARO = occurrences per year.");
bq(18, "Risk Math & BIA", "5.2", "A database holds 4,000 PII records at $200 each in breach costs, and the yearly breach likelihood is 10%. What is the ALE?",
  ["$80,000", "$800,000", "$8,000", "$400,000"],
  "SLE = $800,000; × 0.10 = $80,000.");
bq(18, "Risk Math & BIA", "5.2", "In a qualitative assessment, how is likelihood measured?",
  ["A scale such as high/medium/low", "0–1 decimal", "Events per year", "1–100"],
  "Qualitative = descriptive ratings.");
bq(18, "Risk Math & BIA", "5.2", "Which is needed to work out a server's SLE?",
  ["The server's value", "Its OS", "Its department", "Its purchase date"],
  "SLE starts from asset value.");
bq(18, "Risk Math & BIA", "5.2", "How is asset value determined?",
  ["Any of these, based on the organization's choice: original cost, depreciated value, or replacement cost", "Only original cost", "Only depreciation", "Only replacement"],
  "Organizations choose the valuation method that fits them.");
bq(18, "Risk Math & BIA", "5.2", "Services must be back within 4 hours of an incident. What is this?",
  ["RTO (recovery time objective)", "RPO", "MTTR", "MTBF"],
  "RTO is the maximum acceptable downtime.");
bq(18, "Risk Math & BIA", "5.2", "What defines how much DATA can acceptably be lost?",
  ["RPO", "RTO", "MTTR", "MTBF"],
  "Recovery point objective = how far back you can afford to restore.");
bq(18, "Risk Math & BIA", "5.2", "A plan has an RTO of 6 hours and an RPO of 1 day. What does that mean?",
  ["Restore within 6 hours, losing at most 1 day of data", "Restore within 1 day, losing at most 6 hours", "Run 6 hours after a 1-day restore", "Nothing specific"],
  "RTO = time to restore; RPO = data loss window.");
bq(18, "Risk Math & BIA", "5.2", "What measures how maintainable or repairable a system is?",
  ["MTTR", "MTBF", "MTTF", "RPO"],
  "Mean time to repair.");
bq(18, "Risk Math & BIA", "5.2", "What measures reliability: the average time a device runs between failures?",
  ["MTBF", "MTTR", "RPO", "ALE"],
  "Mean time between failures.");
bq(18, "Risk Math & BIA", "5.2", "Drives have a 500,000-hour MTBF. When will the first one fail?",
  ["It can't be predicted; MTBF is an average", "At 250,000 hours", "At 500,000 hours", "At 750,000 hours"],
  "Individual drives can fail at any time.");
bq(18, "Risk Math & BIA", "5.2", "Power infrastructure has a 24-hour MTTR, and a warm site takes 12 hours to activate. What should happen after a critical failure if speed matters most?",
  ["Start moving to the warm site immediately", "Wait to see if repair takes under 24 hours", "Wait 12 hours first", "Wait for the vendor"],
  "12 hours beats an expected 24-hour repair.");
bq(18, "Risk Math & BIA", "5.2", "Which is NOT a business impact analysis metric?",
  ["ARO", "RTO", "MTTR", "MTBF"],
  "ARO belongs to quantitative risk math, not the BIA.");
bq(18, "Risk Math & BIA", "5.2", "Which process identifies critical systems and recovery objectives?",
  ["A business impact analysis", "A quantitative assessment", "A penetration test", "A qualitative assessment"],
  "The BIA ranks business functions and sets RTO/RPO.");

// ── 5.3 / 5.4 ──
bq(19, "Third-Party Risk", "5.3", "Which agreement guarantees 99.9% uptime?",
  ["SLA", "MSA", "NDA", "MOU"],
  "Service level agreements define performance with remedies if it isn't met.");
bq(19, "Third-Party Risk", "5.3", "How do you make sure a vendor meets its SLA?",
  ["Define performance targets and penalties in the contract", "Set KPIs for your own team", "Check their maintenance", "Check supply levels"],
  "An SLA only matters if targets are measurable and missing them has consequences.");
bq(19, "Third-Party Risk", "5.3", "Which agreement protects proprietary data shared with third parties?",
  ["NDA", "SLA", "MSA", "BPA"],
  "Non-disclosure agreements bind confidentiality.");
bq(19, "Third-Party Risk", "5.3", "Two companies will co-develop an app and share profits. Which agreement fits?",
  ["BPA (business partnership agreement)", "SLA", "NDA", "MSA"],
  "BPAs cover partnership terms, profits, and losses.");
bq(19, "Third-Party Risk", "5.3", "What's typically in a BPA?",
  ["Profit and loss sharing and adding or removing partners", "Service levels", "Customer expectations", "Interconnection security requirements"],
  "Interconnection security requirements belong to an ISA.");
bq(19, "Third-Party Risk", "5.3", "Which framework agreement lets organizations later issue SOWs for specific work?",
  ["MSA (master service agreement)", "MOU", "SLA", "BPA"],
  "The MSA sets general terms, and each SOW or work order defines a job.");
bq(19, "Third-Party Risk", "5.3", "After an MSA, which document defines specific tasks and deliverables?",
  ["SOW (statement of work) / work order", "MOU", "Punch list", "BPA"],
  "The SOW details scope, deliverables, and timeline.");
bq(19, "Third-Party Risk", "5.3", "Which agreement is less formal than a contract but still matters to both parties?",
  ["MOU", "SLA", "BPA", "ISA"],
  "A memorandum of understanding expresses shared intent.");
bq(19, "Third-Party Risk", "5.3", "Which formal document spells out terms, roles, and responsibilities between two organizations?",
  ["MOA (memorandum of agreement)", "SOW", "BPA", "SLA"],
  "An MOA is more formal than an MOU and defines responsibilities.");
bq(19, "Third-Party Risk", "5.3", "Which clause lets a customer get an independent assessment of a vendor?",
  ["Right-to-audit clause", "Pentest agreement", "Vulnerability scan clause", "Risk assessment agreement"],
  "Right-to-audit lets the customer (or a third party) assess the vendor.");
bq(19, "Third-Party Risk", "5.3", "Why do IaaS providers usually refuse right-to-audit clauses?",
  ["Auditing shared infrastructure puts their other customers at risk", "Cost", "They'd fail", "Regulations"],
  "Shared, multitenant environments can't let one customer audit everyone.");
bq(19, "Third-Party Risk", "5.3", "Which environment is LEAST likely to accept a right-to-audit clause?",
  ["A cloud server provider", "A co-location facility in your state", "A rented HQ", "An out-of-state co-location facility"],
  "Large cloud providers offer SOC reports instead.");
bq(19, "Third-Party Risk", "5.3", "How can a company assess a cloud provider's security before signing?",
  ["Review its existing SOC 2 report", "Scan its production service", "Audit it yourself", "Hire auditors to inspect it"],
  "Providers share SOC reports. Scanning them without permission is not allowed.");
bq(19, "Third-Party Risk", "5.3", "A vendor offers no third-party audit statements. What should be requested before signing to get the most useful data?",
  ["A right-to-audit clause", "Supply chain analysis", "Evidence of internal audits", "A due diligence statement"],
  "If they can't show you an audit, reserve the right to perform one.");
bq(19, "Third-Party Risk", "5.3", "What's the SIMPLEST way to gather security information from many potential vendors?",
  ["Questionnaires", "Third-party audits", "Pentesting them", "OSINT"],
  "Standard questionnaires scale across vendors.");
bq(19, "Third-Party Risk", "5.3", "Which ongoing measure checks that a vendor is performing as expected?",
  ["KPIs", "An MOU", "Regulations", "One-time audits"],
  "KPIs track performance over the life of the contract.");
bq(19, "Third-Party Risk", "5.3", "A vendor's competing interest might make it act against your interests. What is this?",
  ["A conflict of interest", "An insider threat", "An MOU violation", "A SOW violation"],
  "Vendor selection should screen for conflicts.");
bq(19, "Third-Party Risk", "5.3", "Laptop orders are delayed because SSDs and CPUs are short. What risk is this?",
  ["Supply chain", "Financial", "Vendor support", "System integration"],
  "Component shortages are supply chain risk.");
bq(19, "Third-Party Risk", "5.3", "An ISO 27001 certificate from a third party about a vendor is an example of what?",
  ["Vendor assessment (independent assessment)", "Internal audit", "Vulnerability scanning", "Data inventory"],
  "Independent attestations support vendor assessment.");
bq(19, "Third-Party Risk", "5.3", "Acme plans to share your outsourced proprietary data with another vendor. What must it consider first?",
  ["Whether this violates an NDA", "Encrypting it", "Role-based training", "Nothing"],
  "Sharing your data with a fourth party may breach confidentiality terms.");
bq(19, "Third-Party Risk", "5.3", "What do IaaS vendors usually require for customer penetration testing?",
  ["It must follow their rules and may need to be scheduled or approved in advance", "Only third parties can test", "Only the customer can test", "Notify them right after"],
  "Providers publish pentest policies to protect their shared infrastructure.");
bq(19, "Compliance & Privacy", "5.4", "What GDPR right lets someone ask an organization to erase their data?",
  ["The right to be forgotten (erasure)", "The right to deletion", "The right to privacy", "The right to ownership"],
  "Article 17 = right to erasure.");
bq(19, "Compliance & Privacy", "5.4", "Which law requires a data protection officer (DPO) for certain organizations?",
  ["GDPR", "FISMA", "COPPA", "PCI DSS"],
  "GDPR requires a DPO for large-scale processing of personal data.");
bq(19, "Compliance & Privacy", "5.4", "Which standard governs credit card security?",
  ["PCI DSS", "GDPR", "COPPA", "CIS"],
  "The Payment Card Industry Data Security Standard.");
bq(19, "Compliance & Privacy", "5.4", "What is the MOST common statutory consequence of non-compliance?",
  ["Fines", "Reputational damage", "Contract impacts", "Breaches"],
  "Laws impose financial penalties.");
bq(19, "Compliance & Privacy", "5.4", "Which consequence causes the MOST operational harm?",
  ["Loss of license (to operate)", "Fines", "Reputation", "Contract changes"],
  "Without a license, the business can't operate at all.");
bq(19, "Compliance & Privacy", "5.4", "Which penalty is usually imposed on countries rather than companies?",
  ["Sanctions", "Fines", "Loss of license", "Mandatory reporting"],
  "Sanctions are typically applied between nations.");
bq(19, "Compliance & Privacy", "5.4", "A well-known company was careless and exposed millions of customers' data. What's the MOST critical consequence for its customer base?",
  ["Reputational damage", "Fines", "Due diligence", "Contracts"],
  "Lost customer trust drives customers away.");
bq(19, "Compliance & Privacy", "5.4", "If an organization isn't compliant, what impact on its CUSTOMERS is MOST likely?",
  ["Contractual impacts", "Fines", "License loss", "Sanctions"],
  "Customer contracts often require compliance.");
bq(19, "Compliance & Privacy", "5.4", "A firm was partly non-compliant with PCI DSS during a card breach. What penalties might it face?",
  ["All of these: fines, termination of card processing, possibly more", "Only criminal charges", "Only fines", "Only termination"],
  "Card brands and banks can fine the firm or revoke its processing privileges.");
bq(19, "Compliance & Privacy", "5.4", "Taking reasonable steps to meet compliance obligations is called what?",
  ["Due diligence (and due care)", "Stewardship", "Attestation", "Sanctioning"],
  "Due diligence is investigating and planning; due care is acting on it.");
bq(19, "Compliance & Privacy", "5.4", "What two things MOST often drive external compliance reporting?",
  ["Regulators and contractual obligations", "Internal and external audits", "Board reporting", "KPIs"],
  "Laws and contracts require you to report.");
bq(19, "Compliance & Privacy", "5.4", "Which is NOT a common driver of external compliance reporting?",
  ["Reputation", "Contracts", "Regulation", "Licensing"],
  "Reputation is a consequence of non-compliance, not a reporting requirement.");
bq(19, "Compliance & Privacy", "5.4", "How can PCI DSS compliance be met CONSISTENTLY, not just at audit time?",
  ["Automated compliance monitoring", "Annual internal audits", "Annual external audits", "KPIs alone"],
  "Automation checks controls all the time.");
bq(19, "Compliance & Privacy", "5.4", "An EU company sells in several countries. Which legal scope should its compliance review cover?",
  ["All of them: local, national, and global", "Local", "National", "Global"],
  "Every jurisdiction it operates in applies.");
bq(19, "Compliance & Privacy", "5.4", "An organization holds employee health data. What's true for its security policy?",
  ["Review the relevant laws to handle it correctly", "It must be encrypted by law everywhere", "Storing it is prohibited", "All of these"],
  "Requirements depend on the applicable laws.");
bq(19, "Compliance & Privacy", "5.4", "What part of regulations like GDPR pushes organizations to include them in risk assessments?",
  ["Potential fines", "ALE", "RTO", "Likelihood"],
  "Large fines (up to 4% of global turnover) are a major risk.");
bq(19, "Compliance & Privacy", "5.4", "What's TRUE of a data retention policy?",
  ["It sets how long data must be kept (often driven by regulation)", "It requires a clean desk", "It covers configuration changes", "It's a mutual agreement"],
  "Retention defines how long to keep data and when to dispose of it.");

// ── 5.5 / 5.6 ──
bq(20, "Audits & Pentests", "5.5", "Which penetration test gives testers full information about the environment?",
  ["Known environment (white box)", "Unknown environment (black box)", "Partially known", "Third-party"],
  "Testers get documentation and access details.");
bq(20, "Audits & Pentests", "5.5", "Which test BEST simulates a real outside attacker with no inside information?",
  ["Unknown environment (black box)", "Known environment", "Partially known", "Integrated"],
  "Real attackers start with nothing.");
bq(20, "Audits & Pentests", "5.5", "Which test gives the MOST findings for the testers' time?",
  ["Known environment", "Unknown environment", "Partially known", "Third-party"],
  "No time is spent on discovery, so testers go straight to the weak spots.");
bq(20, "Audits & Pentests", "5.5", "Testers get a list of target systems, OSes, and software, but nothing more. Which test is this?",
  ["Partially known environment (gray box)", "Known", "Unknown", "Integrated"],
  "Some information is given, not all.");
bq(20, "Audits & Pentests", "5.5", "Looking up a target in Shodan, archive.org, or social media is what kind of reconnaissance?",
  ["Passive", "Active", "Commercial", "Scanner-based"],
  "No packets are sent to the target.");
bq(20, "Audits & Pentests", "5.5", "Which is ACTIVE reconnaissance?",
  ["Running an nmap scan of the target", "Shodan lookups", "Public records", "Querying a local DNS cache"],
  "Active recon touches the target and could be detected.");
bq(20, "Audits & Pentests", "5.5", "What's the key difference between active and passive recon?",
  ["Active connects to the target and can be detected; passive doesn't", "Active is manual", "Active is only for attackers", "Active needs a known environment"],
  "Detection risk is the deciding factor.");
bq(20, "Audits & Pentests", "5.5", "Researching domains and IPs and then port scanning in the early stages of a pentest is called what?",
  ["Reconnaissance", "Exploitation", "Pivoting", "Reporting"],
  "Recon (passive, then active) comes first.");
bq(20, "Audits & Pentests", "5.5", "The target is only reachable over VPN from an isolated network. What recon is needed?",
  ["Active reconnaissance", "Passive", "OSINT", "Known environment"],
  "Public sources won't show the internal systems.");
bq(20, "Audits & Pentests", "5.5", "A tester follows an employee into a secured area. What kind of test is this?",
  ["Physical", "Defensive", "Offensive", "Integrated"],
  "Testing physical controls like tailgating.");
bq(20, "Audits & Pentests", "5.5", "Which test checks guards, badges, and vestibules?",
  ["Physical penetration test", "Offensive", "Defensive", "Integrated"],
  "Physical controls need physical testing.");
bq(20, "Audits & Pentests", "5.5", "Testers use nation-state techniques to gain deep footholds. Which type is this?",
  ["Offensive (red team)", "Physical", "Defensive", "Integrated"],
  "Offensive testing simulates real adversaries.");
bq(20, "Audits & Pentests", "5.5", "An internal team responds to simulated attacks to train. Which model is this?",
  ["Defensive (blue team)", "Offensive", "Physical", "Integrated"],
  "Defensive exercises test the responders.");
bq(20, "Audits & Pentests", "5.5", "Ongoing red AND blue teaming together (purple) is which methodology?",
  ["Integrated", "Offensive", "Defensive", "Physical"],
  "Integrated testing combines both sides continuously.");
bq(20, "Audits & Pentests", "5.5", "Scope, timing, emergency contacts, and data handling for a pentest are in which document?",
  ["Rules of engagement", "Right to audit", "SLA", "MOU"],
  "RoE sets what's allowed and how the test is run.");
bq(20, "Audits & Pentests", "5.5", "Which is NOT usually in a pentest's rules of engagement?",
  ["A list of user passwords", "In-scope IPs and domains", "Emergency contacts", "Data handling"],
  "Testers aren't handed passwords as part of the RoE.");
bq(20, "Audits & Pentests", "5.5", "After an SOC 2 Type 2 audit, the firm issues a formal statement about the results. What is this?",
  ["Attestation", "Sign-off", "Regulatory defense", "Pentest report"],
  "Attestation is the auditor's formal opinion.");
bq(20, "Audits & Pentests", "5.5", "What does the audit firm provide after receiving management's acknowledgment?",
  ["Attestation", "Compliance reports to third parties", "Customer statements", "Rescans"],
  "The auditor attests once management has responded.");
bq(20, "Audits & Pentests", "5.5", "An auditor employed by the organization to audit its own practices does what kind of audit?",
  ["Internal", "External", "Regulatory", "Compliance"],
  "Internal staff = internal audit.");
bq(20, "Audits & Pentests", "5.5", "Hiring a third party to assess PCI DSS compliance is which audit?",
  ["External compliance audit", "Internal regulatory", "Internal compliance", "External regulatory"],
  "PCI DSS is an industry standard, so this is compliance (not a government regulation), and an outside firm makes it external.");
bq(20, "Audits & Pentests", "5.5", "A small merchant fills out a PCI questionnaire about its own compliance for its bank. What is this?",
  ["A self-assessment (SAQ)", "Internal regulatory audit", "Third-party audit", "External audit"],
  "Small merchants self-assess.");
bq(20, "Audits & Pentests", "5.5", "Which is MOST reliable for confirming a vendor's SOC 2 Type 2 results?",
  ["An independent third-party audit", "An internal audit signed by the CEO", "A self-assessment", "A pentest"],
  "Independence gives credibility.");
bq(20, "Audits & Pentests", "5.5", "A GDPR compliance review with an auditor's annual report is which assessment?",
  ["A regulatory assessment", "A penetration test", "An internal audit", "A self-attestation"],
  "It assesses compliance with a regulation.");
bq(20, "Audits & Pentests", "5.5", "A US healthcare provider must follow HIPAA. Which external assessment fits?",
  ["Regulatory", "Offensive", "Known environment", "Physical"],
  "HIPAA is a federal regulation.");
bq(20, "Audits & Pentests", "5.5", "How do audits and examinations differ?",
  ["Examinations are usually conducted by outside parties, such as regulators; audits are often internal", "Examinations are simpler", "They're the same", "Audits are cheaper"],
  "Regulatory examinations come from outside authorities.");
bq(20, "Security Awareness", "5.6", "What should Evangeline do FIRST when building a security training program?",
  ["Assess the threats and risks the organization faces", "Pick how it's delivered", "Set a budget", "Review regulations only"],
  "Training should address real risks.");
bq(20, "Security Awareness", "5.6", "What's the first step to assess current security awareness?",
  ["A baseline analysis of the starting state", "Follow ISO 27001", "Follow NIST", "Run a pentest"],
  "You need a baseline to measure improvement.");
bq(20, "Security Awareness", "5.6", "How is the effectiveness of an awareness program BEST measured?",
  ["Set and track awareness KPIs (such as phishing click rates)", "An external audit", "Surveys only", "Incident counts only"],
  "KPIs give measurable trends.");
bq(20, "Security Awareness", "5.6", "Why use workshops, online training, AND simulations?",
  ["To match different learning styles", "Compliance only", "Lower cost", "KPIs"],
  "People learn differently, so varied methods work better.");
bq(20, "Security Awareness", "5.6", "What MOST prepares staff to defend against social engineering?",
  ["Awareness training", "EDR", "An NGFW", "Policies alone"],
  "People are the target, so train them.");
bq(20, "Security Awareness", "5.6", "Which is NOT a common sign of a phishing email?",
  ["The recipient's IP address", "False urgency", "An encrypted, password-protected attachment", "Claims of a password problem"],
  "The recipient's IP isn't something users see or use.");
bq(20, "Security Awareness", "5.6", "What's the BEST way for users to report suspicious emails?",
  ["Report them to the internal security team", "Use the email provider's report button", "Delete them", "Click to investigate"],
  "The internal team can act on reports, block senders, and warn others.");
bq(20, "Security Awareness", "5.6", "What effective tactic responds QUICKLY to an ongoing phishing campaign?",
  ["Subscribe to a threat feed and automatically block campaign URLs", "A WAF", "Manual blocking", "Training only"],
  "Automation reacts faster than people.");
bq(20, "Security Awareness", "5.6", "What are the three categories of anomalous behavior?",
  ["Risky, unexpected, unintentional", "Recurring, occasional, unique", "Active, passive, integrated", "Insider, accidental, unintentional"],
  "The three behavior categories in objective 5.6.");
bq(20, "Security Awareness", "5.6", "A user repeatedly fails logins because they mistype the password. How is this behavior classified?",
  ["Unintentional", "Risky", "Unexpected", "Insider"],
  "Honest mistakes are unintentional.");
bq(20, "Security Awareness", "5.6", "Out of curiosity, an employee clicks a \"salary list\" link from \"HR\" without checking it. How is this classified?",
  ["Risky", "Unexpected", "Unintentional", "Irresponsible"],
  "Knowingly ignoring caution is risky behavior.");
bq(20, "Security Awareness", "5.6", "A workstation sends large volumes of data to an off-site web server. How should this be classified?",
  ["Unexpected", "Risky", "Unintentional", "An insider threat"],
  "It's abnormal for that system, so investigate.");
bq(20, "Security Awareness", "5.6", "A user's VPN is active from the US and Chile at the same time, likely shared with someone else. What threat is this?",
  ["Insider", "Social engineering", "Nation-state", "Anomalous only"],
  "Deliberately giving access to an outsider is insider threat behavior.");
bq(20, "Security Awareness", "5.6", "Staff are trained not to reveal security tools or configurations to outsiders. What is this?",
  ["Operational security (OPSEC)", "Awareness training", "Social engineering", "Insider threat"],
  "OPSEC protects details attackers could use.");
bq(20, "Security Awareness", "5.6", "Working in public, an employee keeps others from seeing her screen. What is this?",
  ["Situational awareness", "Insider threat", "Social engineering", "Risky behavior"],
  "Being aware of your surroundings prevents shoulder surfing.");
bq(20, "Security Awareness", "5.6", "Which is a common password management practice?",
  ["Changing passwords when necessary, such as after a compromise", "Disabling MFA", "Reusing passwords", "Using hints"],
  "Current NIST guidance: change passwords on evidence of compromise, not on a schedule.");
bq(20, "Security Awareness", "5.6", "Which has the BIGGEST impact on organizational password security?",
  ["Requiring an enterprise password manager", "Annual training", "Adopting NIST rules alone", "Biometrics"],
  "Managers make unique, strong passwords practical.");
bq(20, "Security Awareness", "5.6", "Which is NOT a common hybrid-work security practice?",
  ["Installing security cameras in homes", "VPNs", "Secure Wi-Fi", "Physical security of devices"],
  "Monitoring employees' homes is invasive and not standard.");
bq(20, "Security Awareness", "5.6", "What do organizations usually give new users to explain security goals and high-level practices?",
  ["Policy handbooks", "Audit reports", "Runbooks", "Pentest reports"],
  "Handbooks summarize policies for staff.");
