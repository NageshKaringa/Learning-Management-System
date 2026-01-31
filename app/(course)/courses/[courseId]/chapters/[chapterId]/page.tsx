import { getChapter } from "@/actions/get-chapter";
import { Banner } from "@/components/banner";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { VideoPlayer } from "./_components/video-player";
import { CourseEnrollButton } from "./_components/course-enroll-button";
import { Separator } from "@/components/ui/separator";
import { Preview } from "@/components/preview";
import { File } from "lucide-react";
import { CourseProgressButton } from "./_components/course-progress-button";

const ChapterIdPage = async ({
  params,
}: {
  params: { courseId: string; chapterId: string };
}) => {
  const { userId } = auth();
  if (!userId) return redirect("/");

  const {
    chapter,
    course,
    muxData,
    attachments,
    nextChapter,
    userProgress,
    purchase,
  } = await getChapter({
    userId,
    courseId: params.courseId,
    chapterId: params.chapterId,
  });

  if (!chapter || !course) return redirect("/");

  const isLocked = !chapter.isFree && !purchase;
  const completeOnEnd = !!purchase && !userProgress?.isCompleted;

  const playbackId = muxData?.playbackId ?? null;

  return (
    <div className="mx-auto w-full max-w-5xl pb-20 pt-6">
      {userProgress?.isCompleted && (
        <Banner variant="success" label="You already completed this chapter." />
      )}
      {isLocked && (
        <Banner
          variant="warning"
          label="You need to purchase this course to watch this chapter."
        />
      )}

      {/* Video card */}
      <div className="rounded-2xl border bg-white shadow-sm">
        <div className="p-4">
          {playbackId ? (
            <VideoPlayer
              chapterId={params.chapterId}
              title={chapter.title}
              courseId={params.courseId}
              nextChapterId={nextChapter?.id}
              playbackId={playbackId}
              isLocked={isLocked}
              completeOnEnd={completeOnEnd}
            />
          ) : (
            <div className="flex aspect-video w-full items-center justify-center rounded-xl border bg-slate-50">
              <div className="space-y-2 text-center">
                <p className="text-sm font-medium text-slate-700">
                  Video not available
                </p>
                <p className="text-xs text-slate-500">
                  Mux playbackId is missing for this chapter.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Header row */}
        <div className="flex flex-col gap-3 border-t p-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">
              {chapter.title}
            </h2>
            <p className="text-sm text-slate-500">
              {purchase ? "Enrolled" : "Preview mode"}
            </p>
          </div>

          {purchase ? (
            <CourseProgressButton
              chapterId={params.chapterId}
              courseId={params.courseId}
              nextChapterId={nextChapter?.id}
              isCompleted={!!userProgress?.isCompleted}
            />
          ) : (
            <CourseEnrollButton courseId={params.courseId} price={course.price!} />
          )}
        </div>
      </div>

      {/* Description */}
      <div className="mt-6 rounded-2xl border bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-900">
          About this chapter
        </h3>
        <Separator className="my-3" />
        <Preview value={chapter.description ?? ""} />
      </div>

      {/* Attachments */}
      {!!attachments.length && (
        <div className="mt-6 rounded-2xl border bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900">Attachments</h3>
          <Separator className="my-3" />

          <div className="space-y-2">
            {attachments.map((attachment) => (
              <a
                key={attachment.id}
                href={attachment.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border bg-slate-50 p-3 text-slate-700 transition hover:bg-white hover:shadow-sm"
              >
                <div className="rounded-lg bg-sky-100 p-2 text-sky-700">
                  <File className="h-4 w-4" />
                </div>
                <p className="line-clamp-1 text-sm font-medium">
                  {attachment.name}
                </p>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChapterIdPage;
