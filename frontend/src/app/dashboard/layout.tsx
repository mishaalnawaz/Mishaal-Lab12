import Sidebar, { SidebarProvider } from "@/components/SidebarContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-[#F5F8FC] text-[#17213b] lg:flex">
        <Sidebar />
        <main className="flex-1 lg:min-w-0">{children}</main>
      </div>
    </SidebarProvider>
  );
}