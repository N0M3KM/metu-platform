import DashboardLayout, { NavItem } from "../../../components/layout/Dashboard"

const adminNavItems: NavItem[] = [
  { icon: "mdi:view-dashboard-outline", label: "Analytics", to: "/dashboard/admin/analytics" },
  { icon: "mdi:account-group-outline", label: "Users", to: "/dashboard/admin/users" },
  { icon: "mdi:store-outline", label: "Stores", to: "/dashboard/admin/stores" },
  { icon: "mdi:box-variant-closed", label: "Inventory", to: "/dashboard/admin/inventory" },
  { icon: "mdi:cart-outline", label: "Orders", to: "/dashboard/admin/orders" },
  { icon: "mdi:ticket-outline", label: "Coupon", to: "/dashboard/admin/coupon" },
  { icon: "mdi:tag-outline", label: "Tags", to: "/dashboard/admin/tags" },
  { icon: "mdi:cog-outline", label: "Settings", to: "/dashboard/admin/settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout 
      navItems={adminNavItems} 
      dashboardTitle="Admin Panel"
    >
      {children}
    </DashboardLayout>
  )
}