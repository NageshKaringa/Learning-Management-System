import { db } from "@/lib/db";
import { Categories } from "./_components/categories";
import { SearchInput } from "@/components/search-input";
import { getCourses } from "@/actions/get-courses";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { CoursesList } from "@/components/courses-list";

interface SearchPageProps {
  searchParams: {
    title: string;
    categoryId: string;
  };
}

const SearchPage = async ({ searchParams }: SearchPageProps) => {
  const { userId } = auth();
  if (!userId) return redirect("/");

  const categories = await db.category.findMany({
    orderBy: { name: "asc" },
  });

  const courses = await getCourses({ userId, ...searchParams });

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-6 md:px-8">
      {/* Hero header */}
      <div className="glass-strong soft-shadow rounded-2xl border border-slate-200/60 p-5 md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              Browse courses
            </h1>
            <p className="mt-1 text-sm text-slate-600 md:text-base">
              Find your next skill — search by title or filter by category.
            </p>
          </div>

          {/* Desktop search */}
          <div className="hidden md:block w-full max-w-sm">
            <SearchInput />
          </div>
        </div>

        {/* Mobile search */}
        <div className="mt-4 md:hidden">
          <SearchInput />
        </div>

        {/* Categories rail */}
        <div className="mt-5 rounded-2xl border border-slate-200/60 bg-white/50 backdrop-blur px-3 py-3">
          <Categories items={categories} />
        </div>
      </div>

      {/* Results */}
      <div className="mt-8 space-y-4">
        <CoursesList items={courses} />
      </div>
    </div>
  );
};

export default SearchPage;
