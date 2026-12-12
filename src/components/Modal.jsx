import { useEffect } from 'react';

export default function Modal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'auto';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal') || e.target.classList.contains('modal-body')) {
      onClose();
    }
  };

  return (
    <div id="info-modal" className="modal" onClick={handleBackdropClick}>
      <div className="modal-content modal-large">
        <button className="close-modal" aria-label="Zamknij" onClick={onClose}>
          ×
        </button>
        <div className="modal-body">
          <div className="modal-images">
            <img id="modal-img-1" src={item.image} alt={item.name} />
            {item.image2 && (
              <img id="modal-img-2" src={item.image2} alt={`${item.name} zdjęcie drugie`} />
            )}
          </div>
          <div className="modal-info">
            <h2 id="modal-title">{item.name}</h2>
            <span id="modal-latin" className="latin-name">{item.latin}</span>
            <p id="modal-desc">{item.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}