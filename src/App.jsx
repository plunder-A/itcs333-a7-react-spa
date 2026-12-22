import React, { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function fetchItems() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch('/api/items');
        if (!res.ok) {
          throw new Error(`Failed to load items (status ${res.status}).`);
        }
        const data = await res.json();
        if (!cancelled) {
          setItems(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Something went wrong while loading items.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchItems();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleAddItem(newItem) {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    });

    if (!res.ok) {
      throw new Error(`Failed to add item (status ${res.status}).`);
    }

    const created = await res.json();
    setItems((prev) => [...prev, created]);
  }

  return (
    <main
      style={{
        maxWidth: '600px',
        margin: '32px auto',
        padding: '0 16px',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <h1>Items</h1>

      {loading && (
        <p role="status" data-testid="loading">
          Loading items...
        </p>
      )}

      {!loading && error && (
        <p role="alert" style={{ color: '#b91c1c' }}>
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          {selectedItem ? (
            <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />
          ) : (
            <ItemList items={items} onSelect={setSelectedItem} />
          )}

          <AddItemForm onAdd={handleAddItem} />
        </>
      )}
    </main>
  );
}