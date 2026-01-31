import { Logo } from "./logo";
import { SidebarRoutes } from "./sidebar-routes";

export const Sidebar = () => {
  return (
    <aside className="h-full w-full">
      <div className="flex h-full flex-col">
        {/* Top */}
        <div className="p-6">
          <Logo />
        </div>

        {/* Routes */}
        <div className="flex flex-col w-full px-2">
          <SidebarRoutes />
        </div>

        {/* Bottom */}
        <div className="mt-auto p-4 text-xs text-slate-600">
          <div className="rounded-xl border border-slate-200/60 bg-white/50 backdrop-blur px-3 py-2">
            Tip: Use search to find courses faster.
          </div>
        </div>
      </div>
    </aside>
  );
};
