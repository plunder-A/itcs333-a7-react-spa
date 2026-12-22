import React from 'react';

export default function ItemDetail({ item, onBack }) {
  const hasPrice =
    item.price !== undefined &&
    item.price !== null &&
    item.price !== '' &&
    !Number.isNaN(Number(item.price));
  const formattedPrice = hasPrice ? `$${Number(item.price).toFixed(2)}` : 'N/A';

  return (
    <section
      aria-label="Item details"
      style={{
        padding: '16px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        background: '#f9fafb',
      }}
    >
      <button
        type="button"
        onClick={onBack}
        style={{
          marginBottom: '12px',
          padding: '6px 12px',
          cursor: 'pointer',
        }}
      >
        ← Back to list
      </button>
      <h2 style={{ margin: '0 0 8px' }}>{item.name}</h2>
      <p style={{ margin: '4px 0' }}>
        <strong>ID:</strong> {item.id}
      </p>
      <p style={{ margin: '4px 0' }}>
        <strong>Price:</strong> {formattedPrice}
      </p>
    </section>
  );
}