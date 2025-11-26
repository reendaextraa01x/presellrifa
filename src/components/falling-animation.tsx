'use client';

import React, { useEffect, useState } from 'react';

const ITEM_COUNT = 30; // Number of falling items

const FallingAnimation = () => {
  const [items, setItems] = useState<React.JSX.Element[]>([]);

  useEffect(() => {
    const generateItems = () => {
      const newItems = [];
      for (let i = 0; i < ITEM_COUNT; i++) {
        const type = Math.random() > 0.4 ? 'ticket' : 'money';
        const left = `${Math.random() * 100}vw`;
        const animationDuration = `${Math.random() * 5 + 5}s`; // 5 to 10 seconds
        const animationDelay = `${Math.random() * 5}s`;

        newItems.push(
          <div
            key={i}
            className={`falling-item ${type}`}
            style={{ left, animationDuration, animationDelay, animationName: 'fall' }}
          >
            {type === 'money' ? '$' : ''}
          </div>
        );
      }
      setItems(newItems);
    };

    generateItems();
  }, []);

  return <div className="absolute inset-0 w-full h-full pointer-events-none">{items}</div>;
};

export default FallingAnimation;
