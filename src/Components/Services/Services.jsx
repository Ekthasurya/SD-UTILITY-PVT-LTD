import React from 'react'
import GeneralServices from './GeneralServices'
import "./Services.css"

const generalServicesData = [
  {
    id: 1,
    title: "Housekeeping, Sanitation & Fumigation",
    description: "Complete hygiene care including housekeeping, sanitation and fumigation designed to enhance cleanliness, control pests and improve workplace safety.",
    image: "https://plus.unsplash.com/premium_photo-1664910129629-ede7110f57fe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aG91c2VrZWVwaW5nJTIwc3RhZmZ8ZW58MHx8MHx8fDA%3D", // Brick wall keypad
  },
  {
    id: 2,
    title: "Horticulture",
    description: "Complete horticulture management focused on landscaping, plantation, pruning and sustainable green maintenance for commercial and residential sites.",
    image: "https://plus.unsplash.com/premium_photo-1661774504176-dead555a2dff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D", // Smart lock context (placeholder)
    // Better placeholder for smart lock:
    image: "https://plus.unsplash.com/premium_photo-1661774504176-dead555a2dff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D"
  },
  {
    id: 3,
    title: "Total R&M (MEPCC)",
    description: "Total R&M solutions for MEPCC infrastructure focused on reliability, efficiency, quick fault resolution and continuous operational support.",
    image: "https://images.unsplash.com/photo-1517646331032-9e8563c523a1?auto=format&fit=crop&w=800&q=80", // Fire alarm / Red box
  },
  {
    id: 4,
    title: "General ManPower",
    description: "Trusted general workforce for industrial, commercial and residential sites, supporting operations with flexibility, discipline and efficiency.",
    image: "https://plus.unsplash.com/premium_photo-1661491908625-fe763cef600b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D", // CCTV
  },
  {
    id: 5,
    title: "Emergency Support",
    description: "Round-the-clock emergency support minimizing risk, reducing downtime and providing on-ground help whenever urgent operational issues arise.",
    image: "https://plus.unsplash.com/premium_photo-1681995597172-bb5f1392e320?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D", // Security Guard
  },
  {
    id: 6,
    title: "Equipment Rental",
    description: "Well-maintained machines and equipment on hire to reduce capital cost, improve efficiency and support ongoing project needs.",
    image: "https://plus.unsplash.com/premium_photo-1661929223913-e1f444a13422?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3wxfHx8ZW58MHx8fHx8", // Door lock
  }
];

const technicalServicesData = [
  {
    id: 1,
    title: "Total Utility O&M & Installation",
    description: "End-to-end utility O&M and installation covering setup, monitoring, repairs and system optimization for smooth facility operations.",
    image: "https://plus.unsplash.com/premium_photo-1678766819262-cdc490bfd0d1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D", // Brick wall keypad
  },
  {
    id: 2,
    title: "Green Energy Solutions",
    description: "Advanced green energy integration to enhance efficiency, lower emissions and support future-ready, environmentally responsible operations.",
    image: "https://media.istockphoto.com/id/2222943620/photo/solar-power-technician-inspecting-rooftop-solar-panels-performing-maintenance-and.jpg?s=612x612&w=0&k=20&c=_ZGB85EBzJowaPQrWa_p722Kby8DV4yhu5DO1AtmrkE=", // Smart lock context (placeholder)
    // Better placeholder for smart lock:
    image: "https://media.istockphoto.com/id/2222943620/photo/solar-power-technician-inspecting-rooftop-solar-panels-performing-maintenance-and.jpg?s=612x612&w=0&k=20&c=_ZGB85EBzJowaPQrWa_p722Kby8DV4yhu5DO1AtmrkE="
  },
  {
    id: 3,
    title: "Building Management System",
    description: "Centralized control system for building equipment and utilities, enhancing safety, comfort, energy management and operational performance.",
    image: "https://plus.unsplash.com/premium_photo-1661499575649-e9d534f64ec9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Fire alarm / Red box
  },
  {
    id: 4,
    title: "Total Carbon Credit Management",
    description: "Carbon footprint monitoring, reporting and credit management focused on sustainability growth, emission reduction and climate-positive performance.",
    image: "https://plus.unsplash.com/premium_photo-1754337681582-9c1be9358dee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VG90YWwlMjBDYXJib24lMjBDcmVkaXQlMjBNYW5hZ2VtZW50fGVufDB8fDB8fHww", // CCTV
  },
  {
    id: 5,
    title: "Full Automation & Analytics Solutions",
    description: "End-to-end automation with intelligent analytics to streamline workflows, reduce manual effort and improve performance across systems.",
    image: "https://plus.unsplash.com/premium_photo-1661299335101-f743fc0ee04e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QW5hbHl0aWNzJTIwU29sdXRpb25zfGVufDB8fDB8fHww", // Security Guard
  },
  {
    id: 6,
    title: "Full Third Party Production, EPCM & Packagingl",
    description: "End-to-end contract manufacturing with EPCM support and packaging solutions designed for efficiency, consistency and scalable production.",
    image: "https://images.unsplash.com/photo-1567570671138-76c7e06caa3b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEZ1bGwlMjBUaGlyZCUyMFBhcnR5JTIwUHJvZHVjdGlvbiUyQyUyMEVQQ00lMjAlMjYlMjBQYWNrYWdpbmd8ZW58MHx8MHx8fDA%3D", // Door lock
  }
];
const softServicesData = [
  {
    id: 1,
    title: "Canteen Services",
    description: "Managed canteen facilities delivering nutritious food, efficient service and a clean dining environment for staff and visitors.",
    image: "https://images.unsplash.com/photo-1538334421852-687c439c92f4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Brick wall keypad
  },
  {
    id: 2,
    title: "Total Interior Design",
    description: "Complete interior design solutions including planning, layout, décor and execution for aesthetically pleasing, functional spaces.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1700&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Smart lock context (placeholder)
    // Better placeholder for smart lock:
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1700&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    title: "Paint Solutions",
    description: "High-quality painting services offering surface preparation, color consulting and long-lasting finish for residential and commercial spaces.",
    image: "https://plus.unsplash.com/premium_photo-1661887261892-1929564076a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3wyfHx8ZW58MHx8fHx8", // Fire alarm / Red box
  },
  {
    id: 4,
    title: "Total Exterior Works",
    description: "Complete exterior maintenance, construction and finishing services ensuring durability, weather resistance and an aesthetically appealing façade.",
    image: "https://images.unsplash.com/photo-1641370992216-13ec86beb98e?q=80&w=1223&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // CCTV
  },
  {
    id: 5,
    title: "Signage Solutions",
    description: "High-quality indoor and outdoor signage for branding, safety, navigation and promotional display with durable materials and sharp printing.",
    image: "https://images.unsplash.com/photo-1618126942232-e044e5751f74?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Security Guard
  },
  {
    id: 6,
    title: "Total Concierge Services",
    description: "Professional concierge support offering front-desk services, guest management, information assistance and day-to-day hospitality coordination.",
    image: "https://images.unsplash.com/photo-1677129666186-d29eba893fe3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Door lock
  }
];

const Services = () => {
  return (
    <div>
      {/* Top Hero Section */}
      <div className="about-hero">
        <h1 className="hero-title">Services</h1>
      </div>
      <GeneralServices servicesData={generalServicesData} heading="General Services" />
      <GeneralServices servicesData={technicalServicesData} heading={"Technical Services"} />
      <GeneralServices servicesData={softServicesData} heading={"Soft Services"} />
    </div>
  )
}

export default Services
