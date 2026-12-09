import React from 'react';

import AppDockActionBar from '@/components/common/nav/AppDockBar';
import AppSidebar from '@/components/common/nav/AppSidebar';
import AppToolbar from '@/components/common/nav/AppToolbar';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className="flex h-dvh w-full overflow-hidden">
      <AppSidebar />
      <section className="flex min-h-0 min-w-0 flex-1 flex-col">
        <AppToolbar />
        <main className="min-h-0 flex-1 overflow-y-auto bg-background px-4 pt-6 pb-24 text-foreground md:px-8 md:pb-8">
          {children}
        </main>
      </section>
      <AppDockActionBar />
    </div>
  );
};

export default AppLayout;
