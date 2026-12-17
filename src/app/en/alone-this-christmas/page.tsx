import React from "react";
import { AloneThisChristmasView } from "@/components/AloneThisChristmasView";
import { JsonLd } from "@/components/JsonLd";
import { getEventsData } from "@/data/events";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  locale: "en",
  path: "/alone-this-christmas",
  title: "Alone This Christmas? Join Us in Brisbane | Vaarthai",
  description:
    "Spending Christmas alone in Brisbane? Join Vaarthai's Tamil Christmas service in Springfield on 25 December. Discover Immanuel and a community that cares.",
  image: "/alone-this-christmas-og.jpg",
});

export default function EnglishAloneThisChristmasPage() {
  const christmasEvent = getEventsData().find(
    (e) => e.id === "christmas-service-2026"
  );

  return (
    <>
      {christmasEvent && <JsonLd type="event" data={christmasEvent} />}
      <AloneThisChristmasView isEn={true} />
    </>
  );
}
