import SideNavbar from '../navbar/SideDashboardNavbar';

export interface NavItem {
  icon: string;
  label: string;
  to: string;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  navItems: NavItem[];
  dashboardTitle?: string;
}

export default function DashboardLayout({ 
  children, 
  navItems, 
  dashboardTitle = "Dashboard" 
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-black text-white font-body flex">
      <SideNavbar dashboardTitle={dashboardTitle} items={navItems} />
      <div className="flex-grow">
        {children}
      </div>
    </div>
  )
}