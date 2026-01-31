import { Sidebar } from "./_components/sidebar";
import { Navbar } from "./_components/navbar";

const SIDEBAR_WIDTH = 260;

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-full bg-transparent">
      <div className="fixed inset-x-0 top-0 z-50 h-14 md:pl-[280px]">
        <Navbar />
      </div>

      <div className="fixed inset-y-0 left-0 z-50 hidden h-full w-[280px] md:flex">
        <Sidebar />
      </div>

      <main className="h-full pt-14 md:pl-[280px]">
        <div className="px-4 md:px-8">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;

