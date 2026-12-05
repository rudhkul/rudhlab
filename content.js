// Edit this file to maintain public content. Never put private/patient data here.
window.LAB = {
  name: 'RudhLab', domain: 'rudhlab.com',
  lead: 'Anirudh Kulkarni, PhD', institution: 'PDEU', location: 'Gandhinagar, India',
  // Public contact address used by the homepage contact link (university address).
  email: 'anirudh.kulkarni@sot.pdpu.ac.in',
  // Add a reviewed CV PDF in assets/, then set e.g. 'assets/anirudh-kulkarni-cv.pdf'.
  cv: null,
  // Talks and news. Dates are YYYY-MM-DD (or YYYY-MM when only the month is known); add `end` for multi-day events.
  // Items whose end date has not passed are listed as Upcoming automatically.
  // Optional fields: host, location, url, linkLabel, kind (defaults to 'Talk').
  news: [
    {
      start: '2026-12-05',
      title: 'PhD positions: enquiries open for the June 2027 call',
      event: 'PDEU PhD programme · B.Tech/B.E. graduates eligible directly with CGPA ≥ 7.5 (≥ 7.0 for reserved categories) under UGC norms',
      url: 'careers.html#phd', linkLabel: 'Eligibility and how to enquire',
      kind: 'Opportunity'
    },
    {
      start: '2026-12-04',
      title: 'Preprint: onset of vortex shedding behind porous triangular cylinders, and the role of orientation and bleed flow',
      event: 'arXiv:2612.05499 [physics.flu-dyn]',
      url: 'https://arxiv.org/abs/2612.05499', linkLabel: 'arXiv',
      kind: 'Preprint'
    },
    {
      start: '2026-11-25',
      title: 'A first look at AK-LBM: Concorde at 300 km/h on one GPU, with 3.7× the grid of FluidX3D in the same memory',
      event: 'New lattice-Boltzmann solver · paper submitted',
      url: 'index.html#feature-title', linkLabel: 'Video and notes',
      kind: 'Result'
    },
    {
      start: '2026-10-29',
      title: 'Three-year project awarded: GPU-accelerated design optimisation of vertical-axis wind turbines for Gujarat’s renewable-energy transition',
      event: 'Climate Change Fund of Gujarat (CCFG), Gujarat Energy Development Agency (GEDA) · PI Dr. Anirudh Kulkarni, Co-PI Dr. Kishan Fuse',
      url: 'index.html#projects', linkLabel: 'Project details',
      kind: 'New project'
    },
    {
      start: '2026-10-29',
      title: 'JRF position opening on the vertical-axis wind turbine project',
      event: 'CCFG / GEDA project · PI Dr. Anirudh Kulkarni, Co-PI Dr. Kishan Fuse',
      url: 'careers.html#positions', linkLabel: 'Position and how to express interest',
      kind: 'Opportunity'
    },
    {
      start: '2026-10-27', end: '2026-11-23',
      title: 'PhD applications open for January 2027',
      event: 'PDEU PhD admissions · deadline 23 November 2026',
      url: 'phd-january-2027.html', linkLabel: 'Topics and how to apply',
      kind: 'Opportunity'
    },
    {
      start: '2026-09',
      title: 'Successful progress review of the stepwells passive-cooling project',
      event: 'Indian Knowledge Systems Division, Ministry of Education',
      kind: 'Project update'
    },
    {
      start: '2026-09',
      title: 'Successful progress review of the LBM–ML underwater rheology project',
      event: 'IIT Guwahati Technology Innovation Hub',
      kind: 'Project update'
    },
    {
      start: '2026-11-03', end: '2026-11-06',
      title: 'Porous media modelling with OpenFOAM',
      event: 'CFD & OpenFOAM workshop',
      location: 'Online',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7511364472872271873/',
      linkLabel: 'Workshop post'
    },
    {
      start: '2026-07-13', end: '2026-07-17',
      title: 'CFD modelling of combustion',
      event: 'Experimental, Computational and Sustainable Perspectives in Combustion Technologies',
      host: 'Department of Mechanical Engineering, NIT Andhra Pradesh'
    },
    {
      start: '2026-06-22', end: '2026-06-26',
      title: 'Overview of AI/ML in CFD workflows',
      event: 'One-week STTP on “Applications and Practices in CFD”',
      host: 'Government Engineering College, Valsad'
    }
  ],
  studies: [
  {
    "id": "cuda-two-phase",
    "educational": true,
    "category": "GPU · MULTIPHASE FLOW",
    "label": "Simulation · 0:21",
    "title": "3D two-phase flow on the GPU",
    "description": "A CUDA C++ Volume of Fluid solver on a 200 × 200 × 200 grid. Educational demonstration; not validated.",
    "detail": "A three-dimensional two-phase Navier–Stokes solver written from scratch in CUDA C++. The original post describes directional-split flux-corrected transport for interface capturing, an explicit projection method for momentum, and Jacobi iteration for the pressure Poisson equation. The author explicitly identifies this as an academic demonstration that has not been validated or verified.",
    "method": "CUDA C++ · 3D VOF · 200 × 200 × 200 cells · FCT interface capturing · projection method",
    "type": "simulation",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7445532444616986624/",
    "linkLabel": "Original LinkedIn post",
    "media": {
      "type": "video",
      "src": "assets/media/cuda-two-phase.mp4",
      "poster": "assets/media/cuda-two-phase.jpg",
      "alt": "Three-dimensional rendering of two-phase interface dynamics and density separation from a CUDA solver."
    }
  },
  {
    "id": "falling-droplet",
    "home": false,
    "category": "INTERFACE CAPTURING",
    "label": "Simulation · 0:08",
    "title": "Following a falling droplet",
    "description": "A C++ multiphase study with PLIC–VOF reconstruction, height-function curvature, and balanced surface tension.",
    "detail": "The original post describes a falling-drop study using analytical Scardovelli–Zaleski volume fractions for PLIC–VOF reconstruction, height-function curvature, Parker–Youngs normals, balanced-force CSF surface tension, TVD momentum advection, and Strang splitting. The implementation is described as a single-file C++ solver with no external libraries. This clip presents the author’s development study; no independent validation is claimed here.",
    "method": "C++ · PLIC–VOF · height-function curvature · balanced-force CSF · TVD advection",
    "type": "simulation",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7446586163060150274/",
    "linkLabel": "Original LinkedIn post",
    "media": {
      "type": "video",
      "src": "assets/media/falling-droplet.mp4",
      "poster": "assets/media/falling-droplet.jpg",
      "alt": "A falling droplet and its evolving interface in a two-dimensional multiphase simulation."
    }
  },
  {
    "id": "square-cylinder-gpu",
    "educational": true,
    "category": "JULIA · CUDA · CFD",
    "label": "Simulation · 2:05",
    "title": "Vortex shedding past a square cylinder",
    "description": "GPU flow simulation at Re = 150 using Julia and CUDA.jl on a 1221 × 601 grid. Educational, unvalidated solver.",
    "detail": "A two-dimensional Navier–Stokes solver for flow past a square cylinder at Reynolds number 150, implemented in Julia and CUDA.jl. The post describes a fractional-step finite-difference method, Red–Black SOR pressure solution, surface-integral force calculations, pressure coefficients, and vortex-shedding frequency estimation. The author labels the implementation educational and unvalidated; it is presented here with that limitation.",
    "method": "Julia · CUDA.jl · Re = 150 · 1221 × 601 grid · fractional-step FDM · Red–Black SOR",
    "type": "simulation",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7441542412931584000/",
    "linkLabel": "Original LinkedIn post",
    "media": {
      "type": "video",
      "src": "assets/media/square-cylinder-gpu.mp4",
      "poster": "assets/media/square-cylinder-gpu.jpg",
      "alt": "Time-varying vortex shedding and plotted flow quantities behind a square cylinder in a Julia CUDA simulation."
    }
  },
  {
    "id": "pdeu-wind-tunnel",
    "category": "BUILT ENVIRONMENT · LBM",
    "label": "Simulation · 0:23",
    "title": "PDEU in a virtual wind tunnel",
    "description": "Flow around the PDEU campus using a custom CUDA LBM–IBM solver with approximately six million cells.",
    "detail": "A virtual wind-tunnel visualization of PDEU using the author’s custom CUDA lattice-Boltzmann and immersed-boundary solver. The source post describes an approximately six-million-cell simulation and highlights the resulting vortex shedding. This is a computational visualization, not a claim of a validated campus wind assessment.",
    "method": "CUDA · lattice Boltzmann method · immersed boundary method · approximately 6 million cells",
    "type": "simulation",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7430310372152143873/",
    "linkLabel": "Original LinkedIn post",
    "media": {
      "type": "video",
      "src": "assets/media/pdeu-wind-tunnel.mp4",
      "poster": "assets/media/pdeu-wind-tunnel.jpg",
      "alt": "Flow-field and vortex-shedding visualization around a model of the PDEU campus."
    }
  },
  {
    "id": "porous-body-rotation",
    "category": "POROUS MEDIA · ROTATION",
    "label": "Simulation · 0:12",
    "title": "Permeability changes the rotating wake",
    "description": "A comparison of rotating bodies at different permeabilities using an extended Darcy–Brinkman–Forchheimer model.",
    "detail": "A comparative study of a forced-rotation porous body using an extended Darcy–Brinkman–Forchheimer formulation. The source post compares almost-solid, intermediate-permeability, and highly porous cases at the same Reynolds number and rotation rate, changing only the permeability. It discusses differences in wake deflection, shear, and rotation-induced asymmetry. Consult the original post for the author’s interpretation.",
    "method": "Darcy–Brinkman–Forchheimer · forced rotation · permeability comparison · matched Re and rotation rate",
    "type": "simulation",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7407835945258971136/",
    "linkLabel": "Original LinkedIn post",
    "media": {
      "type": "video",
      "src": "assets/media/porous-body-rotation.mp4",
      "poster": "assets/media/porous-body-rotation.jpg",
      "alt": "Side-by-side flow visualizations comparing rotating porous bodies with low, intermediate, and high permeability."
    }
  },
  {
    "id": "ak-lbm-concorde",
    "category": "3D FLOW · AERODYNAMICS · GPU LBM",
    "label": "Simulation · 0:50",
    "title": "AK-LBM: Concorde at 300 km/h",
    "description": "A first look at AK-LBM, our new lattice-Boltzmann solver, side by side with FluidX3D on the same GPU and memory budget.",
    "detail": "The stock FluidX3D Concorde case (300 km/h, Re ≈ 1.5 × 10⁸, Smagorinsky LES) run on one NVIDIA RTX PRO 6000 (96 GB) with the same memory budget, about 90 GiB, for each code. FluidX3D v3.9 (D3Q19, FP16S, 55 bytes per cell) fits 1.75 billion cells and runs at 15.7 GLUPS; AK-LBM (D3Q27, 14.6 bytes per cell) fits 6.52 billion cells and runs at 15.4 GLUPS. AK-LBM therefore holds 3.7× the grid in the same memory at about the same speed per cell, and the finer structures in its half of the video (bottom) come from that finer grid. As a quick wall check, a sphere at Re = 100 gives Cd = 1.139 with FluidX3D and 1.148 with AK-LBM. The paper is submitted; details will follow. FluidX3D © Dr. Moritz Lehmann (github.com/ProjectPhysX/FluidX3D), stock Concorde setup with resolution and run time altered. Concorde model by Japim (Thingiverse 1176931), after Asiak (GrabCAD), CC BY-NC.",
    "method": "CUDA · lattice Boltzmann · D3Q27 · Smagorinsky LES · 6.52 billion cells on one 96 GB GPU · compared with FluidX3D v3.9 (D3Q19, FP16S, 1.75 billion cells) at the same memory budget",
    "url": "https://github.com/ProjectPhysX/FluidX3D",
    "linkLabel": "FluidX3D",
    "type": "simulation",
    "media": {
      "type": "video",
      "src": "assets/media/ak-lbm-concorde.mp4",
      "poster": "assets/media/ak-lbm-concorde.jpg",
      "alt": "Turbulent flow around a Concorde airliner, FluidX3D on top and AK-LBM below, with AK-LBM resolving finer vortex structures."
    }
  },
  {
    "id": "porous-sphere-3d",
    "category": "3D FLOW · POROUS MEDIA · GPU LBM",
    "label": "Simulation · 0:14",
    "title": "Turbulent wake behind a porous sphere",
    "description": "A GPU lattice-Boltzmann LES of unconfined flow through and around a porous sphere at Re = 5000.",
    "detail": "Unconfined flow past a porous sphere at a Reynolds number of 5000, computed with a single-file CUDA lattice-Boltzmann large-eddy simulation on a five-level locally refined grid. The sphere is modelled as a homogeneous porous medium (porosity 0.85, Darcy number 4 × 10⁻⁴) with Darcy–Forchheimer drag; the pore pattern visible on the sphere is a rendering texture, not resolved geometry. Vortex structures are shown as Q-criterion isosurfaces with a volumetric vorticity field, ray-marched on the GPU inside the solver while the camera orbits the sphere. This is a solver-development demonstration; no validation or performance claim is made here.",
    "method": "CUDA · lattice Boltzmann LES · five-level grid refinement · Darcy–Forchheimer porous drag · Re = 5000, Da = 4 × 10⁻⁴, porosity 0.85 · 64D × 32D × 32D domain · in-solver ray-marched rendering",
    "type": "simulation",
    "media": {
      "type": "video",
      "src": "assets/media/porous-sphere-3d.mp4",
      "poster": "assets/media/porous-sphere-3d.jpg",
      "alt": "Turbulent vortex tubes shed from a porous sphere, seen from a camera orbiting the sphere."
    }
  },
  {
    "id": "sphere-wake",
    "category": "3D FLOW · GPU LBM",
    "label": "Simulation · 0:20",
    "title": "A three-dimensional wake behind a sphere",
    "description": "A ParaView render from a GPU D3Q19 SGS-LBM solver using approximately twenty million cells.",
    "detail": "A three-dimensional sphere-wake visualization rendered in ParaView from a custom D3Q19 SGS lattice-Boltzmann solver. The post reports a twenty-million-cell setup and identifies this as an initial demonstration focused on GPU optimization, rather than high-fidelity physics. The author’s timing claim is not reproduced as a benchmark here because a complete benchmarking protocol is not provided.",
    "method": "GPU · D3Q19 · SGS lattice Boltzmann method · approximately 20 million cells · ParaView",
    "type": "simulation",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7404584899862687744/",
    "linkLabel": "Original LinkedIn post",
    "media": {
      "type": "video",
      "src": "assets/media/sphere-wake.mp4",
      "poster": "assets/media/sphere-wake.jpg",
      "alt": "Three-dimensional vortex structures in the wake of a sphere, rendered in ParaView."
    }
  },
  {
    "id": "cylinder-viv",
    "category": "FLUID–STRUCTURE INTERACTION",
    "label": "Simulation · 0:32",
    "title": "Vortex-induced vibration of a cylinder",
    "description": "An in-house Julia immersed-boundary implementation for VIV around a circular cylinder.",
    "detail": "The source post shares an in-house Julia implementation of a fast immersed-boundary method for vortex-induced vibration around a circular cylinder. This entry focuses on that simulation clip; the time-sensitive recruitment announcement in the original post is not reproduced. No independent validation or performance claim is added here.",
    "method": "Julia · immersed boundary method · circular cylinder · vortex-induced vibration",
    "type": "simulation",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7400929821339332608/",
    "linkLabel": "Original LinkedIn post",
    "media": {
      "type": "video",
      "src": "assets/media/cylinder-viv.mp4",
      "poster": "assets/media/cylinder-viv.jpg",
      "alt": "A circular cylinder moving with the surrounding unsteady vortex field in a fluid–structure interaction simulation."
    }
  },
  {
    "id": "cuda",
    "type": "code",
    "category": "GPU COMPUTING",
    "label": "Public repository",
    "title": "3D two-phase VOF solver in CUDA",
    "description": "The single-file CUDA C++ solver behind the 3D two-phase recording above: 200 × 200 × 200 grid, flux-corrected transport, Jacobi pressure solver. Educational; not validated.",
    "language": "CUDA C++",
    "detail": "Public source code maintained by Anirudh Kulkarni. The repository README describes the method, build steps, and output. No speed-up or validation claim is made here.",
    "method": "CUDA C++ · 3D VOF · flux-corrected transport · Jacobi pressure solver",
    "url": "https://github.com/rudhkul/cuda-lbm-ibm-fvm"
  },
  {
    "id": "julia",
    "type": "code",
    "category": "NUMERICAL METHODS",
    "label": "Public repository",
    "title": "Lid-driven cavity in Julia",
    "description": "A Julia cavity-flow example at Re = 1000, with Ghia validation described in the repository.",
    "language": "Julia",
    "detail": "The public repository describes a lid-driven cavity implementation in Julia at Reynolds number 1000 with Ghia validation. See the source for numerical details and verification materials.",
    "method": "Julia · CFD · Re = 1000",
    "url": "https://github.com/rudhkul/cfdjulia"
  },
  {
    "id": "fsi",
    "type": "code",
    "category": "FLUID–STRUCTURE INTERACTION",
    "label": "Public repository",
    "title": "Fluid–structure interaction",
    "description": "The fsicavity repository: C++ research code for fluid–structure interaction.",
    "language": "C++",
    "detail": "Explore the public fsicavity repository. Consult its files for the implemented formulation and assumptions; this website does not independently validate the code.",
    "method": "C++ · computational fluid dynamics",
    "url": "https://github.com/rudhkul/fsicavity"
  }
]
};
