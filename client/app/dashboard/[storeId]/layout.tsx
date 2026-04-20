import DashboardLayout from "../../../components/layout/Dashboard";

export default async function StoreLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ storeId: string }>;
}) {
  const { storeId } = await params;

  const navItems = [
    { icon: "mdi:brush", label: "Edit", to: `/dashboard/${storeId}/edit` },
    { icon: "mdi:view-dashboard-outline", label: "Analytics", to: `/dashboard/${storeId}/analytics` },
    { icon: "mdi:box-variant-closed", label: "Inventory", to: `/dashboard/${storeId}/inventory` },
  ];

  return (
    <DashboardLayout navItems={navItems} dashboardTitle="Store">
      {/* ✅ Forces full remount when storeId changes */}
      <div key={storeId}>
        {children}
      </div>
    </DashboardLayout>
  );
}