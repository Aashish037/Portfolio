"use client";

import { useEffect, useState } from "react";

const kolkataTime = () =>
  new Date().toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
  });

/** Kolkata time. Filled in after mount so server and client markup match. */
export function Clock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const tick = () => setTime(kolkataTime());
    tick();
    const timer = setInterval(tick, 20_000);
    return () => clearInterval(timer);
  }, []);

  return <span>{time}</span>;
}
