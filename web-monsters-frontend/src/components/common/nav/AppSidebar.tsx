import Link from 'next/link';
import React from 'react';

const AppSidebar = () => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 rounded-r-3xl shadow">
      <div>App logo</div>
      <nav>
        <ul>
          <li>
            <Link href="/app">App</Link>
          </li>
          <li>
            <Link href="/app/settings">Settings</Link>
          </li>
        </ul>
        <div>user avatar</div>
      </nav>
    </aside>
  );
};

export default AppSidebar;
