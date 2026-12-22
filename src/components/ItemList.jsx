import React from 'react';

export default function ItemList({ items, onSelect }) {
  if (items.length === 0) {
    return <p>No items found.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '8px' }}>
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect(item)}
            style={{
              width: '100%',
              textAlign: 'left',
              padding: '12px 16px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              background: '#ffffff',
              cursor: 'pointer',
              fontSize: '1rem',
            }}
          >
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}