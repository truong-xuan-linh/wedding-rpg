"use client";

import dynamic from "next/dynamic";

const MusicPlayer = dynamic(() => import("@/components/MusicPlayer"), {
  ssr: false,
});

const FloatingElements = dynamic(
  () => import("@/components/FloatingElements"),
  { ssr: false }
);

export default function ClientSections() {
  return (
    <>
      <FloatingElements />
      <MusicPlayer />
    </>
  );
}
