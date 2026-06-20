import { Router, type IRouter } from "express";

const router: IRouter = Router();

const SERVICES = [
  {
    id: "computers",
    icon: "monitor",
    title: "Computer & Laptop",
    desc: "Sales, Repair, Upgrades & Complete Support",
    highlights: [
      "Hardware Repair & Replacement",
      "OS Installation & Configuration",
      "Data Recovery",
      "Performance Upgrades",
    ],
  },
  {
    id: "printers",
    icon: "printer",
    title: "Printer Services",
    desc: "Installation, Repair & Maintenance",
    highlights: [
      "Printer Setup & Driver Installation",
      "Hardware Repairs",
      "Cartridge & Toner Supply",
      "Network Printing",
    ],
  },
  {
    id: "networking",
    icon: "wifi",
    title: "Networking Solutions",
    desc: "LAN, WAN, Router, Switch, Wi-Fi & Cabling",
    highlights: [
      "LAN/WAN Setup",
      "Wi-Fi Planning & Installation",
      "Router & Switch Configuration",
      "Network Troubleshooting",
    ],
  },
  {
    id: "servers",
    icon: "server",
    title: "Server & Security",
    desc: "Server Installation, Firewall & Network Security",
    highlights: [
      "Server Setup & Configuration",
      "Firewall Installation",
      "Network Security Audits",
      "Data Backup Solutions",
    ],
  },
  {
    id: "cctv",
    icon: "camera",
    title: "CCTV Solutions",
    desc: "CCTV Installation, DVR/NVR Setup & Maintenance",
    highlights: [
      "IP & Analog CCTV",
      "DVR/NVR Configuration",
      "Remote Viewing Setup",
      "AMC for CCTV Systems",
    ],
  },
  {
    id: "access-control",
    icon: "lock",
    title: "Access Control",
    desc: "Biometric, Door Access & Attendance Systems",
    highlights: [
      "Biometric Devices",
      "RFID Card Access",
      "Door Controller Setup",
      "Attendance Management",
    ],
  },
  {
    id: "pbx",
    icon: "phone",
    title: "Communication",
    desc: "EPABX / IP PBX Solutions",
    highlights: [
      "EPABX System Setup",
      "IP PBX Installation",
      "VoIP Solutions",
      "Intercom Systems",
    ],
  },
  {
    id: "cabling",
    icon: "git-merge",
    title: "Structured Cabling",
    desc: "Network Cabling & Rack Installation",
    highlights: [
      "Cat6/Cat6A Cabling",
      "Patch Panel & Rack Setup",
      "Cable Management",
      "Fiber Optic Cabling",
    ],
  },
  {
    id: "amc",
    icon: "shield",
    title: "AMC Services",
    desc: "Comprehensive Annual Maintenance Contracts",
    highlights: [
      "Preventive Maintenance Visits",
      "Priority Technical Support",
      "Remote & On-Site Assistance",
      "Reduced Downtime",
    ],
  },
  {
    id: "remote-support",
    icon: "headphones",
    title: "Remote IT Support",
    desc: "Remote Assistance & Troubleshooting",
    highlights: [
      "Remote Desktop Access",
      "Software Troubleshooting",
      "Email & Connectivity Issues",
      "Quick Resolution Times",
    ],
  },
];

router.get("/services", (_req, res) => {
  res.json(SERVICES);
});

export default router;
