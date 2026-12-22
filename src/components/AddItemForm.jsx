import React, { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [validationError, setValidationError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setValidationError('Item name is required.');
      return;
    }

    let numericPrice = 0;
    if (price.trim() !== '') {
      numericPrice = Number(price);
      if (Number.isNaN(numericPrice) || numericPrice < 0) {
        setValidationError('Price must be a non-negative number.');
        return;
      }
    }

    setValidationError('');
    setSubmitting(true);

    try {
      await onAdd({ name: trimmedName, price: numericPrice });
      setName('');
      setPrice('');
    } catch (err) {
      setValidationError(err.message || 'Failed to add item.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{
        display: 'grid',
        gap: '10px',
        padding: '16px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        marginTop: '20px',
      }}
    >
      <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Add New Item</h2>

      <div style={{ display: 'grid', gap: '4px' }}>
        <label htmlFor="item-name">Name</label>
        <input
          id="item-name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (validationError) setValidationError('');
          }}
          placeholder="Enter item name"
          style={{ padding: '8px', borderRadius: '6px', border: '1px solid #9ca3af' }}
        />
      </div>

      <div style={{ display: 'grid', gap: '4px' }}>
        <label htmlFor="item-price">Price (optional)</label>
        <input
          id="item-price"
          type="number"
          step="0.01"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="0.00"
          style={{ padding: '8px', borderRadius: '6px', border: '1px solid #9ca3af' }}
        />
      </div>

      {validationError && (
        <p role="alert" style={{ color: '#b91c1c', margin: 0 }}>
          {validationError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        style={{
          padding: '10px 16px',
          borderRadius: '6px',
          border: 'none',
          background: '#2563eb',
          color: '#ffffff',
          cursor: submitting ? 'not-allowed' : 'pointer',
          fontSize: '1rem',
        }}
      >
        {submitting ? 'Adding...' : 'Add Item'}
      </button>
    </form>
  );
}