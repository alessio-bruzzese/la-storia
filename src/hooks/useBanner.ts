import { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface BannerSettings {
    message: string;
    isVisible: boolean;
    type: 'info' | 'warning' | 'error';
}

const defaultBanner: BannerSettings = {
    message: "",
    isVisible: false,
    type: 'info'
};

export const useBanner = () => {
    const [banner, setBanner] = useState<BannerSettings>(defaultBanner);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const bannerRef = doc(db, 'settings', 'banner');
        const unsubscribe = onSnapshot(bannerRef, (docSnap) => {
            if (docSnap.exists()) {
                setBanner(docSnap.data() as BannerSettings);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const updateBanner = async (newBanner: BannerSettings) => {
        try {
            await setDoc(doc(db, 'settings', 'banner'), newBanner);
        } catch (error) {
            console.error("Error updating banner:", error);
            throw error;
        }
    };

    return { banner, loading, updateBanner };
};
