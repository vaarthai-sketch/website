import React from "react";
import { AloneThisChristmasView } from "@/components/AloneThisChristmasView";
import { JsonLd } from "@/components/JsonLd";
import { getEventsData } from "@/data/events";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  locale: "ta",
  path: "/alone-this-christmas",
  title: "இந்தக் கிறிஸ்துமஸில் தனிமையாக உணர்கிறீர்களா? | பிரிஸ்பேன் தமிழ் கிறிஸ்துமஸ் ஆராதனை",
  description:
    "இந்தக் கிறிஸ்துமஸைத் தனியாகக் கொண்டாடப் போகிறீர்களா? டிசம்பர் 25 அன்று பிரிஸ்பேன் ஸ்பிரிங்ஃபீல்டில் நடைபெறும் தமிழ் கிறிஸ்துமஸ் ஆராதனைக்கு வாருங்கள். உங்களுக்காக ஒரு குடும்பம் காத்திருக்கிறது!",
  image: "/alone-this-christmas-og.jpg",
});

export default function AloneThisChristmasPage() {
  const christmasEvent = getEventsData().find(
    (e) => e.id === "christmas-service-2026"
  );

  return (
    <>
      {christmasEvent && <JsonLd type="event" data={christmasEvent} />}
      <AloneThisChristmasView isEn={false} />
    </>
  );
}
