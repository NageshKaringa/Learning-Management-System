"use client";

import { useAuth, UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "./ui/button";
import { LogOut } from "lucide-react";
import { SearchInput } from "./search-input";
import { isTeacher } from "@/lib/teacher";

export const NavbarRoutes = () => {
  const pathname = usePathname();
  const { userId } = useAuth();

  const isTeacherPage = pathname.startsWith("/teacher");
  const isCoursePage = pathname.startsWith("/courses");
  const isSearchPage = pathname === "/search";
  const canTeach = userId ? isTeacher(userId) : false;

  return (
    <div className="flex w-full items-center gap-3">
      {isSearchPage && (
        <div className="hidden md:block w-[360px] max-w-[40vw]">
          <SearchInput />
        </div>
      )}

      <div className="ml-auto flex items-center gap-2">
        {(isTeacherPage || isCoursePage) && (
          <Link href="/">
            <Button size="sm" variant="ghost" className="gap-2">
              <LogOut className="h-4 w-4" />
              Exit
            </Button>
          </Link>
        )}

        {!isTeacherPage && !isCoursePage && canTeach && (
          <Link href="/teacher/courses">
            <Button size="sm" variant="secondary" className="rounded-full">
              Teacher mode
            </Button>
          </Link>
        )}

        <UserButton afterSignOutUrl="/" />
      </div>
    </div>
  );
};
