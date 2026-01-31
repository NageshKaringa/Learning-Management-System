"use client";

import axios from "axios";
import MuxPlayer from "@mux/mux-player-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Loader2, Lock, TriangleAlert, RefreshCw } from "lucide-react";

import { cn } from "@/lib/utils";
import { useConfettiStore } from "@/hooks/use-confetti-store";

interface VideoPlayerProps {
  playbackId: string;
  chapterId: string;
  title: string;
  courseId: string;
  nextChapterId?: string;
  isLocked: boolean;
  completeOnEnd: boolean;
}

export const VideoPlayer = ({
  playbackId,
  courseId,
  chapterId,
  title,
  nextChapterId,
  isLocked,
  completeOnEnd,
}: VideoPlayerProps) => {
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isStuckLoading, setIsStuckLoading] = useState(false);

  const router = useRouter();
  const confetti = useConfettiStore();

  // If playbackId changes (route change), reset states
  useEffect(() => {
    setIsReady(false);
    setHasError(false);
    setIsStuckLoading(false);
  }, [playbackId]);

  // If it never becomes ready, stop spinning forever (UX)
  useEffect(() => {
    if (isLocked) return;
    if (isReady || hasError) return;

    const t = setTimeout(() => {
      setIsStuckLoading(true);
    }, 8000);

    return () => clearTimeout(t);
  }, [isLocked, isReady, hasError]);

  const onEnd = async () => {
    try {
      if (completeOnEnd) {
        await axios.put(
          `/api/courses/${courseId}/chapters/${chapterId}/progress`,
          { isCompleted: true }
        );
      }

      if (!nextChapterId) confetti.onOpen();

      toast.success("Progress updated");
      router.refresh();

      if (nextChapterId) {
        router.push(`/courses/${courseId}/chapters/${nextChapterId}`);
      }
    } catch {
      toast.error("Could not update progress");
    }
  };

  const showLoader = !isLocked && !isReady && !hasError && !isStuckLoading;
  const showInlineError = !isLocked && (hasError || isStuckLoading);

  const handleRetry = () => {
    // simplest retry: refresh route so server components refetch + player remounts
    router.refresh();
    setIsReady(false);
    setHasError(false);
    setIsStuckLoading(false);
  };

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl border bg-slate-900">
      {showLoader && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-white/80" />
        </div>
      )}

      {isLocked && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-y-2 text-white/90">
          <Lock className="h-8 w-8" />
          <p className="text-sm">This chapter is locked</p>
        </div>
      )}

      {showInlineError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-white/90">
          <TriangleAlert className="h-8 w-8" />
          <div className="space-y-1">
            <p className="text-sm font-semibold">Video couldn’t load</p>
            <p className="text-xs text-white/70">
              This can happen if the playbackId is missing/invalid, the network
              blocks Mux, or the video is still processing.
            </p>
          </div>

          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium hover:bg-white/15 transition"
            type="button"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </button>
        </div>
      )}

      {!isLocked && !showInlineError && (
        <MuxPlayer
          title={title}
          className={cn("h-full w-full", !isReady && "invisible")}
          onCanPlay={() => setIsReady(true)}
          onEnded={onEnd}
          onError={() => setHasError(true)}
          // autoPlay can be blocked; this is fine, but don’t rely on it for readiness
          autoPlay
          playbackId={playbackId}
        />
      )}
    </div>
  );
};
