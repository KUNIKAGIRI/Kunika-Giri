const RESUME_TECH_ITEMS = [
  { label: 'Python', icon: 'fa-brands fa-python', color: '#38bdf8', top: 7, left: 3, size: 2.1, rot: -8, delay: 0 },
  { label: 'Odoo ERP', icon: 'fa-solid fa-layer-group', color: '#a78bfa', top: 13, left: 86, size: 1.9, rot: 10, delay: 2.2 },
  { label: 'React.js', icon: 'fa-brands fa-react', color: '#38bdf8', top: 23, left: 10, size: 2.2, rot: 7, delay: 1.4 },
  { label: 'PostgreSQL', icon: 'fa-solid fa-database', color: '#60a5fa', top: 28, left: 80, size: 1.85, rot: -7, delay: 3.1 },
  { label: 'JavaScript', icon: 'fa-brands fa-js', color: '#facc15', top: 37, left: 90, size: 2.0, rot: -10, delay: 0.7 },
  { label: 'Docker', icon: 'fa-brands fa-docker', color: '#38bdf8', top: 43, left: 4, size: 2.15, rot: 8, delay: 2.8 },
  { label: 'Django', icon: 'fa-solid fa-bolt', color: '#34d399', top: 52, left: 22, size: 1.75, rot: -6, delay: 1.9 },
  { label: 'HTML5', icon: 'fa-brands fa-html5', color: '#fb923c', top: 55, left: 86, size: 2.05, rot: 9, delay: 3.6 },
  { label: 'CSS3', icon: 'fa-brands fa-css3-alt', color: '#60a5fa', top: 64, left: 7, size: 2.0, rot: -9, delay: 1.1 },
  { label: 'Java', icon: 'fa-brands fa-java', color: '#f87171', top: 69, left: 73, size: 2.15, rot: 7, delay: 2.5 },
  { label: 'Git', icon: 'fa-brands fa-git-alt', color: '#fb923c', top: 77, left: 28, size: 1.85, rot: -8, delay: 0.4 },
  { label: 'GitHub', icon: 'fa-brands fa-github', color: '#cbd5e1', top: 80, left: 89, size: 2.05, rot: 9, delay: 3.2 },
  { label: 'XML / API', icon: 'fa-solid fa-code', color: '#818cf8', top: 87, left: 6, size: 1.8, rot: 6, delay: 1.6 },
  { label: 'API', icon: 'fa-solid fa-plug', color: '#60a5fa', top: 90, left: 54, size: 1.85, rot: -6, delay: 2.9 },
  { label: 'MySQL', icon: 'fa-solid fa-server', color: '#38bdf8', top: 18, left: 48, size: 1.7, rot: -5, delay: 2.0 },
  { label: 'Terminal', icon: 'fa-solid fa-terminal', color: '#34d399', top: 49, left: 52, size: 1.65, rot: 7, delay: 0.9 },
  { label: 'Odoo POS', icon: 'fa-solid fa-cubes', color: '#c084fc', top: 74, left: 50, size: 1.75, rot: -8, delay: 3.8 },
  { label: 'Maven / OOP', icon: 'fa-solid fa-gears', color: '#94a3b8', top: 34, left: 40, size: 1.65, rot: 10, delay: 1.3 },
];

export default function TechBackground() {
  return (
    <div className="tech-bg" aria-hidden="true">
      <div className="tech-bg__grid" />
      {RESUME_TECH_ITEMS.map((item) => (
        <div
          key={item.label}
          className="tech-bg__node"
          style={{
            top: `${item.top}%`,
            left: `${item.left}%`,
            '--node-rot': `${item.rot}deg`,
            '--node-size': `${item.size}rem`,
            '--node-color': item.color,
            animationDelay: `${item.delay}s`,
          }}
        >
          <i className={item.icon} />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
