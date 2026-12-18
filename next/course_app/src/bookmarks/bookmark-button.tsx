"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

type Props = { courseId: number; bookmarked: boolean };

// Sends PUT /api/bookmarks/{courseId} and re-renders the server data on success.
export function BookmarkButton({ courseId, bookmarked }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    setError(null);
    try {
      const response = await fetch(`/api/bookmarks/${courseId}`, {
        method: "PUT",
      });
      if (!response.ok) {
        setError("Merken fehlgeschlagen");
        return;
      }
      startTransition(() => router.refresh());
    } catch {
      setError("Server nicht erreichbar");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={save}
        disabled={bookmarked || saving || isPending}
      >
        {bookmarked ? "Gemerkt" : "Merken"}
      </button>
      {error && <span role="alert"> {error}</span>}
    </>
  );
}
