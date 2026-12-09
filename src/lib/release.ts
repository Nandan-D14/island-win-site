"use client";

import { useEffect, useState } from "react";

export interface ReleaseManifest {
  version: string;
  url: string;
  sha256: string;
  size_mb: number;
  releasedAt: string;
  notes: string;
}

export const DEFAULT_RELEASE: ReleaseManifest = {
  version: "1.5.4",
  url: "/downloads/Island-v1.5.4-Windows-x64.zip",
  sha256: "",
  size_mb: 8.89,
  releasedAt: "2026-12-08",
  notes:
    "Transparent Screen Canvas, Liquid Glass toolbar, Gemini Decision 1 smart triage & visual watching, and dynamic Antigravity Cloud Agent.",
};

export function useReleaseManifest() {
  const [release, setRelease] = useState<ReleaseManifest>(DEFAULT_RELEASE);

  useEffect(() => {
    fetch(`/latest.json?t=${Date.now()}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.version) {
          setRelease((prev) => ({ ...prev, ...data }));
        }
      })
      .catch(() => {});
  }, []);

  return release;
}
