import { useLayoutEffect, useRef, useState } from 'react';
import './TabsNavigation.css';

function TabsNavigation({ tabs, activeTab, onTabChange }) {
  const navRef = useRef(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const nav = navRef.current;
    const activeButton = nav?.querySelector('.tab.active');
    if (!nav || !activeButton) return undefined;

    const updateIndicator = () => {
      const navRect = nav.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();
      setIndicator({ left: buttonRect.left - navRect.left, width: buttonRect.width });
    };

    updateIndicator();
    const observer = new ResizeObserver(updateIndicator);
    observer.observe(nav);
    observer.observe(activeButton);
    return () => observer.disconnect();
  }, [activeTab, tabs]);

  return (
    <nav className="tabs-navigation" ref={navRef}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`tab ${activeTab === tab.id ? 'active' : ''}`}
          aria-current={activeTab === tab.id ? 'page' : undefined}
          onClick={() => onTabChange(tab.id)}
        >
          <span>{tab.label}</span>
        </button>
      ))}
      <span
        className="tabs-indicator"
        aria-hidden="true"
        style={{ left: indicator.left, width: indicator.width }}
      />
    </nav>
  );
}

export default TabsNavigation;
