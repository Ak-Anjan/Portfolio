import { useState } from 'react'
import { Link } from 'react-router-dom'

const PROJECTS = [
  {
    id: '01',
    code: 'PROJECT_01',
    status: '● COMPLETED',
    icon: '⌁',
    title: 'SURICATA',
    subtitle: 'NETWORK SECURITY PROJECT',
    shortDesc:
      'Network security project focused on Suricata IDS/IPS with firewall and security monitoring components.',
    overview:
      'A network security project focused on implementing and documenting Suricata-based network security monitoring, custom detection rules, and IDS/IPS capabilities integrated with pfSense, OPNsense, Wazuh, and ELK Stack.',
    tags: ['SURICATA', 'IDS / IPS', 'NETWORK SECURITY', 'pfSense', 'OPNsense'],
    technologies: [
      { name: 'SURICATA', role: 'IDS / IPS Engine' },
      { name: 'pfSense', role: 'Firewall & Perimeter Security' },
      { name: 'OPNsense', role: 'Firewall / Security Rules' },
      { name: 'WAZUH & ELK', role: 'SIEM & Log Correlation' },
    ],
    materials: [
      { title: 'Network Security Project Summary', type: 'Presentation' },
      { title: 'pfSense Configuration', type: 'Documentation' },
      { title: 'OPNsense Configuration', type: 'Documentation' },
      { title: 'OPNsense Rule Set', type: 'XML / Rule documentation' },
      { title: 'SQL Malware Detection', type: 'Project documentation' },
    ],
    focus: [
      'Network Security Monitoring',
      'Intrusion Detection & Prevention (15+ Custom Rules)',
      'Firewall Security & Access Controls',
      'Centralized SIEM Log Correlation',
      'Security Rule Configuration',
    ],
    repoName: 'Ak-Anjan / Suricata-Project',
    repoUrl: 'https://github.com/Ak-Anjan/Suricata-Project',
  },
  {
    id: '02',
    code: 'PROJECT_02',
    status: '● COMPLETED',
    icon: '❖',
    title: 'CISCO LAB',
    subtitle: 'NETWORK SECURITY & INFRASTRUCTURE',
    shortDesc:
      'Designed LAN/WAN topologies with VLANs, OSPF routing, ACLs, DHCP, NAT, and packet-level traffic analysis.',
    overview:
      'Comprehensive enterprise network security lab designing segmented LAN/WAN topologies, implementing inter-VLAN routing, dynamic routing protocols, access control lists, and performing deep packet traffic troubleshooting.',
    tags: ['CISCO', 'VLAN', 'OSPF', 'ACL', 'NAT / DHCP'],
    technologies: [
      { name: 'CISCO IOS', role: 'Switching & Routing' },
      { name: 'VLAN & TRUNKING', role: 'Network Segmentation' },
      { name: 'OSPF & STATIC', role: 'Dynamic & Static Routing' },
      { name: 'ACLs & NAT', role: 'Traffic Filtering & Translation' },
    ],
    materials: [
      { title: 'LAN/WAN Topology Architecture', type: 'Network Diagram' },
      { title: 'Inter-VLAN & OSPF Routing Config', type: 'Configuration' },
      { title: 'Access Control List (ACL) Policies', type: 'Security Policy' },
      { title: 'Packet Analysis & Troubleshooting Logs', type: 'Lab Report' },
    ],
    focus: [
      'Enterprise LAN/WAN Topology Design',
      'Network Segmentation via VLANs & Inter-VLAN Routing',
      'OSPF & Static Routing Configuration',
      'Perimeter Filtering with Standard & Extended ACLs',
      'DHCP, NAT & Traffic Troubleshooting',
    ],
    repoName: null,
    repoUrl: null,
  },
]

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <main className="projects-page">
      <div className="projects-background-grid"></div>

      <div className="projects-container">
        <Link to="/" className="projects-return">
          ← RETURN TO SYSTEM
        </Link>

        <div className="projects-header">
          <p className="projects-kicker">[ SECURITY PROJECTS ]</p>
          <h1>
            SECURITY <span>PROJECTS</span>
          </h1>
          <p className="projects-subtitle">
            SECURITY ENGINEERING • NETWORK DEFENSE • IDS/IPS
          </p>
        </div>

        {/* PROJECT CARDS */}
        <section className="project-card-section" style={{ flexDirection: 'column', alignItems: 'center', gap: '28px' }}>
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              className="project-card"
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-card-top">
                <span className="project-number">{project.id}</span>
                <span className="project-status">{project.status}</span>
              </div>

              <div className="project-icon">
                <span>{project.icon}</span>
              </div>

              <h2>
                {project.title}
                <span>{project.subtitle}</span>
              </h2>

              <p>{project.shortDesc}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="project-card-footer">
                <span>OPEN PROJECT</span>
                <span className="project-arrow">→</span>
              </div>
            </button>
          ))}
        </section>

        {/* PROJECT POPUP */}
        {selectedProject && (
          <div
            className="project-overlay"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="project-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="project-modal-header">
                <div className="modal-window-controls">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <span>secure-project-module</span>

                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setSelectedProject(null)}
                >
                  ×
                </button>
              </div>

              <div className="project-modal-body">
                <div className="project-modal-kicker">
                  [ {selectedProject.code} ]
                </div>

                <h2>
                  {selectedProject.title}
                  <span>{selectedProject.subtitle}</span>
                </h2>

                <div className="project-line"></div>

                {/* OVERVIEW */}
                <section className="project-detail-section">
                  <h3>
                    <span>[01]</span>
                    PROJECT OVERVIEW
                  </h3>
                  <p>{selectedProject.overview}</p>
                </section>

                {/* TECHNOLOGIES */}
                <section className="project-detail-section">
                  <h3>
                    <span>[02]</span>
                    TECHNOLOGIES
                  </h3>
                  <div className="technology-grid">
                    {selectedProject.technologies.map((tech) => (
                      <div key={tech.name}>
                        <strong>{tech.name}</strong>
                        <small>{tech.role}</small>
                      </div>
                    ))}
                  </div>
                </section>

                {/* PROJECT MATERIAL */}
                <section className="project-detail-section">
                  <h3>
                    <span>[03]</span>
                    PROJECT MATERIAL
                  </h3>
                  <div className="project-files">
                    {selectedProject.materials.map((item) => (
                      <div className="project-file" key={item.title}>
                        <span>▣</span>
                        <div>
                          <strong>{item.title}</strong>
                          <small>{item.type}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* SECURITY FOCUS */}
                <section className="project-detail-section">
                  <h3>
                    <span>[04]</span>
                    SECURITY FOCUS
                  </h3>
                  <div className="security-list">
                    {selectedProject.focus.map((point) => (
                      <p key={point}>
                        <span>[✓]</span>
                        {point}
                      </p>
                    ))}
                  </div>
                </section>

                {/* GITHUB */}
                {selectedProject.repoUrl && (
                  <section className="project-github">
                    <div>
                      <span className="github-label">SOURCE REPOSITORY</span>
                      <strong>{selectedProject.repoName}</strong>
                    </div>

                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="github-button"
                    >
                      VIEW ON GITHUB
                      <span>↗</span>
                    </a>
                  </section>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

export default Projects