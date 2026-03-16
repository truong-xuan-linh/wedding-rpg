"use client";

import { useSearchParams } from "next/navigation";
import QuestTaskBanner from "@/components/QuestTaskBanner";

export default function PageContent() {
  const searchParams = useSearchParams();
  const guestName = searchParams.get("to") || undefined;

  return <QuestTaskBanner guestName={guestName} />;
}
