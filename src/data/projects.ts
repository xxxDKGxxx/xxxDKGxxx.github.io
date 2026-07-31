export interface Project {
  name: string;
  description: string;
  language: string;
  url?: string;
  stars: number;
  featured: boolean;
  tags: string[];
  highlights?: string[];
  isWip?: boolean;
  wipLabel?: string;
}

export const projects: Project[] = [
  // ── 1. Engineering Thesis (Featured #1 - ML/AI Research & PyPI Library) ──
  {
    name: 'PyTorch NCA Layer & PyPI',
    description: 'Designing, implementing, and publishing a PyPI package for Neural Cellular Automata (NCA) as flexible, dimension-agnostic PyTorch neural network layers. Conducted empirical research verifying NCA layers as dynamic feature extractors on 1D time-series and 2D audio spectrograms/images.',
    language: 'Python',
    stars: 0,
    featured: true,
    isWip: true,
    wipLabel: 'WIP — Engineering Thesis @ WUT MINI',
    tags: ['PyTorch', 'Neural Cellular Automata', 'Deep Learning', 'PyPI', 'Python', 'Feature Extraction'],
    highlights: [
      'Engineered PyTorch layer for Neural Cellular Automata (NCA) models',
      'Publishing open-source PyPI package following clean software architecture practices',
      'Empirical research on feature extraction across 1D time-series & 2D audio spectrograms',
      'Tested NCA layer placement (input/middle/output) & frozen-weight feature extraction in deep architectures',
    ],
  },
  // ── 2. projekt-benchmark (Featured #2 - PyTorch Optimizer Benchmark Suite) ──
  {
    name: 'PyTorch Optimizer Benchmark',
    description: 'Modular PyTorch optimizer benchmark suite testing and analyzing gradient-based & gradient-free algorithms (Adam, SGD, CMA-ES, Differential Evolution) across datasets and neural network architectures.',
    language: 'Python',
    url: 'https://github.com/tobiaszkownacki/projekt-benchmark',
    stars: 2,
    featured: true,
    tags: ['PyTorch', 'Optimization', 'Machine Learning', 'Benchmarking', 'Python', 'Deep Learning'],
    highlights: [
      'Co-developed modular PyTorch benchmark suite for gradient-based & gradient-free optimizers',
      'Tracks convergence, loss/accuracy, gradient evaluations, and automated analysis plots',
      'Built modular framework supporting seamless addition of custom optimizers and datasets',
    ],
  },
  // ── 3. parking-detection (Featured #3 - Computer Vision & YOLOv8) ──
  {
    name: 'Real-Time Parking Detector',
    description: 'Real-time parking slot detection and occupancy analysis system powered by YOLOv8 and computer vision.',
    language: 'Python',
    url: 'https://github.com/xxxDKGxxx/parking-detection',
    stars: 0,
    featured: true,
    tags: ['Python', 'YOLOv8', 'Computer Vision', 'Deep Learning', 'OpenCV'],
    highlights: [
      'Real-time parking slot occupancy analysis using YOLOv8 & OpenCV',
      'Custom frame cropping, coordinate mapping, and dataset processing pipeline',
      'Trained deep learning object detection models for automatic parking space tracking',
    ],
  },
  // ── 4. WSI-RL-DynaQ (Featured #4 - Reinforcement Learning) ──
  {
    name: 'Dyna-Q RL Agent',
    description: 'DynaQ reinforcement learning agent for maze navigation environments, built for the Introduction to Machine Learning course at WUT MINI.',
    language: 'Jupyter',
    url: 'https://github.com/xxxDKGxxx/WSI-RL-DynaQ',
    stars: 0,
    featured: true,
    tags: ['Reinforcement Learning', 'Dyna-Q', 'Python', 'Machine Learning'],
    highlights: [
      'Implemented Dyna-Q reinforcement learning agent from scratch',
      'Trained agent on maze navigation environments',
      'Visualized learning curves and policy convergence',
      'Packaged with requirements.txt for reproducibility',
    ],
  },
  // ── 5. wsi-reg-cls (Featured #5 - Machine Learning Algorithms) ──
  {
    name: 'Supervised Learning Suite',
    description: 'Regression and classification algorithms applied on real-world datasets with full analysis notebooks, for the Introduction to Machine Learning course.',
    language: 'Jupyter',
    url: 'https://github.com/xxxDKGxxx/wsi-reg-cls',
    stars: 0,
    featured: true,
    tags: ['Regression', 'Classification', 'Python', 'Machine Learning'],
    highlights: [
      'Applied regression and classification algorithms on real datasets',
      'Compared model performance with evaluation metrics',
      'Implemented from scratch and via scikit-learn',
      'Jupyter notebooks with full analysis and visualizations',
    ],
  },
  // ── 6. JucerSoundAnalysis (Featured #6 - Audio DSP & C++) ──
  {
    name: 'JUCE Audio Analyzer',
    description: 'Audio signal processing and sound analysis application built with C++ and the JUCE framework.',
    language: 'C++',
    url: 'https://github.com/xxxDKGxxx/JucerSoundAnalysis',
    stars: 2,
    featured: true,
    tags: ['C++', 'JUCE', 'Audio Processing', 'DSP'],
    highlights: [
      'Real-time audio DSP and frequency analysis built with JUCE framework',
      'Implemented digital signal processing algorithms and visualization tools',
      'Designed custom GUI components for real-time sound inspection',
    ],
  },
  // ── Remaining Repositories ──
  {
    name: 'Dealmatcher Engine',
    description: 'SE2 course project implementing full-stack Dealmatcher application with Clean Architecture and Redis.',
    language: 'C#',
    url: 'https://github.com/xxxDKGxxx/Dealmatcher',
    stars: 1,
    featured: false,
    tags: ['C#', '.NET', 'Clean Architecture', 'Software Engineering'],
  },
  {
    name: 'Fractala L-System DSL',
    description: 'Custom DSL for defining and rendering stochastic L-Systems written in Scala.',
    language: 'Scala',
    url: 'https://github.com/xxxDKGxxx/Fractala',
    stars: 0,
    featured: false,
    tags: ['Scala', 'DSL', 'L-Systems', 'Functional Programming'],
  },
  {
    name: 'LoanHub System',
    description: 'Loan management application built in C#.',
    language: 'C#',
    url: 'https://github.com/xxxDKGxxx/LoanHub',
    stars: 6,
    featured: false,
    tags: ['C#', '.NET'],
  },
  {
    name: 'JUCE Frequency Inspector',
    description: 'Audio frequency analysis tool built with the JUCE framework.',
    language: 'C++',
    url: 'https://github.com/xxxDKGxxx/JuceFrequencyAnalysis',
    stars: 1,
    featured: false,
    tags: ['C++', 'JUCE', 'Audio Processing', 'FFT'],
  },
  {
    name: 'OpenTK 3D Renderer',
    description: 'Computer graphics project built with OpenTK.',
    language: 'C#',
    url: 'https://github.com/xxxDKGxxx/OpenTKGKProject',
    stars: 1,
    featured: false,
    tags: ['C#', 'OpenTK', 'OpenGL', 'Graphics'],
  },
  {
    name: 'Interactive Polygon Editor',
    description: 'Interactive polygon drawing tool.',
    language: 'C#',
    url: 'https://github.com/xxxDKGxxx/PolygonDrawer',
    stars: 1,
    featured: false,
    tags: ['C#', 'Graphics', 'WinForms'],
  },
  {
    name: 'BHL Challenge Solution',
    description: 'Jupyter Notebook solution for BHL challenge.',
    language: 'Jupyter',
    url: 'https://github.com/xxxDKGxxx/BHL-solution',
    stars: 0,
    featured: false,
    tags: ['Python', 'Jupyter', 'Data Analysis'],
  },
  {
    name: 'Rust TDD Roman Numerals',
    description: 'TDD Roman Numerals exercise for the SE2 (Software Engineering 2) course, implemented in Rust.',
    language: 'Rust',
    url: 'https://github.com/xxxDKGxxx/IO2_TDD',
    stars: 0,
    featured: false,
    tags: ['Rust', 'TDD', 'Software Engineering'],
  },
  {
    name: 'Rust Systems Labs',
    description: 'Rust language exercises and lab work.',
    language: 'Rust',
    url: 'https://github.com/xxxDKGxxx/rust-labs',
    stars: 0,
    featured: false,
    tags: ['Rust', 'Systems Programming'],
  },
  {
    name: 'Bézier Surface Renderer',
    description: 'Bézier surface rendering and manipulation in C#.',
    language: 'C#',
    url: 'https://github.com/xxxDKGxxx/BezierSurface',
    stars: 0,
    featured: false,
    tags: ['C#', 'Graphics', 'Mathematics'],
  },
  {
    name: 'C++ 2048 Game',
    description: 'Classic 2048 puzzle game implemented in C++.',
    language: 'C++',
    url: 'https://github.com/xxxDKGxxx/2048-GAME',
    stars: 0,
    featured: false,
    tags: ['C++', 'Game', 'Terminal'],
  },
  {
    name: 'Python Clean Architecture',
    description: 'My personal clean architecture proposal in Python.',
    language: 'Python',
    url: 'https://github.com/xxxDKGxxx/python-clean-architecture',
    stars: 0,
    featured: false,
    tags: ['Python', 'Clean Architecture', 'Design Patterns'],
  },
  {
    name: 'Color Vials Puzzle',
    description: 'Color sorting vials puzzle game built in C#.',
    language: 'C#',
    url: 'https://github.com/xxxDKGxxx/Vials-Game',
    stars: 0,
    featured: false,
    tags: ['C#', 'Game', 'WinForms'],
  },
  {
    name: 'WPF Component Suite',
    description: 'WPF exercise project in C#.',
    language: 'C#',
    url: 'https://github.com/xxxDKGxxx/TestZadanieWPF',
    stars: 0,
    featured: false,
    tags: ['C#', 'WPF', '.NET'],
  },
  {
    name: 'Java Design-by-Contract',
    description: 'Design by Contract lab exercises in Java.',
    language: 'Java',
    url: 'https://github.com/xxxDKGxxx/java-dbc-lab',
    stars: 0,
    featured: false,
    tags: ['Java', 'Design by Contract'],
  },
  {
    name: 'OpenAPI & Swagger Docs',
    description: 'API documentation project using Swagger/OpenAPI.',
    language: 'Other',
    url: 'https://github.com/xxxDKGxxx/io-swagger-doc',
    stars: 0,
    featured: false,
    tags: ['API', 'Swagger', 'Documentation'],
  },
  {
    name: '.NET Console Wrapper',
    description: 'Utility library wrapping the .NET Console API.',
    language: 'C#',
    url: 'https://github.com/xxxDKGxxx/Console-Wrapper',
    stars: 0,
    featured: false,
    tags: ['C#', '.NET', 'Utility'],
  },
  {
    name: 'OpenTK & ImGui Template',
    description: 'Template project integrating Dear ImGui with OpenTK in C#.',
    language: 'C#',
    url: 'https://github.com/xxxDKGxxx/OpenTK-ImGui-Template',
    stars: 0,
    featured: false,
    tags: ['C#', 'OpenTK', 'ImGui', 'Graphics'],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
