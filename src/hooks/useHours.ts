import { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface Hours {
    week: string;
    weekend: string;
    sunday: string;
}

const defaultHours: Hours = {
    week: "11h30-14h30, 17h30-22h",
    weekend: "11h30-14h30, 17h30-22h30",
    sunday: "17h30-22h"
};

export const useHours = () => {
    const [hours, setHours] = useState<Hours>(defaultHours);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const hoursRef = doc(db, 'settings', 'hours');
        const unsubscribe = onSnapshot(hoursRef, (docSnap) => {
            if (docSnap.exists()) {
                setHours(docSnap.data() as Hours);
            } else {
                // If no doc exists, we can create it with defaults or just use defaults
                // Let's just use defaults in state, but maybe we should save them to DB?
                // For now, just keep default state.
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
