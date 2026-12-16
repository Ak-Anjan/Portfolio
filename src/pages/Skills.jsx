import { useState } from 'react'
import { Link } from 'react-router-dom'

const SKILLS = [
  {
    id: 'soc',
    code: 'SOC',
    title: 'SOC OPERATIONS',
    level: 'CORE',
    description:
      'Monitoring security events, investigating suspicious activities, triaging alerts and supporting incident response.',
    technologies: [
      'Security Monitoring',
      'Alert Triage',
      'Incident Response',
      'Incident Investigation',
      'Log Analysis',
      'Threat Detection',
    ],
    details: [
      'Security alert monitoring',
      'Initial incident investigation',
      'Suspicious activity analysis',
      'Incident documentation',
      'Root cause analysis',
      'Incident escalation support',
    ],
  },
  {
    id: 'siem',
    code: 'SIEM',
    title: 'SIEM & LOG ANALYSIS',
    level: 'CORE',
    description:
      'Analysing security events and system logs using centralized monitoring platforms to identify potential threats.',
    technologies: [
      'Wazuh',
      'ELK Stack',
      'Syslog',
      'Log Correlation',
      'Event Monitoring',
      'Firewall Logs',
    ],
    details: [
      'Centralized log monitoring',
      'Security event analysis',
      'Log collection and correlation',
      'Alert investigation',
      'Firewall syslog integration',
      'Suspicious event identification',
    ],
  },
  {
    id: 'network',
    code: 'NET',
    title: 'NETWORK SECURITY',
    level: 'CORE',
    description:
      'Securing and troubleshooting network infrastructure through traffic analysis, network monitoring and access controls.',
    technologies: [
      'TCP/IP',
      'DNS',
      'VLAN',
      'VPN',
      'NAT',
      'ACL',
      'Wireshark',
      'tcpdump',
      'Nmap',
    ],
    details: [
      'Network traffic analysis',
      'Packet capture and inspection',
      'Network troubleshooting',
      'Port and service scanning',
      'Network access control',
      'Connectivity investigation',
    ],
  },
  {
    id: 'firewall',
    code: 'FW',
    title: 'FIREWALL SECURITY',
    level: 'CORE',
    description:
      'Managing firewall configurations, security policies, traffic filtering and perimeter security across network environments.',
    technologies: [
      'pfSense',
      'OPNsense',
      'Sophos Firewall',
      'Palo Alto',
      'FortiGate',
      'Firewall Rules',
      'NAT',
      'VPN',
    ],
    details: [
      'Firewall rule management',
      'Security policy configuration',
      'NAT configuration',
      'Firewall troubleshooting',
      'VPN configuration and support',
      'Traffic filtering and monitoring',
    ],
  },
  {
    id: 'ids',
    code: 'IDS',
    title: 'IDS/IPS & THREAT DETECTION',
    level: 'ACTIVE',
    description:
      'Monitoring network activity and identifying suspicious traffic using intrusion detection and prevention technologies.',
    technologies: [
      'Suricata',
      'Snort',
      'Custom Rules',
      'IDS/IPS',
      'Network Alerts',
      'Threat Detection',
    ],
    details: [
      'Intrusion detection monitoring',
      'Custom detection rule creation',
      'Network threat identification',
      'Alert analysis',
      'Suricata integration with Wazuh',
      'Suspicious traffic investigation',
    ],
  },
  {
    id: 'vapt',
    code: 'VAPT',
    title: 'VULNERABILITY ASSESSMENT',
    level: 'CORE',
    description:
      'Identifying security weaknesses in web applications, servers and network devices through vulnerability assessment and security testing.',
    technologies: [
      'Greenbone/OpenVAS',
      'Nessus',
      'Nmap',
      'Burp Suite',
      'OWASP',
      'CVSS',
    ],
    details: [
      'Vulnerability scanning',
      'Web application security testing',
      'Network vulnerability assessment',
      'Risk identification',
      'Security audit support',
      'Remediation recommendations',
    ],
  },
  {
    id: 'linux',
    code: 'LNX',
    title: 'LINUX & SYSTEM SECURITY',
    level: 'ACTIVE',
    description:
      'Working with Linux environments, system administration, security services and troubleshooting.',
    technologies: [
      'Ubuntu',
      'Kali Linux',
      'Windows',
      'Bash',
      'Python',
      'SSH',
      'rsyslog',
      'systemd',
    ],
    details: [
      'Linux system administration',
      'Service and process management',
      'System log analysis',
      'Security tool deployment',
      'Shell scripting fundamentals',
      'System troubleshooting',
    ],
  },
  {
    id: 'cti',
    code: 'CTI',
    title: 'THREAT INTELLIGENCE',
    level: 'DEVELOPING',
    description:
      'Exploring threat intelligence data and indicators of compromise to understand emerging cyber threats.',
    technologies: [
      'ThreatFox',
      'IOC Analysis',
      'Threat Feeds',
      'Malware Intelligence',
      'C2 Indicators',
    ],
    details: [
      'Indicator of compromise analysis',
      'Threat feed monitoring',
      'Malware intelligence research',
      'C2 indicator awareness',
      'Threat intelligence integration',
    ],
  },
]

function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null)

  return (
    <main className="page skills-page">
      <div className="page-top">
        <span className="green">// 02 — SKILLS</span>
      </div>

      <p className="section-command">root@anjan:~$ ./scan_skills.sh</p>

      <div className="skills-title-row">
        <h1 className="page-title">
          SECURITY<span>MATRIX</span>
        </h1>

        <div className="skills-system-status">
          <span></span> {SKILLS.length} MODULES LOADED
        </div>
      </div>

      <div className="skills-grid">
        {SKILLS.map((skill, index) => (
          <button
            type="button"
            className="skill-card"
            key={skill.id}
            onClick={() => setSelectedSkill(skill)}
          >
            <div className="skill-card-top">
              <div className="skill-code">{skill.code}</div>
              <span className="skill-index">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="skill-card-content">
              <h2>{skill.title}</h2>
              <span className="skill-level">{skill.level}</span>
              <p>{skill.description}</p>

              <div className="skill-tech-preview">
                {skill.technologies.slice(0, 4).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="skill-card-footer">
              <span>ACCESS MODULE</span>
              <strong>→</strong>
            </div>
          </button>
        ))}
      </div>

      <Link to="/" className="back-button">
        ← RETURN TO SYSTEM
      </Link>

      {/* SKILL DETAIL POPUP */}
      {selectedSkill && (
        <div
          className="skill-detail-overlay"
          onClick={() => setSelectedSkill(null)}
        >
          <div
            className="skill-detail-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="skill-detail-close"
              onClick={() => setSelectedSkill(null)}
            >
              ×
            </button>

            <div className="skill-detail-header">
              <div className="skill-detail-code">{selectedSkill.code}</div>
              <div>
                <span>SECURITY MODULE</span>
                <h2>{selectedSkill.title}</h2>
              </div>
            </div>

            <div className="skill-detail-status">
              <span></span> STATUS: <strong>{selectedSkill.level}</strong>
            </div>

            <div className="skill-detail-description">
              <span>&gt; OVERVIEW</span>
              <p>{selectedSkill.description}</p>
            </div>

            <div className="skill-detail-section">
              <div className="skill-detail-section-title">
                &gt; TOOLS &amp; TECHNOLOGIES
              </div>
              <div className="skill-tech-list">
                {selectedSkill.technologies.map((tech) => (
                  <span key={tech}>
                    <b>#</b> {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-detail-section">
              <div className="skill-detail-section-title">
                &gt; CORE CAPABILITIES
              </div>
              <div className="skill-capability-list">
                {selectedSkill.details.map((detail, idx) => (
                  <div key={detail}>
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                    <strong>{detail}</strong>
                    <em>VERIFIED</em>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default Skills