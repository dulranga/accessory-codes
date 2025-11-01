import { useState } from "react";
import { CalendarContext } from "./calendar-context";
import { CalendarEvent, Mode } from "./calendar-types";

export default function CalendarProvider({
    events,
    mode,
    setMode,
    date,
    setDate,
    calendarIconIsToday = true,
    children,
}: {
    events: CalendarEvent[];
    mode: Mode;
    setMode: (mode: Mode) => void;
    date: Date;
    setDate: (date: Date) => void;
    calendarIconIsToday: boolean;
    children: React.ReactNode;
}) {
    const [newEventDialogOpen, setNewEventDialogOpen] = useState(false);
    const [manageEventDialogOpen, setManageEventDialogOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

    return (
        <CalendarContext.Provider
            value={{
                events,
                mode,
                setMode,
                date,
                setDate,
                calendarIconIsToday,
                newEventDialogOpen,
                setNewEventDialogOpen,
                manageEventDialogOpen,
                setManageEventDialogOpen,
                selectedEvent,
                setSelectedEvent,
            }}
        >
            {children}
        </CalendarContext.Provider>
    );
}
