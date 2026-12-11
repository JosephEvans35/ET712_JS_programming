import React, { useEffect } from 'react';

function ModalWindow({ product, onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close product details"
          autoFocus
          onClick={onClose}
        >
          &times;
        </button>
        <img src={product.image} alt={product.imageName} className="modal-image" />
        <div className="modal-info">
          <span className="card-badge">{product.category}</span>
          <h2 id="modal-title">{product.title}</h2>
          <p className="modal-image-name">{product.imageName}</p>
          <p>{product.description}</p>
        </div>
      </section>
    </div>
  );
}

export default ModalWindow;
