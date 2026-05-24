// src/components/Footer.jsx

const Footer = () => (
  <footer className="border-t border-espresso-800/50 mt-24 py-10 text-center">
    <div className="max-w-7xl mx-auto px-4">
      <p className="font-display text-2xl gradient-text mb-2">☕ BrewVote</p>
      <p className="text-espresso-500 text-xs font-body">
        Built with React · Express · MongoDB · Tailwind CSS
      </p>
      <p className="text-espresso-600 text-xs font-body mt-2">
        Community-driven coffee ratings · {new Date().getFullYear()}
      </p>
    </div>
  </footer>
);

export default Footer;
