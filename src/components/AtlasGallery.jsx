import { useState, useEffect } from 'react';
import CardItem from './CardItem';
import Modal from './Modal';

export default function AtlasGallery({ title, subtitle, categories, items }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);


  useEffect(() => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedItem(null);
  }, [items]);

  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.latin.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="atlas-section">
      <div className="container">
        <h1>{title}</h1>
        <p>{subtitle}</p>

        <div className="search-box">
          <input
            type="text"
            className="search-input"
            placeholder="Szukaj po nazwie..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <p className="results-count">
          Wyświetlono: <strong>{filteredItems.length}</strong> z {items.length} gatunków
        </p>

        <div className="grid-container">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <CardItem
                key={`${item.name}-${index}`}
                item={item}
                onSelect={(chosenItem) => setSelectedItem(chosenItem)}
              />
            ))
          ) : (
            <p style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
              Nie znaleziono gatunków spełniających podane kryteria.
            </p>
          )}
        </div>
      </div>

      <Modal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}