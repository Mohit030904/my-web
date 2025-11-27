import { 
  Settings, 
  PenTool, 
  Cpu, 
  Briefcase, 
  GraduationCap, 
  Wrench,
  Database
} from 'lucide-react';

export const personalInfo = {
  name: "Mohit Meena",
  title: "Mechanical Engineering Student | IIT Patna",
  tagline: "Innovating at the intersection of automotive dynamics and mechanical design.",
  about: "I am a B.Tech student at IIT Patna (Class of 2027) with a strong foundation in thermodynamics, fluid mechanics, and manufacturing. As Captain of IITP Motorsports, I lead teams in designing high-performance vehicles. My expertise lies in solving complex engineering challenges through rigorous CAD modeling, CFD analysis (ANSYS), and practical fabrication.",
  email: "mohitmeena3053@gmail.com",
  phone: "+91 8209002313",
  location: "Patna, India"
};

export const skills = {
  cad: ["SolidWorks", "Fusion 360", "AutoCAD", "ANSYS Mechanical"],
  analysis: ["ANSYS Fluent", "MATLAB", "System Dynamics", "Fluid Mechanics"],
  prototyping: ["Fabrication", "Chassis Design", "Manufacturing Tech", "Ergonomics"],
  coding: ["C", "C++", "Python"]
};

export const experience = [
  {
    id: 1,
    role: "Captain",
    company: "IITP Motorsports",
    period: "July 2025 - Present",
    description: "Leading a team of 25+ members to design and build a Formula Student car. Overseeing vehicle performance improvements, team management, and technical decision-making."
  },
  {
    id: 2,
    role: "Coordinator",
    company: "Students Council of Mechanical Engineers (SCME)",
    period: "July 2025 - Present",
    description: "Organizing technical workshops and events to foster mechanical engineering skills among the student body."
  },
  {
    id: 3,
    role: "Sub Coordinator",
    company: "Celesta (Techno-Management Fest)",
    period: "Mar 2024 - Apr 2025",
    description: "Managed logistics and coordination for the annual techno-management fest of IIT Patna."
  }
];

export const projects = [
  {
    id: 1,
    title: "Formula Student Car",
    category: "Automotive & Aerodynamics",
    summary: "Led the design and fabrication of a race car chassis and intake system.",
    imageColor: "bg-red-600",
    fullDetails: {
      problem: "Optimizing vehicle performance and driver comfort while strictly adhering to competition safety standards.",
      solution: "Innovated a gear-shifting mechanism to reduce shift time. Developed air-intake geometry achieving Mach 0.85 flow in the throat section using ANSYS Fluent.",
      techStack: ["ANSYS Fluent", "SolidWorks", "CFD", "Fabrication"],
      outcome: "Fabricated a competition-ready chassis with precise assembly and reduced drag through detailed CFD analysis.",
        time : "December 2023 - Present",
        status : "Ongoing"
    }
  },
  {
    id: 2,
    title: "Stair Climbing Wheelchair",
    category: "Product Design",
    summary: "Engineered a wheelchair frame capable of climbing stairs and supporting 120 kg.",
    imageColor: "bg-blue-600",
    fullDetails: {
      problem: "Standard wheelchairs lack mobility on stairs, limiting accessibility for users.",
      solution: "Researched and optimized a stair-climbing mechanism. Designed a frame capable of supporting static and dynamic loads up to 120 kg.",
      techStack: ["SolidWorks", "Structural Analysis", "Mechanism Design"],
      outcome: "Ensured long-term structural reliability and improved efficiency of the climbing mechanism.",
      time : "July 2024 - July 2025",
      status : "Completed"
    }
  },
  {
    id: 3,
    title: "Dental Air Hammer",
    category: "Medical Devices",
    summary: "Created a dental tool with higher stroke rate and reduced impact force.",
    imageColor: "bg-emerald-600",
    fullDetails: {
      problem: "Existing dental tools often cause patient discomfort due to high impact force and poor ergonomics.",
      solution: "Designed a hammer with 30% higher stroke rate for smoother tooth extraction. Optimized the mechanism to reduce impact force by 40%.",
      techStack: ["Ergonomics", "Dynamics", "Design for Manufacturing"],
      outcome: "Minimized patient discomfort, improved precision for surgeons, and significantly reduced operator fatigue.",
        time : "June 2025 - Present",
        status : "Ongoing"
    }
  }
];