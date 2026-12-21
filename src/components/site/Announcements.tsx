import { Info } from "lucide-react";
import { useEffect, useState } from "react";

import { getVisibleAnnouncements, type Announcement } from "@/lib/announcements";
import { announcements } from "@/lib/content";
import { cn } from "@/lib/utils";

// Visibility depends on the current time, so it is worked out in the browser after load.
function useVisibleAnnouncements(): Announcement[] {
  const [visible, setVisible] = useState<Announcement[]>([]);
  useEffect(() => {
    const update = () => setVisible(getVisibleAnnouncements(announcements, new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return visible;
}

/** variant "bar": strip above the header. variant "card": boxed notice inside a page. */
export function Announcements({ variant = "bar" }: { variant?: "bar" | "card" }) {
  const visible = useVisibleAnnouncements();
  if (visible.length === 0) return null;

  return (
    <aside
      aria-label="Avisos"
      className={cn(
        "bg-highlight text-highlight-foreground",
        variant === "card" && "rounded-md",
      )}
    >
      <ul className={cn(variant === "bar" ? "container-page py-2.5" : "p-5", "grid gap-2")}>
        {visible.map((item) => (
          <li key={item.id} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 text-sm">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <p>
              <strong className="font-extrabold">{item.title}.</strong> {item.message}
            </p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
