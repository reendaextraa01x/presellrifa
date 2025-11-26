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
        const animationDuration = `${Math.random() * 5 + 8}s`; // 8 to 13 seconds
        const animationDelay = `${Math.random() * 10}s`;
        
        const swayX1 = `${Math.random() * 100 - 50}px`;
        const swayX2 = `${Math.random() * 100 - 50}px`;
        const swayX3 = `${Math.random() * 100 - 50}px`;
        const finalX = `${Math.random() * 100 - 50}px`;

        const swayRot1 = `${Math.random() * 180}deg`;
        const swayRot2 = `${Math.random() * 360}deg`;
        const swayRot3 = `${Math.random() * 540}deg`;
        const finalRot = `${Math.random() * 720}deg`;

        newItems.push(
          <div
            key={i}
            className={`falling-item ${type}`}
            style={
              {
                left,
                animationDuration,
                animationDelay,
                '--sway-1-x': swayX1,
                '--sway-2-x': swayX2,
                '--sway-3-x': swayX3,
                '--final-x': finalX,
                '--sway-1-rot': swayRot1,
                '--sway-2-rot': swayRot2,
                '--sway-3-rot': swayRot3,
                '--final-rot': finalRot,
              } as React.CSSProperties
            }
          />
        );
      }
      setItems(newItems);
    };

    generateItems();
    // We only want this to run once on mount, so we pass an empty dependency array.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">{items}</div>;
};

export default FallingAnimation;
