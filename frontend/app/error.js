"use client";

import React from 'react';

export default function Error({ error, reset }) {
  console.error(error);

  return (
    <div style={{ padding: '3rem', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Something went wrong.</h1>
      <p style={{ marginBottom: '1rem' }}>An unexpected error occurred while loading this page.</p>
      <pre style={{ background: '#f4f4f4', padding: '1rem', borderRadius: '8px', overflowX: 'auto' }}>{error?.message}</pre>
      <button
        style={{ marginTop: '1rem', padding: '0.75rem 1.25rem', borderRadius: '6px', border: 'none', background: '#0070f3', color: '#fff', cursor: 'pointer' }}
        onClick={() => reset()}
      >
        Try again
      </button>
    </div>
  );
}
