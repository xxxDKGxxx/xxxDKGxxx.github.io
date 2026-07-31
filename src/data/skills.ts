export interface Skill {
  name: string;
  icon: string; // emoji or short text icon
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: [
      { name: 'C#', icon: '⚙️' },
      { name: 'C++', icon: '🔧' },
      { name: 'Rust', icon: '🦀' },
      { name: 'Python', icon: '🐍' },
      { name: 'Scala', icon: '🔴' },
      { name: 'Java', icon: '☕' },
    ],
  },
  {
    category: 'Tools & Frameworks',
    skills: [
      { name: 'PyTorch', icon: '🔥' },
      { name: '.NET', icon: '🔷' },
      { name: 'NumPy', icon: '🔢' },
      { name: 'CuPy', icon: '⚡' },
      { name: 'WPF / WinForms', icon: '🖥️' },
      { name: 'OpenTK / OpenGL', icon: '🎨' },
      { name: 'JUCE', icon: '🎵' },
      { name: 'Jupyter', icon: '📓' },
      { name: 'scikit-learn', icon: '🤖' },
      { name: 'Swagger / OpenAPI', icon: '📄' },
      { name: 'GitHub Actions', icon: '🚀' },
    ],
  },
  {
    category: 'Practices',
    skills: [
      { name: 'TDD', icon: '✅' },
      { name: 'Clean Architecture', icon: '🏗️' },
      { name: 'Design by Contract', icon: '📋' },
      { name: 'CI/CD', icon: '🔄' },
      { name: 'OOP', icon: '📦' },
      { name: 'Data Analysis', icon: '📊' },
    ],
  },
];
