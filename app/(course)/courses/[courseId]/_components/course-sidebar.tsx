import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { Chapter, Course, UserProgress } from "@prisma/client";
import { redirect } from "next/navigation";
import { CourseSidebarItem } from "./course-sidebar-item";
import { CourseProgress } from "@/components/course-progress";
import { upperCaseTitle } from "@/lib/upper-case-title";

interface CourseSidebarProps {
  course: Course & {
    chapters: (Chapter & {
      userProgress: UserProgress[] | null;
    })[];
  };
  progressCount: number;
}

export const CourseSidebar = async ({
  course,
  progressCount,
}: CourseSidebarProps) => {
  const { userId } = auth();
  if (!userId) return redirect("/");

  const purchase = await db.purchase.findUnique({
    where: {
      courseId_userId: {
        courseId: course.id,
        userId,
      },
    },
  });

  const title = upperCaseTitle(course.title);

  return (
    <aside className="h-full w-full border-r border-slate-200/60 bg-white/70 backdrop-blur-md">
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="relative border-b border-slate-200/60 px-5 py-5">
          {/* subtle aurora tint */}
          <div className="pointer-events-none absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_20%_0%,rgba(14,165,233,0.10),transparent_55%),radial-gradient(circle_at_90%_30%,rgba(168,85,247,0.08),transparent_60%)]" />

          <div className="relative">
            <h1 className="line-clamp-2 text-sm font-semibold text-slate-900">
              {title}
            </h1>

            {/* Progress only if purchased */}
            {purchase && (
              <div className="mt-4 rounded-2xl border border-slate-200/60 bg-white/55 backdrop-blur-md p-3 soft-shadow">
                <p className="mb-2 text-xs font-semibold text-slate-700">
                  Your progress
                </p>
                <CourseProgress variant="success" value={progressCount} />
              </div>
            )}
          </div>
        </div>

        {/* Chapters */}
        <div className="flex-1 overflow-y-auto px-3 py-3">
          <div className="space-y-1">
            {course.chapters.map((chapter) => (
              <CourseSidebarItem
                key={chapter.id}
                id={chapter.id}
                label={chapter.title}
                isCompleted={!!chapter.userProgress?.[0]?.isCompleted}
                courseId={course.id}
                isLocked={!chapter.isFree && !purchase}
              />
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
