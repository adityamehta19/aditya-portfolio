import React, { useState, useEffect, useRef } from 'react';
import { 
  Atom, 
  Cpu, 
  FlaskConical, 
  Code2, 
  BookOpen, 
  Mail, 
  Github, 
  Linkedin, 
  Instagram, 
  ExternalLink, 
  Terminal, 
  ChevronRight, 
  Award,
  X,
  ArrowLeft,
  Brain,
  Dna,
  Zap,
  Library,
  GraduationCap,
  FileText,
  Layers,
  Microscope
} from 'lucide-react';

/* --- Data Constants --- */

// 1. Redesigned Skills Data
const CORE_SKILLS = [
  { name: "MD Simulations", icon: <Atom size={24} />, color: "text-cyan-400" },
  { name: "Monte Carlo", icon: <Dna size={24} />, color: "text-green-400" },
  { name: "Machine Learning", icon: <Brain size={24} />, color: "text-purple-400" },
  { name: "QM/MM Sims", icon: <Zap size={24} />, color: "text-yellow-400" }
];

const TOOL_STACK = [
  { name: 'Linux CLI', icon: <Terminal size={24} />, color: 'text-yellow-400', link: null },
  { name: 'CHARMM-GUI', icon: <Atom size={24} />, color: 'text-blue-400', link: 'https://www.charmm-gui.org/' },
  { name: 'GROMACS', icon: <FlaskConical size={24} />, color: 'text-green-400', link: 'https://www.gromacs.org/' },
  { name: 'OPENMM', icon: <Cpu size={24} />, color: 'text-red-400', link: null },
  { name: 'VMD', icon: <ExternalLink size={24} />, color: 'text-purple-400', link: null },
  { name: 'AlphaFold', icon: <Code2 size={24} />, color: 'text-cyan-400', link: null },
  { name: 'Rosetta', icon: <Atom size={24} />, color: 'text-pink-400', link: null },
  { name: 'RF Diffusion', icon: <FlaskConical size={24} />, color: 'text-orange-400', link: null },
  { name: 'PyMOL', icon: <ExternalLink size={24} />, color: 'text-lime-400', link: null },
  { name: 'Excel (Adv)', icon: <BookOpen size={24} />, color: 'text-green-600', link: null },
  { name: 'Chimera', icon: <Atom size={24} />, color: 'text-yellow-600', link: null },
  { name: 'MATLAB', icon: <Code2 size={24} />, color: 'text-orange-600', link: null },
  { name: 'Mathematica', icon: <Cpu size={24} />, color: 'text-red-600', link: null },
  { name: 'ASPEN Plus', icon: <FlaskConical size={24} />, color: 'text-blue-600', link: null },
  { name: 'COMSOL', icon: <Atom size={24} />, color: 'text-cyan-600', link: null },
  { name: 'LaTeX', icon: <Code2 size={24} />, color: 'text-white', link: null },
  { name: 'Arduino IDE', icon: <Cpu size={24} />, color: 'text-teal-400', link: null },
  { name: 'Illustrator', icon: <ExternalLink size={24} />, color: 'text-orange-500', link: null },
];

const AWARDS = [
  "Fifth Prize for Poster Presentation at Chemical Engineering Symposium, IITGN + SVNIT Surat (11 Oct 2025)",
  "Academic Citation (Semester I, 2024-25), IIT Gandhinagar",
  "Special Mention in Robotics Problem Challenge, HackRush 2024",
  "AIR 5991 (JEE Advanced) & AIR 8468 (JEE Main)"
];

// 2. Updated Research Data (Publications Added)
const RESEARCH_PROJECTS = [
  {
    title: "Molecular Dynamics of Ionic Liquids",
    description: "Investigating the transport properties of novel ionic liquids using classical MD simulations to optimize battery electrolytes.",
    tags: ["MD Simulations", "GROMACS", "Python"]
  },
  {
    title: "Protein-Ligand Binding Affinity",
    description: "Using QM/MM approaches to analyze the binding free energy of specific drug candidates against target proteins.",
    tags: ["QM/MM", "PyMOL", "Amber"]
  }
];

const PUBLICATIONS = [
  {
    title: "Promiscuous binding peptides—Computational screening reveals higher-affinity peptides for gold binding beyond phage display selections",
    journal: "Biointerphases (Vol. 20, Issue 5)",
    date: "Sept 2025",
    authors: "M. Aditya, P. Adwaith, A. Krishna, K. S. Reman, K. Pushpavanam",
    link: "https://pubs.aip.org/avs/bip/article/20/5/051010/3370283",
    summary: "The study investigates short peptides (5–20 residues) that bind solid surfaces (solid-binding peptides, SBPs). Molecular Dynamics simulations were deployed to screen 46 SBPs and identify “promiscuous” peptides that bind across multiple inorganic surfaces, proposing computational routes to discover SBPs beyond phage-display."
  },
  {
    title: "Synthesis of Dual-Layered Hydrogels via Aqueous Two-Phase System",
    journal: "ACS Applied Polymer Materials",
    date: "2025",
    authors: "Aditya Mehta et al.",
    link: "https://pubs.acs.org/doi/abs/10.1021/acsapm.5c01687",
    summary: "This study presents a method for synthesizing dual-layered hydrogels via an aqueous two-phase system (ATPS). This approach allows tuning of nanoparticle localization within the layers—via phase separation—offering a route to structured composite hydrogels for controlled positioning of nano-components."
  }
];

// 3. New Academics Data
const ACADEMIC_PROJECTS = [
  {
    title: "Increasing Efficiency of Rankine Cycle",
    description: "A comprehensive thermodynamic analysis aimed at improving the thermal efficiency of steam power plants through reheat and regeneration cycles.",
    content: "We modeled a standard Rankine cycle using ASPEN Plus and introduced multiple feedwater heaters. By optimizing the bleed pressure and mass flow rates, we achieved a theoretical efficiency gain of 4.5%. The project also analyzed the exergy destruction in the boiler and condenser components.",
    github: "https://github.com/aditya-mehta-io/rankine-cycle-optimization",
    tags: ["Thermodynamics", "ASPEN Plus"]
  },
  {
    title: "Chemical Gardens",
    description: "Simulation and experimental study of self-organizing precipitation structures formed by metal salts in silicate solutions.",
    content: "Chemical gardens are biomimetic structures formed by the reaction of metal salts with silicates. This project involved both wet-lab experiments to grow these structures and simplified reaction-diffusion simulations to model their vertical growth rates and osmotic pressure dependencies.",
    github: "https://github.com/aditya-mehta-io/chemical-gardens",
    tags: ["Reaction-Diffusion", "Wet Lab"]
  },
  {
    title: "Optimizing Ethylene Glycol Production",
    description: "Process design and simulation for the industrial production of ethylene glycol from ethylene oxide hydrolysis.",
    content: "Designed a continuous stirred tank reactor (CSTR) followed by a plug flow reactor (PFR) in series. We optimized the water-to-ethylene oxide ratio to minimize the formation of di- and tri-ethylene glycol byproducts, maximizing the selectivity for mono-ethylene glycol.",
    github: "https://github.com/aditya-mehta-io/ethylene-glycol-optimization",
    tags: ["Reaction Engineering", "Process Design"]
  },
  {
    title: "Heat Transfer in an Agitated Vessel",
    description: "CFD analysis of heat transfer coefficients in a jacketed stirred tank with various impeller geometries.",
    content: "Using COMSOL Multiphysics, we simulated the flow patterns of a Rushton turbine versus a pitched blade turbine. The study correlated the Nusselt number with the Reynolds and Prandtl numbers, providing design correlations for scale-up.",
    github: "https://github.com/aditya-mehta-io/agitated-vessel-heat-transfer",
    tags: ["CFD", "Heat Transfer", "COMSOL"]
  },
  {
    title: "Thermal Analysis of Car Brake System",
    description: "Finite Element Analysis (FEA) of transient heat conduction in disc brakes during emergency braking conditions.",
    content: "Modeled the frictional heat generation between the brake pad and disc. We analyzed the temperature distribution over time to predict brake fade and thermal stresses, suggesting material improvements for better heat dissipation.",
    github: "https://github.com/aditya-mehta-io/brake-thermal-analysis",
    tags: ["FEA", "Heat Transfer", "MATLAB"]
  },
  {
    title: "Monte Carlo Simulation of 2D Ising Model",
    description: "Implementing the Metropolis algorithm to study phase transitions and magnetization in ferromagnetic materials.",
    content: "Wrote a Python script to simulate a 2D spin lattice. We observed the phase transition from ordered to disordered states at the critical Curie temperature. The code calculates average energy, magnetization, specific heat, and susceptibility.",
    github: "https://github.com/aditya-mehta-io/ising-model-monte-carlo",
    tags: ["Statistical Mech", "Python", "Simulation"]
  }
];

const RELEVANT_COURSES = [
  "Advanced Thermodynamics",
  "Transport Phenomena",
  "Chemical Reaction Engineering",
  "Computational Methods",
  "Molecular Simulations",
  "Process Control",
  "Fluid Mechanics",
  "Heat & Mass Transfer"
];

// 4. Updated Blogs Data
const BLOGS = [
  {
    id: 1,
    title: "Observed Facts on Molecular Dynamics",
    preview: "Molecular dynamics is not just about solving F=ma. It's about understanding the subtle dance of atoms defined by potential energy surfaces...",
    content: `### The Essence of MD
Molecular dynamics (MD) simulations act as a "computational microscope." While the fundamental premise is solving Newton's equations of motion, the devil lies in the details—specifically the force fields and integration algorithms.

1. **Ergodicity**: A key assumption in MD is that the time average of a property equals its ensemble average. For this to hold, the system must explore the entire phase space relevant to the thermodynamic state.
2. **The Thermostat Problem**: Maintaining a constant temperature isn't as simple as rescaling velocities (which violates the Boltzmann distribution). We often use the Nose-Hoover or Berendsen thermostats to couple the system to a heat bath.

### Common Pitfalls
- **Time Step**: If $\\Delta t$ is too large, energy drifts, and the simulation explodes.
- **Cutoff Radii**: Truncating van der Waals interactions arbitrarily can lead to significant errors in pressure and density calculations.

*Explore more at [Mehta-Bytes](https://mehta-bytes.hashnode.dev/observed-facts-on-molecular-dynamics)*`,
    date: "Oct 2024"
  },
  {
    id: 2,
    title: "Post-Simulation Analysis using MDAnalysis",
    preview: "Running the simulation is only half the battle. Extracting meaningful data from terabytes of trajectory files requires robust tools...",
    content: `### Why MDAnalysis?
MDAnalysis is a Python library that abstracts away the complexity of parsing trajectory files (like .xtc, .dcd, .trr). It allows us to focus on the science rather than file I/O.

\`\`\`python
import MDAnalysis as mda
u = mda.Universe('topology.gro', 'trajectory.xtc')
print(len(u.trajectory))
\`\`\`

### Key Analysis Metrics
1. **RMSD (Root Mean Square Deviation)**: Measures how much a protein structure has deviated from its initial state. A plateau indicates equilibration.
2. **RMSF (Root Mean Square Fluctuation)**: Shows which parts of the protein are flexible (loops) and which are rigid (helices).
3. **Radial Distribution Function (RDF)**: Essential for understanding the solvation shell structure around a solute.

*Read the full tutorial at [Mehta-Bytes](https://mehta-bytes.hashnode.dev/post-simulation-analysis-using-mdanalysis)*`,
    date: "Nov 2024"
  },
  {
    id: 3,
    title: "Why Statistical Mechanics?",
    preview: "Thermodynamics tells us 'what' happens. Statistical Mechanics tells us 'how' it happens from the bottom up...",
    content: `### The Bridge Between Micro and Macro
Classical thermodynamics is a phenomenological theory—it deals with macroscopic variables like Pressure ($P$), Volume ($V$), and Temperature ($T$). But matter is made of atoms. Statistical mechanics provides the rigorous mathematical framework connecting the probabilistic behavior of these billions of atoms to the observables we measure.

### The Partition Function ($Z$)
The central hero of stat mech is the partition function:
$$ Z = \\sum_i e^{-\\beta E_i} $$
From $Z$, we can derive **everything**:
- Free Energy: $F = -k_B T \\ln Z$
- Internal Energy: $U = -\\frac{\\partial \\ln Z}{\\partial \\beta}$

Understanding $Z$ is understanding the universe at equilibrium.

*Full article at [Mehta-Bytes](https://mehta-bytes.hashnode.dev/why-statistical-mechanics)*`,
    date: "Sept 2024"
  }
];

/* --- Components --- */

// 1. Custom Cursor (Preserved)
const CustomCursor = () => {
  const cursorRef = useRef(null);
  const trailingRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      if (cursorRef.current && trailingRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        setTimeout(() => {
            if(trailingRef.current) 
                trailingRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        }, 50);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-3 h-3 bg-cyan-400 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      <div 
        ref={trailingRef}
        className="fixed top-0 left-0 w-8 h-8 border border-cyan-400/50 rounded-full pointer-events-none z-[9998] transition-transform duration-100 ease-out"
        style={{ transform: 'translate3d(-100px, -100px, 0)', marginLeft: '-10px', marginTop: '-10px' }}
      />
    </>
  );
};

// 2. Navigation (Preserved)
const Navbar = ({ activeSection, setActiveSection }) => {
  const navItems = ['Home', 'About', 'Research', 'Academics', 'Mehta-Bytes', 'Contact'];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/60 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 cursor-pointer" onClick={() => setActiveSection('Home')}>
          AM.
        </div>
        <div className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveSection(item)}
              className={`text-sm font-medium transition-colors duration-300 ${
                activeSection === item ? 'text-cyan-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="md:hidden text-cyan-400 text-xs font-mono border border-cyan-900 px-2 py-1 rounded bg-black/50">Menu</div>
      </div>
    </nav>
  );
};

// 3. Section: Home (Background Image + Simplified)
const HomeSection = () => (
  <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
    
    {/* Full Screen Background with Blur & Gradient */}
    <div className="absolute inset-0 z-0">
        <img 
            src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80" 
            alt="Lab Background" 
            className="w-full h-full object-cover opacity-30 blur-sm scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-cyan-900/20" />
    </div>

    {/* Content */}
    <div className="relative z-10 animate-fade-in-up max-w-3xl mx-auto">
      <h1 className="text-6xl md:text-8xl font-bold mb-6 text-white tracking-tight drop-shadow-2xl">
        Welcome to my <span className="text-cyan-400">corner!</span>
      </h1>
      
      <p className="text-xl md:text-2xl text-slate-200 font-light mb-8 leading-relaxed">
        I am <span className="font-semibold text-white">Aditya Mehta</span>, a researcher exploring the microscopic world through molecular simulations and computational chemistry.
      </p>

      <div className="bg-black/50 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl mx-auto max-w-2xl shadow-2xl">
        <p className="text-slate-300 text-sm md:text-base leading-relaxed italic">
          "Currently pursuing my B.Tech–M.Tech Integrated Dual Degree in Chemical Engineering at IIT Gandhinagar. My work bridges the gap between theoretical thermodynamics and real-world applications at SPARK Lab."
        </p>
      </div>
    </div>
  </div>
);

// 4. Section: About
const AboutSection = () => (
  <div className="pt-24 pb-12 px-6 max-w-6xl mx-auto min-h-screen">
    <div className="grid md:grid-cols-3 gap-12">
      
      {/* Photo & Intro */}
      <div className="md:col-span-1 flex flex-col items-center md:items-start space-y-6">
        {/* Updated Photo Styling: Square with Frame */}
        <div className="relative group">
            <div className="absolute inset-0 bg-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <div className="relative w-64 h-64 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-2xl">
                 <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                    <span className="text-6xl">👨‍💻</span>
                 </div>
            </div>
            {/* Corner Accents */}
            <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-cyan-400 rounded-tl-lg" />
            <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-purple-400 rounded-br-lg" />
        </div>

        <div className="text-center md:text-left mt-4">
          <h2 className="text-3xl font-bold text-white mb-2">Who I Am</h2>
          <p className="text-slate-400 leading-relaxed text-sm">
            A passionate Chemical Engineer diving deep into the microscopic world through Molecular Dynamics and Computational Chemistry.
          </p>
        </div>
        
        <div className="w-full bg-slate-900/50 p-4 rounded-xl border border-slate-800 backdrop-blur-sm">
            <h3 className="text-cyan-400 font-bold mb-2 flex items-center gap-2"><FlaskConical size={16}/> Current Work</h3>
            <p className="text-slate-300 text-sm">SPARK Lab, IIT Gandhinagar</p>
            <p className="text-slate-500 text-xs uppercase tracking-widest mt-1">Aug 2023 – Present</p>
        </div>
      </div>

      {/* Skills & Tools */}
      <div className="md:col-span-2 space-y-12">
        
        {/* Core Skills - Redesigned to match Tools blocks */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 border-l-4 border-purple-500 pl-4">Skills</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_SKILLS.map((skill) => (
               <div 
               key={skill.name}
               className={`
                 flex flex-col items-center justify-center text-center gap-2 p-4 rounded-lg border border-slate-800 bg-black/40 
                 transition-all duration-300 
                 grayscale hover:grayscale-0 hover:scale-105 hover:bg-slate-900 hover:border-purple-500/50
                 group cursor-default
               `}
             >
               <div className={`transition-colors duration-300 ${skill.color} p-2 bg-slate-900/50 rounded-full`}>
                   {skill.icon}
               </div>
               <span className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors">
                 {skill.name}
               </span>
             </div>
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 border-l-4 border-cyan-500 pl-4">Tools & Software</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {TOOL_STACK.map((tool) => (
              <a 
                href={tool.link || '#'} 
                target={tool.link ? "_blank" : "_self"}
                key={tool.name}
                className={`
                  flex items-center gap-3 p-3 rounded-lg border border-slate-800 bg-black/40 
                  transition-all duration-300 
                  grayscale hover:grayscale-0 hover:scale-105 hover:bg-slate-900 hover:border-slate-600
                  group
                `}
              >
                <div className={`transition-colors duration-300 ${tool.color}`}>
                    {tool.icon}
                </div>
                <span className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors">
                  {tool.name}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Awards */}
        <div>
           <h2 className="text-2xl font-bold text-white mb-6 border-l-4 border-yellow-500 pl-4">Awards & Achievements</h2>
           <ul className="space-y-4">
             {AWARDS.map((award, idx) => (
               <li key={idx} className="flex items-start gap-3 group">
                 <Award size={20} className="text-yellow-500 min-w-[20px] mt-1 group-hover:animate-bounce" />
                 <span className="text-slate-300 text-sm group-hover:text-white transition-colors">{award}</span>
               </li>
             ))}
           </ul>
        </div>

      </div>
    </div>
  </div>
);

// 5. Section: Research (Updated with Publications)
const ResearchSection = () => (
  <div className="pt-24 pb-12 px-6 max-w-6xl mx-auto min-h-screen">
    <h2 className="text-4xl font-bold text-white mb-12">Research</h2>

    <div className="space-y-16">
        {/* Active Projects */}
        <section>
            <h3 className="text-2xl text-cyan-400 mb-6 flex items-center gap-2">
                <Microscope /> Research Projects
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
                {RESEARCH_PROJECTS.map((project, idx) => (
                    <div key={idx} className="bg-slate-900/40 border border-slate-800 p-6 rounded-xl hover:border-cyan-500/50 transition-all duration-300 group hover:-translate-y-1">
                        <h4 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">{project.title}</h4>
                        <p className="text-slate-400 text-sm mb-4 leading-relaxed">{project.description}</p>
                        <div className="flex gap-2 flex-wrap">
                            {project.tags.map(tag => (
                                <span key={tag} className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* Publications */}
        <section>
            <h3 className="text-2xl text-purple-400 mb-6 flex items-center gap-2">
                <BookOpen /> Publications
            </h3>
            <div className="space-y-6">
                {PUBLICATIONS.map((pub, idx) => (
                    <div key={idx} className="bg-slate-950 border border-slate-800 p-6 rounded-xl group hover:border-purple-500/50 transition-all duration-300">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-2">
                            <h4 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">{pub.title}</h4>
                            <span className="text-xs font-mono text-purple-400 bg-purple-900/20 px-2 py-1 rounded whitespace-nowrap border border-purple-900">{pub.date}</span>
                        </div>
                        <p className="text-cyan-500 text-sm font-medium mb-1">{pub.journal}</p>
                        <p className="text-slate-500 text-xs mb-4 italic">{pub.authors}</p>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4 bg-slate-900/50 p-3 rounded border-l-2 border-slate-700">{pub.summary}</p>
                        <a href={pub.link} target="_blank" className="inline-flex items-center gap-2 text-xs font-bold text-purple-400 hover:text-white transition-colors">
                            VIEW PUBLICATION <ExternalLink size={12}/>
                        </a>
                    </div>
                ))}
            </div>
        </section>
    </div>
  </div>
);

// 6. Section: Academics (Replaces Projects - With Detail View)
const AcademicDetail = ({ project, onClose }) => {
    if(!project) return null;
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in overflow-y-auto">
            <div className="bg-slate-900 border border-cyan-500/30 w-full max-w-3xl p-8 rounded-2xl relative shadow-2xl shadow-cyan-900/20 my-auto">
                <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full">
                    <X size={24} />
                </button>
                <div className="mb-6">
                     <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
                     <div className="flex gap-2 flex-wrap mt-3">
                        {project.tags.map(t => <span key={t} className="text-xs font-mono text-cyan-400 border border-cyan-900 px-2 py-1 rounded">{t}</span>)}
                     </div>
                </div>
                
                <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed mb-8">
                    <p className="text-lg text-slate-200 mb-4">{project.description}</p>
                    <div className="p-6 bg-black/30 rounded-xl border border-slate-800">
                        <p>{project.content}</p>
                    </div>
                </div>

                <a href={project.github} target="_blank" className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-white hover:text-black transition-all font-bold">
                    <Github size={20} /> View on GitHub
                </a>
            </div>
        </div>
    )
}

const AcademicsSection = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <div className="pt-24 pb-12 px-6 max-w-6xl mx-auto min-h-screen">
            <h2 className="text-4xl font-bold text-white mb-12">Academics</h2>

            <div className="space-y-16">
                
                {/* Subsection A: Relevant Courses */}
                <section>
                    <h3 className="text-2xl text-cyan-400 mb-6 flex items-center gap-2">
                        <Library /> Relevant Courses
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {RELEVANT_COURSES.map((course, idx) => (
                            <div key={idx} className="bg-black/40 border border-slate-800 p-4 rounded-lg text-center hover:border-cyan-500/30 transition-all duration-300 group">
                                <div className="mb-2 text-cyan-500 opacity-50 group-hover:opacity-100 transition-opacity">
                                    <BookOpen size={20} className="mx-auto"/>
                                </div>
                                <span className="text-slate-300 text-sm group-hover:text-white">{course}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Subsection B: Academic Projects (Cards) */}
                <section>
                    <h3 className="text-2xl text-purple-400 mb-6 flex items-center gap-2">
                        <GraduationCap /> Academic Projects
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {ACADEMIC_PROJECTS.map((project, idx) => (
                            <div 
                                key={idx}
                                onClick={() => setSelectedProject(project)}
                                className="bg-slate-950 border border-slate-800 p-6 rounded-xl cursor-pointer group transition-all duration-300 grayscale hover:grayscale-0 hover:border-purple-500 hover:-translate-y-1 relative overflow-hidden flex flex-col"
                            >
                                {/* Glow Effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                
                                <h3 className="text-xl font-bold text-white mb-3 relative z-10 group-hover:text-purple-300 transition-colors">{project.title}</h3>
                                <p className="text-slate-400 text-sm line-clamp-3 mb-4 relative z-10 leading-relaxed">{project.description}</p>
                                
                                <div className="flex justify-between items-center mt-auto relative z-10">
                                    <div className="flex gap-2">
                                        <Code2 size={16} className="text-slate-600"/>
                                    </div>
                                    <span className="text-xs text-purple-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform font-bold">
                                        Read More <ChevronRight size={12}/>
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
            <AcademicDetail project={selectedProject} onClose={() => setSelectedProject(null)} />
        </div>
    );
};

// 7. Section: Mehta-Bytes (Blog) - Updated with Content
const BlogSection = () => {
    const [viewId, setViewId] = useState(null);
    const activeBlog = BLOGS.find(b => b.id === viewId);

    // Markdown-like rendering helper (simplified)
    const renderContent = (content) => {
        return content.split('\n').map((line, i) => {
            if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold text-cyan-400 mt-6 mb-3">{line.replace('### ', '')}</h3>;
            if (line.startsWith('**')) return <strong key={i}>{line.replace(/\*\*/g, '')}</strong>;
            if (line.startsWith('- ')) return <li key={i} className="ml-4 list-disc text-slate-300 mb-2">{line.replace('- ', '')}</li>;
            if (line.startsWith('1. ')) return <li key={i} className="ml-4 list-decimal text-slate-300 mb-2">{line.replace(/^\d+\. /, '')}</li>;
            if (line.startsWith('$$')) return <div key={i} className="my-4 p-4 bg-slate-800 rounded text-center font-mono text-yellow-400">{line.replace(/\$\$/g, '')}</div>;
            if (line.startsWith('```')) return null; // Skip code block markers for clean text, logic handled below
            if (line.startsWith('import ') || line.includes('u = mda')) return <code key={i} className="block bg-black p-3 rounded border border-slate-700 font-mono text-sm text-green-400 my-4">{line}</code>;
            if (line.trim() === '') return <br key={i} />;
            return <p key={i} className="mb-4 text-slate-300 leading-7">{line}</p>;
        });
    };

    if (viewId) {
        return (
            <div className="pt-24 pb-12 px-6 max-w-4xl mx-auto min-h-screen animate-fade-in">
                <button 
                    onClick={() => setViewId(null)}
                    className="flex items-center gap-2 text-cyan-400 mb-8 hover:underline text-sm font-mono"
                >
                    <ArrowLeft size={16} /> Back to Mehta-Bytes
                </button>

                <article className="prose prose-invert max-w-none">
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{activeBlog.title}</h1>
                    <p className="text-slate-500 text-sm mb-8 border-b border-slate-800 pb-4">{activeBlog.date} | By Aditya Mehta</p>
                    <div className="text-lg text-slate-300">
                        {renderContent(activeBlog.content)}
                    </div>
                </article>
            </div>
        )
    }

    return (
        <div className="pt-24 pb-12 px-6 max-w-6xl mx-auto min-h-screen">
            <h2 className="text-4xl font-bold text-white mb-2">Mehta-Bytes</h2>
            <p className="text-slate-500 mb-12">Thoughts, theories, and coffee-break musings.</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {BLOGS.map(blog => (
                    <div 
                        key={blog.id}
                        onClick={() => setViewId(blog.id)}
                        className="bg-black/50 border border-slate-800 p-6 rounded-lg cursor-pointer group hover:border-cyan-500 transition-all duration-300 flex flex-col"
                    >
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-4">
                            {blog.title}
                        </h3>
                        <p className="text-slate-400 text-sm mb-6 leading-relaxed line-clamp-3">
                            {blog.preview}
                        </p>
                        <div className="mt-auto text-slate-600 font-mono tracking-widest text-xs">
                            ---
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// 8. Section: Contact (Preserved)
const ContactSection = () => (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <div className="bg-slate-900/30 border border-slate-800 p-8 md:p-12 rounded-3xl backdrop-blur-md max-w-2xl w-full hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-shadow duration-500">
            <h2 className="text-4xl font-bold text-white mb-8">Let's Connect</h2>
            <p className="text-slate-400 mb-12">
                Whether you want to discuss molecular simulations, thermodynamics, or just say hi.
            </p>

            <div className="grid grid-cols-1 gap-6 w-full">
                <a href="mailto:mehta.aditya@iitgn.ac.in" className="flex items-center justify-center gap-3 p-4 bg-slate-800/50 rounded-xl hover:bg-cyan-900/20 hover:text-cyan-400 transition-all duration-300 group text-slate-300">
                    <Mail className="group-hover:scale-110 transition-transform"/> mehta.aditya@iitgn.ac.in
                </a>
                
                <div className="flex justify-center gap-6 mt-4">
                    <a href="[https://www.linkedin.com/in/aditya-mehta-925b36272/](https://www.linkedin.com/in/aditya-mehta-925b36272/)" target="_blank" className="p-4 bg-slate-800/50 rounded-full hover:bg-[#0077b5] hover:text-white text-slate-400 transition-all duration-300 grayscale hover:grayscale-0">
                        <Linkedin size={24} />
                    </a>
                    <a href="[https://github.com/aditya-mehta-io](https://github.com/aditya-mehta-io)" target="_blank" className="p-4 bg-slate-800/50 rounded-full hover:bg-white hover:text-black text-slate-400 transition-all duration-300 grayscale hover:grayscale-0">
                        <Github size={24} />
                    </a>
                    <a href="[https://www.instagram.com/adimehta.19/](https://www.instagram.com/adimehta.19/)" target="_blank" className="p-4 bg-slate-800/50 rounded-full hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-red-500 hover:to-purple-500 hover:text-white text-slate-400 transition-all duration-300 grayscale hover:grayscale-0">
                        <Instagram size={24} />
                    </a>
                </div>
            </div>
        </div>
    </div>
);

// --- Main App Component ---

const App = () => {
  const [activeSection, setActiveSection] = useState('Home');

  const renderSection = () => {
    switch(activeSection) {
      case 'Home': return <HomeSection />;
      case 'About': return <AboutSection />;
      case 'Research': return <ResearchSection />;
      case 'Academics': return <AcademicsSection />; 
      case 'Mehta-Bytes': return <BlogSection />;
      case 'Contact': return <ContactSection />;
      default: return <HomeSection />;
    }
  };

  return (
    <div className="bg-black min-h-screen text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-100 overflow-x-hidden">
      <CustomCursor />
      
      {/* Particle Background on sections other than Home */}
      {activeSection !== 'Home' && (
          <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[1]">
             {/* Re-use canvas logic here if needed, or simple gradient for performance */}
          </div>
      )}
      
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="relative z-10 transition-opacity duration-500 ease-in-out">
        {renderSection()}
      </main>

      <footer className={`relative z-10 py-6 text-center text-slate-700 text-sm ${activeSection === 'Home' ? 'hidden' : 'block'}`}>
        © Aditya Mehta
      </footer>
      
      {/* Global Styles */}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        
        @media (pointer: fine) {
            body { cursor: none; }
            a, button { cursor: none; }
        }
      `}</style>
    </div>
  );
};

export default App;