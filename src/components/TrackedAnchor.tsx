"use client";

import React from "react";
import {
  trackSecondaryEvent,
  type SecondaryEngagementEvent,
  type AnalyticsEventParams,
} from "@/lib/analytics";

interface TrackedAnchorProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: SecondaryEngagementEvent;
  eventParams?: AnalyticsEventParams;
}

/**
 * Thin client wrapper for external/tel links rendered inside Server Components
 * so secondary GA4 engagement events fire cleanly without converting entire pages to Client Components.
 */
export const TrackedAnchor: React.FC<TrackedAnchorProps> = ({
  eventName,
  eventParams,
  onClick,
  children,
  ...rest
}) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackSecondaryEvent(eventName, eventParams);
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <a {...rest} onClick={handleClick}>
      {children}
    </a>
  );
};
