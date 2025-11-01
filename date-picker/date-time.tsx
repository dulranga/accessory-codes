"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PopoverTrigger } from "@radix-ui/react-popover";
import { format } from "date-fns";
import { CalendarIcon, ClockIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { FC } from "react";
import { Separator } from "../ui/separator";

interface DateTimePickerProps {
    value: Date;
    onChange: (date: Date) => void;
    timeSlots: {
        time: string;
        available: boolean;
    }[];
}

const today = new Date();

const DateTimePicker: FC<DateTimePickerProps> = ({ value: dateTime, onChange, timeSlots }) => {
    // Helper to get time string from date in 12-hour format
    const getTimeString = (date: Date) =>
        date instanceof Date && !isNaN(date.getTime()) ? format(date, "hh:mm a") : "";

    // Helper to set time on date
    const setTimeOnDate = (date: Date, time: string) => {
        const [hours = 0, minutes = 0] = time.split(":").map(Number);
        const newDate = new Date(date);
        newDate.setHours(hours, minutes, 0, 0);
        return newDate;
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <div className="relative">
                    <Button
                        type="button"
                        variant="outline"
                        className="rounded-xl text-base md:h-16 lg:px-10!"
                        size={"lg"}
                    >
                        <CalendarIcon className="md:mr-2" />
                        {dateTime instanceof Date && !isNaN(dateTime.getTime()) ? (
                            format(dateTime, "PPP")
                        ) : (
                            <span>Pick a date</span>
                        )}
                        <Separator className="md:mx-2" orientation="vertical" />
                        <ClockIcon className="md:mr-1" />
                        {dateTime instanceof Date && !isNaN(dateTime.getTime()) ? (
                            getTimeString(dateTime)
                        ) : (
                            <span>Pick time</span>
                        )}
                    </Button>
                </div>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <div className="flex max-sm:flex-col">
                    <Calendar
                        mode="single"
                        selected={dateTime}
                        onSelect={(newDate) => {
                            if (newDate) {
                                // preserve time if valid, else default to 10:00 AM
                                let timeStr = "10:00";
                                if (dateTime instanceof Date && !isNaN(dateTime.getTime())) {
                                    timeStr = format(dateTime, "HH:mm");
                                }
                                onChange(setTimeOnDate(newDate, timeStr));
                            }
                        }}
                        className="p-2 sm:pe-5"
                        disabled={[{ before: today }]}
                    />
                    <div className="relative w-full max-sm:h-48 sm:w-40">
                        <div className="absolute inset-0 py-4 max-sm:border-t">
                            <ScrollArea className="h-full sm:border-s">
                                <div className="space-y-3">
                                    <div className="flex h-5 shrink-0 items-center px-5">
                                        <p className="text-sm font-medium">
                                            {dateTime instanceof Date && !isNaN(dateTime.getTime())
                                                ? format(dateTime, "hh:mm a")
                                                : "Pick a time"}
                                        </p>
                                    </div>
                                    <div className="grid gap-1.5 px-5 max-sm:grid-cols-2">
                                        {timeSlots?.map(({ time: timeSlot, available }) => (
                                            <Button
                                                key={timeSlot}
                                                variant={
                                                    getTimeString(dateTime) === timeSlot
                                                        ? "default"
                                                        : "outline"
                                                }
                                                size="sm"
                                                className={cn("w-full", {
                                                    "line-through": !available,
                                                })}
                                                type="button"
                                                onClick={() =>
                                                    onChange(setTimeOnDate(dateTime, timeSlot))
                                                }
                                                disabled={!available}
                                            >
                                                {timeSlot}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            </ScrollArea>
                        </div>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default DateTimePicker;
