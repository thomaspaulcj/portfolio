"use client";

import { useSyncExternalStore } from "react";
import { clockTime } from "../lib/time.mjs";

const subscribe = (notify) => {
  const timer = setInterval(notify, 15000);
  return () => clearInterval(timer);
};
const kochiNow = () => clockTime(new Date());
const placeholder = () => "--:--";

export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, kochiNow, placeholder);
  return <span>{time} IST</span>;
}
