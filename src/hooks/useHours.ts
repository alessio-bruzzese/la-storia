import { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface DaySchedule {
    time: string;
    isOpen: boolean;
}

export interface Hours {
    monday: DaySchedule;
    tuesday: DaySchedule;
    wednesday: DaySchedule;
    thursday: DaySchedule;
    friday: DaySchedule;
    saturday: DaySchedule;
    sunday: DaySchedule;
}

const defaultHours: Hours = {
    monday: { time: "11h30-14h30, 17h30-22h", isOpen: true },
    tuesday: { time: "11h30-14h30, 17h30-22h", isOpen: true },
    wednesday: { time: "11h30-14h30, 17h30-22h", isOpen: true },
    thursday: { time: "11h30-14h30, 17h30-22h", isOpen: true },
    friday: { time: "11h30-14h30, 17h30-22h30", isOpen: true },
    saturday: { time: "11h30-14h30, 17h30-22h30", isOpen: true },
    sunday: { time: "17h30-22h", isOpen: true }
};

export const useHours = () => {
    const [hours, setHours] = useState<Hours>(defaultHours);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const hoursRef = doc(db, 'settings', 'hours');
        const unsubscribe = onSnapshot(hoursRef, (docSnap) => {
            if (docSnap.exists()) {
                // Check if the data is in the new format, if not, use default (or we could try to migrate)
                const data = docSnap.data();
                if (data.monday && typeof data.monday === 'object') {
                    setHours(data as Hours);
                } else {
                    // Fallback or migration logic could go here if we wanted to be fancy
                    // For now, if the structure doesn't match, we might just stick with defaults 
                    // or let the user overwrite it in the admin panel.
                    console.warn("Hours data format mismatch, using defaults or partial data");
                }
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const updateHours = async (newHours: Hours) => {
        try {
            await setDoc(doc(db, 'settings', 'hours'), newHours);
        } catch (error) {
            console.error("Error updating hours:", error);
            throw error;
        }
    };

    return { hours, loading, updateHours };
};
