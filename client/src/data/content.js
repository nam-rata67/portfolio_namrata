export const identity = {
  name: 'Namrata Chougule',
  email: 'namratachougule2004@gmail.com',
  linkedin: 'https://www.linkedin.com/in/namrata-chougule',
  github: 'https://github.com/nam-rata67',
  location: 'Barwad, Nipani, Karnataka',
  resume: '/Namrata_Chougule_Resume.pdf'
};
export const capabilities = [
  {id:'desktop',number:'01',tag:'END-USER SUPPORT',title:'Desktop & Windows',summary:'Helping everyday systems get back to a smooth, reliable state.',skills:['Windows 10 / 11','Installation & setup','Drivers & Device Manager','Dual boot & BitLocker','OS troubleshooting'],tone:'lavender',icon:'monitor'},
  {id:'hardware',number:'02',tag:'HARDWARE ESSENTIALS',title:'PC & Device Care',summary:'Understanding the components, connections and first checks that matter.',skills:['PC components','BIOS / UEFI','Bootable USB','Peripheral basics'],tone:'peach',icon:'cpu'},
  {id:'networking',number:'03',tag:'CONNECTED SYSTEMS',title:'Networking Basics',summary:'Tracing connection problems from a device to a network service.',skills:['IPv4 / IPv6','LAN / WAN','DNS / DHCP','VLAN / VTP / ACL','Static routing / RIP v2','BGP basics'],tone:'lime',icon:'network'},
  {id:'diagnostics',number:'04',tag:'METHODICAL THINKING',title:'Troubleshooting',summary:'A calm, structured approach: observe, verify, isolate and resolve.',skills:['Ping & ipconfig','nslookup','Basic printer issues','RDP / AnyDesk','AD & Microsoft 365 basics','Ticketing fundamentals'],tone:'sky',icon:'wrench'}
];
export const cases = [
  {id:'segmentation',category:'NETWORKING PRACTICAL',index:'01',title:'A network with boundaries.',subtitle:'VLANs · Trunks · ACLs',description:'Explored how departments share network infrastructure without automatically sharing unrestricted access.',challenge:'How can separate departments communicate within their own network while controlling access between VLANs?',actions:['Created VLAN-based department groups in Cisco Packet Tracer labs','Practiced trunk links and basic inter-network routing','Tested ping behavior before and after applying access rules'],learning:'Network segmentation and ACL filtering solve different layers of the same access-control problem.',theme:'lavender'},
  {id:'windows',category:'DESKTOP PRACTICAL',index:'02',title:'A smoother Windows setup.',subtitle:'Rufus · Installation · Firmware',description:'Worked through installation media, boot selection and first-level setup checks.',challenge:'What should be checked when a computer does not boot from the expected installation media?',actions:['Prepared bootable installation USB media','Explored BIOS / UEFI boot order and compatibility','Checked basic Windows installation and driver steps'],learning:'A clear sequence of checks is more reliable than changing multiple settings at once.',theme:'lime'},
  {id:'dns',category:'NETWORK DIAGNOSTICS',index:'03',title:'Finding where the connection breaks.',subtitle:'Ping · ipconfig · nslookup',description:'Practiced separating physical connectivity, IP reachability and DNS resolution issues.',challenge:'Why might a website fail to load even when an IP address responds?',actions:['Confirmed physical and local network connectivity','Compared IP reachability with hostname resolution','Reviewed IP, gateway and DNS configuration'],learning:'Connectivity and name resolution are distinct; testing each layer leads to a clearer diagnosis.',theme:'peach'}
];
export const timeline=[
 {date:'Aug 2026 — Present',kind:'CURRENT STUDY',title:'IT Infrastructure',place:'Ligand Software Solutions',description:'Hardware, Windows 10/11, networking, Cisco Packet Tracer and technical support. CCNA, CompTIA A+ and Network+ study in progress.',icon:'network'},
 {date:'2022 — 2026',kind:'GRADUATED',title:'B.E. Computer Science & Engineering',place:'VSM’s S. R. Kothiwale Institute of Technology, Nipani · VTU, Belagavi',description:'Computer Science Engineering graduate · CGPA 8.41 / 10.',icon:'monitor'}
];
export const internships=[
 {date:'Jan — May 2026',title:'Full Stack Web Development Intern',place:'PAT Technologies Pvt. Ltd.',mode:'Online',description:'Developed and tested responsive web applications; collaborated with team members during development sprints.'},
 {date:'Jan — Jul 2026',title:'MERN Stack Developer Intern',place:'Ligand Software Solutions',mode:'Offline',description:'Worked on web applications, REST APIs and authentication; practiced debugging and structured problem-solving.'}
];
export const tools=['Windows 10 / 11','Cisco Packet Tracer','BIOS / UEFI','Device Manager','Rufus','Disk Management','DNS & DHCP','ipconfig','Ping','nslookup','chkdsk','RDP','AnyDesk','Linux CLI','Printer Support'];
export const studyAreas=[
 {title:'Hardware & OS',detail:'CPU, RAM, HDD/SSD, SMPS, BIOS/UEFI, Windows installation, dual boot, BitLocker and drivers.'},
 {title:'Networking',detail:'OSI, TCP/IP, IPv4/IPv6, subnetting, VLAN, VTP, trunking, RIP v2, static routing, ACL and BGP basics.'},
 {title:'Technical support',detail:'RDP, AnyDesk, Active Directory and Microsoft 365 basics; incident, priority, escalation and ticketing.'},
 {title:'Diagnostics',detail:'ipconfig, ping, nslookup, chkdsk, Device Manager, Disk Management and Linux CLI fundamentals.'}
];
