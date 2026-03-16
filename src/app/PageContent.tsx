"use client";

import { useSearchParams } from "next/navigation";
import QuestTaskBanner from "@/components/QuestTaskBanner";
import WeddingInvitationCard from "@/components/WeddingInvitationCard";

export default function PageContent() {
  const searchParams = useSearchParams();
  const rawGuest = searchParams.get("guest");
  const guestName = rawGuest || "You";

  return (
    <>
      <WeddingInvitationCard guestName={guestName} />
      <QuestTaskBanner guestName={rawGuest || undefined} />
    </>
  );
}
