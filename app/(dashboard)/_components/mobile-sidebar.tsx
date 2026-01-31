import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "./sidebar";

export const MobileSidebar = () => {
  return (
    <Sheet>
      <SheetTrigger
        aria-label="Open navigation"
        className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border bg-white shadow-sm hover:bg-slate-50 transition"
      >
        <Menu size={18} />
      </SheetTrigger>

      <SheetContent
        side="left"
        className="p-0 bg-white w-[280px] sm:w-[320px]"
      >
        <Sidebar />
      </SheetContent>
    </Sheet>
  );
};
