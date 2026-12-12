export default function Navigation({ activeTab, setActiveTab, isMenuOpen, closeMenu }) {
  const navItems = [
    { id: 'home', label: 'Strona Główna' },
    { id: 'flora', label: 'Flora i Grzyby' },
    { id: 'fauna', label: 'Fauna' },
    { id: 'kontakt', label: 'Kontakt' },
  ];

  const handleClick = (e, id) => {
    e.preventDefault();
    setActiveTab(id);
    closeMenu();
  };

  return (
    <nav className="main-nav">
      <ul className={`nav-list ${isMenuOpen ? 'active' : ''}`}>
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
              onClick={(e) => handleClick(e, item.id)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}