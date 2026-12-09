import AppLayout from "@/layouts/AppLayout";

interface AppLoggedLayoutProps {
  children: React.ReactNode;
}

export default function AppLoggedLayout({ children }: AppLoggedLayoutProps) {
  return <AppLayout>{children}</AppLayout>;
}
