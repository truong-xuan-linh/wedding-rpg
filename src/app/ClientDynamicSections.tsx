"use client";

import dynamic from "next/dynamic";

const PhotoAlbum = dynamic(() => import("@/components/PhotoAlbum"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        padding: "80px 20px",
        textAlign: "center",
        fontFamily: "'Press Start 2P', monospace",
        color: "#FFD700",
        fontSize: "10px",
        background: "#0D0D1A",
      }}
    >
      ⏳ Loading Gallery...
    </div>
  ),
});

const GuestBook = dynamic(() => import("@/components/GuestBook"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        padding: "80px 20px",
        textAlign: "center",
        fontFamily: "'Press Start 2P', monospace",
        color: "#FFD700",
        fontSize: "10px",
        background: "#0D0D1A",
      }}
    >
      ⏳ Loading Guest Book...
    </div>
  ),
});

const MiniGame = dynamic(() => import("@/components/MiniGame"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        padding: "80px 20px",
        textAlign: "center",
        fontFamily: "'Press Start 2P', monospace",
        color: "#FFD700",
        fontSize: "10px",
        background: "#0D0D1A",
      }}
    >
      ⏳ Loading Mini Game...
    </div>
  ),
});

export default function ClientDynamicSections() {
  return (
    <>
      <PhotoAlbum />
      <GuestBook />
      <MiniGame />
    </>
  );
}
