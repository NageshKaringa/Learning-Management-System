import { MobileSidebar } from "./mobile-sidebar";
import { NavbarRoutes } from "@/components/navbar-routes";

export const Navbar = () => {
  return (
    <header className="h-full px-4 md:px-6 flex items-center overflow-visible">
      <MobileSidebar />
      <NavbarRoutes />
    </header>
  );
};
