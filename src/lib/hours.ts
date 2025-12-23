import { Hours } from '../hooks/useHours';

export const daysConfig = [
    { key: 'monday', label: 'Lundi', shortLabel: 'Lun' },
    { key: 'tuesday', label: 'Mardi', shortLabel: 'Mar' },
    { key: 'wednesday', label: 'Mercredi', shortLabel: 'Mer' },
    { key: 'thursday', label: 'Jeudi', shortLabel: 'Jeu' },
    { key: 'friday', label: 'Vendredi', shortLabel: 'Ven' },
    { key: 'saturday', label: 'Samedi', shortLabel: 'Sam' },
    { key: 'sunday', label: 'Dimanche', shortLabel: 'Dim' },
] as const;

export interface HoursGroup {
    startDay: string;
    endDay: string;
    time: string;
    isOpen: boolean;
}

export const groupHours = (hours: Hours): HoursGroup[] => {
    const groups: HoursGroup[] = [];
    if (!hours) return groups;

    let currentGroup: {
        start: typeof daysConfig[number];
        end: typeof daysConfig[number];
        schedule: { time: string; isOpen: boolean };
    } | null = null;

    daysConfig.forEach((day) => {
        // @ts-ignore - we know the key exists on hours
        const schedule = hours[day.key];

        if (!currentGroup) {
            currentGroup = { start: day, end: day, schedule };
        } else {
            if (schedule.isOpen === currentGroup.schedule.isOpen && schedule.time === currentGroup.schedule.time) {
                currentGroup.end = day;
            } else {
                groups.push({
                    startDay: currentGroup.start.label,
                    endDay: currentGroup.end.label,
                    time: currentGroup.schedule.time,
                    isOpen: currentGroup.schedule.isOpen
                });
                currentGroup = { start: day, end: day, schedule };
            }
        }
    });

    if (currentGroup) {
        groups.push({
            // @ts-ignore
            startDay: currentGroup.start.label,
            // @ts-ignore
            endDay: currentGroup.end.label,
            // @ts-ignore
            time: currentGroup.schedule.time,
            // @ts-ignore
            isOpen: currentGroup.schedule.isOpen
        });
    }

    return groups;
};

export const groupHoursShort = (hours: Hours): HoursGroup[] => {
    const groups: HoursGroup[] = [];
    if (!hours) return groups;

    let currentGroup: {
        start: typeof daysConfig[number];
        end: typeof daysConfig[number];
        schedule: { time: string; isOpen: boolean };
    } | null = null;

    daysConfig.forEach((day) => {
        // @ts-ignore
        const schedule = hours[day.key];

        if (!currentGroup) {
            currentGroup = { start: day, end: day, schedule };
        } else {
            if (schedule.isOpen === currentGroup.schedule.isOpen && schedule.time === currentGroup.schedule.time) {
                currentGroup.end = day;
            } else {
                groups.push({
                    startDay: currentGroup.start.shortLabel,
                    endDay: currentGroup.end.shortLabel,
                    time: currentGroup.schedule.time,
                    isOpen: currentGroup.schedule.isOpen
                });
                currentGroup = { start: day, end: day, schedule };
            }
        }
    });

    if (currentGroup) {
        groups.push({
            // @ts-ignore
            startDay: currentGroup.start.shortLabel,
            // @ts-ignore
            endDay: currentGroup.end.shortLabel,
            // @ts-ignore
            time: currentGroup.schedule.time,
            // @ts-ignore
            isOpen: currentGroup.schedule.isOpen
        });
    }

    return groups;
};
