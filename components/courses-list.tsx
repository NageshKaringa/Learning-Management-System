import { Category, Course } from "@prisma/client";
import { CourseCard } from "./course-card";
import { upperCaseTitle } from "@/lib/upper-case-title";

type CourseWithProgressWithCategory = Course & {
  category: Category | null;
  chapters: { id: string }[];
  progress: number | null;
};

interface CoursesListProps {
  items: CourseWithProgressWithCategory[];
}

export const CoursesList = ({ items }: CoursesListProps) => {
  const courseItems = items.map((item) => {
    const title = upperCaseTitle(item.title);
    return { ...item, title };
  });

  return (
    <div className="space-y-6">
      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4">
        {courseItems.map((item) => (
          <CourseCard
            key={item.id}
            id={item.id}
            title={item.title}
            imageUrl={item.imageURL || "/placeholder.jpg"}
            chaptersLength={item.chapters.length}
            price={item.price ?? 0}
            progress={item.progress}
            category={item?.category?.name ?? "Uncategorized"}
          />
        ))}
      </div>

      {/* Empty state */}
      {items.length === 0 && (
        <div className="glass-strong soft-shadow rounded-2xl border border-dashed border-slate-200/70 p-10 text-center">
          <div className="text-sm font-semibold text-slate-900">
            No courses found
          </div>
          <div className="mt-1 text-sm text-slate-600">
            Try a different keyword or category.
          </div>
        </div>
      )}
    </div>
  );
};
