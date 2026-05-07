/**
 * Frontend: Marketplace UI Components
 * Scenario B: Third-Party Filter Marketplace
 */

'use client';

import React, { useState, useEffect } from 'react';

export default function MarketplacePage() {
  const [filters, setFilters] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFilters();
    fetchSubscriptions();
  }, [selectedCategory]);

  const fetchFilters = async () => {
    try {
      const query = selectedCategory !== 'all' ? `?category=${selectedCategory}` : '';
      const response = await fetch(`/api/marketplace/filters${query}`);
      const data = await response.json();
      setFilters(data.filters);
    } catch (error) {
      console.error('Error fetching filters:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSubscriptions = async () => {
    try {
      const response = await fetch('/api/marketplace/subscriptions');
      const data = await response.json();
      setSubscriptions(data.subscriptions);
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
    }
  };

  const handleSubscribe = async (filterId) => {
    try {
      await fetch('/api/marketplace/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filterId })
      });
      fetchSubscriptions();
    } catch (error) {
      console.error('Error subscribing to filter:', error);
    }
  };

  const isSubscribed = (filterId) => {
    return subscriptions.some(sub => sub.filterId === filterId);
  };

  return (
    <div className="marketplace-container">
      <h1>Filter Marketplace</h1>

      <div className="category-filter">
        <button
          className={selectedCategory === 'all' ? 'active' : ''}
          onClick={() => setSelectedCategory('all')}
        >
          All
        </button>
        <button
          className={selectedCategory === 'enhancement' ? 'active' : ''}
          onClick={() => setSelectedCategory('enhancement')}
        >
          Enhancement
        </button>
        <button
          className={selectedCategory === 'effect' ? 'active' : ''}
          onClick={() => setSelectedCategory('effect')}
        >
          Effect
        </button>
        <button
          className={selectedCategory === 'transformation' ? 'active' : ''}
          onClick={() => setSelectedCategory('transformation')}
        >
          Transformation
        </button>
      </div>

      {loading ? (
        <p>Loading filters...</p>
      ) : (
        <div className="filters-grid">
          {filters.map((filter) => (
            <div key={filter.id} className="filter-card">
              {filter.icon && (
                <div className="filter-icon">
                  <img src={filter.icon} alt={filter.name} />
                </div>
              )}
              <h3>{filter.name}</h3>
              <p>{filter.description}</p>

              <div className="filter-meta">
                <span className="rating">⭐ {filter.rating}</span>
                <span className="price">
                  {filter.price === 0 ? 'Free' : `$${filter.price}/mo`}
                </span>
              </div>

              <button
                className={`subscribe-btn ${isSubscribed(filter.id) ? 'subscribed' : ''}`}
                onClick={() => handleSubscribe(filter.id)}
                disabled={isSubscribed(filter.id)}
              >
                {isSubscribed(filter.id) ? '✓ Subscribed' : 'Subscribe'}
              </button>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        .marketplace-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }

        .category-filter {
          margin: 20px 0;
          display: flex;
          gap: 10px;
        }

        .category-filter button {
          padding: 8px 16px;
          background-color: #f0f0f0;
          border: 1px solid #ddd;
          border-radius: 4px;
          cursor: pointer;
        }

        .category-filter button.active {
          background-color: #007bff;
          color: white;
        }

        .filters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
          margin-top: 30px;
        }

        .filter-card {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 16px;
          background-color: #fff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .filter-icon {
          width: 100%;
          height: 120px;
          background-color: #f0f0f0;
          border-radius: 4px;
          margin-bottom: 10px;
          overflow: hidden;
        }

        .filter-icon img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .filter-card h3 {
          margin: 10px 0;
        }

        .filter-card p {
          color: #666;
          font-size: 14px;
          margin: 8px 0;
        }

        .filter-meta {
          display: flex;
          justify-content: space-between;
          margin: 12px 0;
          font-size: 14px;
        }

        .subscribe-btn {
          width: 100%;
          padding: 10px;
          background-color: #28a745;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-weight: bold;
        }

        .subscribe-btn:disabled,
        .subscribe-btn.subscribed {
          background-color: #6c757d;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}
