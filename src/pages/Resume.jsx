import { Link } from 'react-router-dom'

function Resume() {
  return (
    <main className="resume-page">
      <div className="resume-grid"></div>

      <div className="resume-container">
        <Link to="/" className="resume-return">
          ← RETURN TO SYSTEM
        </Link>

        <header className="resume-header">
          <p className="resume-kicker">[ PROFESSIONAL RESUME ]</p>

          <h1>ANJAN KUMAR S</h1>

          <h2>CYBER SECURITY ENGINEER</h2>

          <p className="resume-location">Bengaluru, India</p>
        </header>

        <section className="resume-section">
          <h3>[ PROFESSIONAL SUMMARY ]</h3>

          <p>
            Cyber Security Engineer with hands-on experience in security monitoring,
            SIEM alert analysis, log investigation, network traffic analysis, and
            vulnerability assessment. Experienced with Wazuh, ELK Stack, Suricata,
            Snort, Wireshark, and firewall platforms. Skilled in identifying suspicious
            activities, investigating security events, documenting findings, and
            supporting incident response. M.Sc. Cyber Security graduate and CompTIA
            Security+ certified.
          </p>
        </section>

        <section className="resume-section">
          <h3>[ TECHNICAL SKILLS ]</h3>

          <div className="resume-skill-group">
            <strong>SOC OPERATIONS</strong>
            <p>
              Security Monitoring • Alert Triage • Incident Investigation • Log Correlation •
              Suspicious Activity Analysis • IOC Awareness • Incident Documentation •
              Phishing Analysis • Authentication Log Analysis • Incident Severity Classification •
              MITRE ATT&amp;CK Fundamentals • Windows Event Log Analysis • Incident Escalation •
              Remediation Tracking
            </p>
          </div>

          <div className="resume-skill-group">
            <strong>SIEM &amp; DETECTION</strong>
            <p>
              Wazuh • ELK Stack • Suricata • Snort • Custom Detection Rules • Security Event Review
            </p>
          </div>

          <div className="resume-skill-group">
            <strong>NETWORK &amp; ENDPOINT ANALYSIS</strong>
            <p>
              Tcpdump • Nmap • TCP/IP • DNS • HTTP/HTTPS • VLAN • ACL • NAT • VPN • Routing
            </p>
          </div>

          <div className="resume-skill-group">
            <strong>PLATFORMS &amp; SCRIPTING</strong>
            <p>
              pfSense • OPNsense • Linux • Ubuntu • Kali Linux • Windows • Python • Bash
            </p>
          </div>

          <div className="resume-skill-group">
            <strong>SECURITY AUDITING &amp; VULNERABILITY ASSESSMENT</strong>
            <p>
              Cybersecurity Auditing • Security Policy Review • Firewall Auditing •
              Configuration Auditing • Security Controls Assessment • Risk Assessment •
              Audit Report Preparation • Remediation Recommendations • Greenbone/OpenVAS •
              Nessus • Burp Suite • VAPT
            </p>
          </div>
        </section>

        <section className="resume-section">
          <h3>[ EXPERIENCE ]</h3>

          <div className="resume-timeline">
            <article className="resume-job">
              <div className="resume-job-header">
                <div>
                  <h4>Cyber Security Engineer</h4>
                  <span>FCOOS Technologies Pvt. Ltd.</span>
                </div>
                <div className="resume-job-date">November 2026 – Present</div>
              </div>
              <p className="resume-job-type">Bengaluru, India • Full-time</p>
              <p className="resume-job-description">
                Manage and troubleshoot firewall configurations, network security policies,
                VPN, DNS, and routing across pfSense and OPNsense environments.
              </p>
              <p className="resume-job-description">
                Monitor security events, analyse logs, and investigate suspicious activities
                using Wazuh, Suricata, and ELK Stack.
              </p>
              <p className="resume-job-description">
                Perform vulnerability assessments and VAPT on web applications, servers,
                and network infrastructure using Greenbone/OpenVAS, Nessus, and Burp Suite.
              </p>
              <p className="resume-job-description">
                Conduct cybersecurity audits, review security policies and firewall configurations,
                identify security gaps, and prepare audit reports with remediation recommendations.
              </p>
              <p className="resume-job-description">
                Support firewall administration and security monitoring across pfSense and
                OPNsense environments, while handling network security tickets and troubleshooting.
              </p>
              <p className="resume-job-description">
                Support security audits and incident investigations by reviewing system
                configurations, analyzing findings, identifying root causes, and documenting
                remediation steps to reduce security risks.
              </p>
            </article>

            <article className="resume-job">
              <div className="resume-job-header">
                <div>
                  <h4>Junior Security Engineer</h4>
                  <span>FCOOS Technologies Pvt. Ltd.</span>
                </div>
                <div className="resume-job-date">September 2026 – November 2026</div>
              </div>
              <p className="resume-job-type">Bengaluru, India • Full-time</p>
              <p className="resume-job-description">
                Work on network security, VAPT, vulnerability assessment, and security
                auditing to identify security weaknesses and improve system protection.
              </p>
              <p className="resume-job-description">
                Monitor and analyze security logs and network traffic using Wazuh, Wireshark,
                and tcpdump to detect suspicious activities and investigate security alerts.
              </p>
              <p className="resume-job-description">
                Perform vulnerability scans using Greenbone/OpenVAS, Nmap, and Nessus to
                identify open ports, outdated services, and security issues. Prepare reports
                with suitable mitigation steps.
              </p>
              <p className="resume-job-description">
                Configure, manage, and troubleshoot pfSense, OPNsense, and Sophos Firewalls,
                including firewall rules, access controls, network traffic, and connectivity issues.
              </p>
              <p className="resume-job-description">
                Use Linux, Python, and Bash scripting for security tasks, log analysis,
                system troubleshooting, and automation of routine activities.
              </p>
              <p className="resume-job-description">
                Support security audits and incident investigations by reviewing system
                configurations, analyzing findings, identifying root causes, and documenting
                remediation steps to reduce security risks.
              </p>
            </article>

            <article className="resume-job">
              <div className="resume-job-header">
                <div>
                  <h4>Cybersecurity Intern</h4>
                  <span>FCOOS Technologies Pvt. Ltd.</span>
                </div>
                <div className="resume-job-date">March 2026 – August 2026</div>
              </div>
              <p className="resume-job-type">Bengaluru, India • Internship</p>
              <p className="resume-job-description">
                Configured and managed Suricata and Snort IDS/IPS across pfSense, OPNsense,
                and Linux; developed and tuned custom detection rules for malware, SQL
                injection, SSH brute-force, P2P/TOR, ARP spoofing, and other suspicious activity.
              </p>
              <p className="resume-job-description">
                Implemented IPS controls, firewall policies, country-based IP blocking, and
                network access controls; integrated Wazuh, Suricata, and ELK Stack for
                centralized monitoring and alert correlation.
              </p>
              <p className="resume-job-description">
                Performed network traffic analysis and incident investigation using Wireshark
                and Linux.
              </p>
            </article>
          </div>
        </section>

        <section className="resume-section">
          <h3>[ PROJECTS ]</h3>

          <article className="resume-project">
            <h4>Suricata IDS/IPS &amp; SIEM Integration</h4>
            <p>
              Developed and tested 15+ custom IDS/IPS rules; integrated Wazuh, Suricata
              and ELK Stack for centralized monitoring and log correlation.
            </p>
            <div className="resume-project-tags">
              <span>Suricata</span>
              <span>Wazuh</span>
              <span>ELK Stack</span>
              <span>IDS/IPS</span>
            </div>
          </article>

          <article className="resume-project">
            <h4>Network Security &amp; Cisco Lab</h4>
            <p>
              Designed LAN/WAN topologies and configured VLANs, inter-VLAN routing, OSPF,
              static routing, ACLs, DHCP and NAT; performed traffic analysis and troubleshooting.
            </p>
            <div className="resume-project-tags">
              <span>Networking</span>
              <span>Cisco</span>
              <span>VLAN</span>
              <span>OSPF</span>
              <span>ACL</span>
            </div>
          </article>
        </section>

        <section className="resume-section">
          <h3>[ EDUCATION ]</h3>

          <div className="resume-education">
            <div>
              <h4>MSc Cyber Security</h4>
              <p>AMITY University, Bengaluru</p>
              <span>2024 – 2026</span>
              <p>CGPA: 8.11</p>
            </div>

            <div>
              <h4>Bachelor of Computer Application (BCA)</h4>
              <p>KLE Society’s Degree College, Nagarbhavi</p>
              <span>2020 – 2023</span>
              <p>Percentage: 70.73%</p>
            </div>
          </div>
        </section>

        <section className="resume-section">
          <h3>[ CERTIFICATION ]</h3>

          <div className="resume-certification">
            <span className="cert-icon">✓</span>
            <div>
              <h4>CompTIA Security+</h4>
              <p>SY0-701</p>
              <span>Certified • 2026</span>
            </div>
          </div>
        </section>

        <section className="resume-actions">
          <a
            href="/Anjan Kumar S.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-button primary"
          >
            VIEW RESUME ↗
          </a>

          <a
            href="/Anjan Kumar S.pdf"
            download
            className="resume-button secondary"
          >
            DOWNLOAD RESUME ↓
          </a>
        </section>

        <footer className="resume-footer">
          <span>root@anjan</span>
          <span>:</span>
          <span>~/resume</span>
          <span>$</span>
          <span className="cursor"></span>
        </footer>
      </div>
    </main>
  )
}

export default Resume