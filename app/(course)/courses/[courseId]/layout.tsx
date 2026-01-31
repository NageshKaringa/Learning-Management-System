import { getProgress } from "@/actions/get-progress";
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { CourseSidebar } from "./_components/course-sidebar";
import { CourseNavbar } from "./_components/course-navbar";

const CourseLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { courseId: string };
}) => {
  const { userId } = auth();
  if (!userId) return redirect("/");

  const course = await db.course.findUnique({
    where: { id: params.courseId },
    include: {
      chapters: {
        where: { isPublished: true },
        include: { userProgress: { where: { userId } } },
        orderBy: { position: "asc" },
      },
    },
  });

  if (!course) return redirect("/");

  const progressCount = await getProgress(userId, params.courseId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50">
      {/* Top navbar */}
      <div className="fixed inset-x-0 top-0 z-50 h-14 md:pl-[260px]">
        <CourseNavbar course={course} progressCount={progressCount} />
      </div>

      {/* Left sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 hidden w-[260px] flex-col md:flex">
        <CourseSidebar course={course} progressCount={progressCount} />
      </div>

      {/* Main */}
      <main className="h-full pt-14 md:pl-[260px]">
        <div className="px-4 md:px-8">{children}</div>
      </main>
    </div>
  );
};

export default CourseLayout;
