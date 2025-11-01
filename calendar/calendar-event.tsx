import { useCalendarContext } from "@/components/calendar/calendar-context";
import { CalendarEvent as CalendarEventType } from "@/components/calendar/calendar-types";
import { cn } from "@/lib/utils";
import { format, isSameDay } from "date-fns";
import Link from "next/link";

interface EventPosition {
    left: string;
    width: string;
    top: string;
    height: string;
}

function getOverlappingEvents(
    currentEvent: CalendarEventType,
    events: CalendarEventType[]
): CalendarEventType[] {
    return events.filter((event) => {
        if (event.id === currentEvent.id) return false;
        return (
            currentEvent.start < event.end &&
            currentEvent.end > event.start &&
            isSameDay(currentEvent.start, event.start)
        );
    });
}

function calculateEventPosition(
    event: CalendarEventType,
    allEvents: CalendarEventType[]
): EventPosition {
    const overlappingEvents = getOverlappingEvents(event, allEvents);
    const group = [event, ...overlappingEvents].sort(
        (a, b) => a.start.getTime() - b.start.getTime()
    );
    const position = group.indexOf(event);
    const width = `${100 / (overlappingEvents.length + 1)}%`;
    const left = `${(position * 100) / (overlappingEvents.length + 1)}%`;

    const startHour = event.start.getHours();
    const startMinutes = event.start.getMinutes();

    let endHour = event.end.getHours();
    let endMinutes = event.end.getMinutes();

    if (!isSameDay(event.start, event.end)) {
        endHour = 23;
        endMinutes = 59;
    }

    const topPosition = startHour * 128 + (startMinutes / 60) * 128;
    const duration = endHour * 60 + endMinutes - (startHour * 60 + startMinutes);
    const height = (duration / 60) * 128;

    return {
        left,
        width,
        top: `${topPosition}px`,
        height: `${height}px`,
    };
}

export default function CalendarEvent({
    event,
    month = false,
    className,
}: {
    event: CalendarEventType;
    month?: boolean;
    className?: string;
}) {
    const { events } = useCalendarContext();
    const style = month ? {} : calculateEventPosition(event, events);

    const isPaid = event.data?.paidStatus === "paid";
    const isCleaned = event.data?.cleanedStatus === "done";

    return (
        <Link
            href={`/dashboard/appointments/${event.id}`}
            className="contents"
            onClick={(e) => {
                e.stopPropagation();
            }}
        >
            <div
                className={cn(
                    `px-3 py-1.5 rounded-md truncate cursor-pointer transition-all duration-300 border`,
                    !month && "absolute",
                    month && "hidden md:block",
                    isCleaned
                        ? "border-green-500 bg-green-500/10  hover:bg-green-500/20 text-primary line-through decoration-green-700"
                        : `bg-${event.color}-500/10 hover:bg-${event.color}-500/20 border-${event.color}-500 text-${event.color}-500`,
                    { "opacity-50 saturate-0 brightness-75 border-dashed": !isPaid },
                    className
                )}
                style={style}
            >
                <div
                    className={cn(
                        `flex flex-col w-full `,
                        month && "flex-row items-center justify-between"
                    )}
                >
                    <p className={cn("font-bold truncate capitalize", month && "text-xs")}>
                        {event.title.replaceAll("_", " ")}
                    </p>
                    <p className={cn("text-sm", month && "text-xs")}>
                        <span>{format(event.start, "h:mm a")}</span>
                        <span className={cn("mx-1", month && "hidden")}>-</span>
                        <span className={cn(month && "hidden")}>{format(event.end, "h:mm a")}</span>
                    </p>
                </div>
            </div>
        </Link>
    );
}
