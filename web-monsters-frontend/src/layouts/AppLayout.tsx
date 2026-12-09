import React from 'react';

import AppDockActionBar from '@/components/common/nav/AppDockBar';
import AppSidebar from '@/components/common/nav/AppSidebar';
import AppToolbar from '@/components/common/nav/AppToolbar';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <main className="flex h-screen w-full">
      <AppSidebar />
      <section className="flex flex-col h-full w-full relative overflow-y-auto">
        <AppToolbar />
        <main>{children}</main>
        <AppDockActionBar />
      </section>
    </main>
  );
};

export default AppLayout;
