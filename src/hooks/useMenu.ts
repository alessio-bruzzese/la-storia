import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { pizza_C, pizza_B, spe_tom, spe_crem, month, drink, pizze_fritte, dessert } from '../data/menuData';

export interface MenuItem {
    id?: string;
    name: string;
    ingredients: string;
    price: string;
    isVegetarian?: boolean;
    isPopular?: boolean;
    imageUrl?: string;
    category: string;
}

export const useMenu = () => {
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchMenu = async () => {
        setLoading(true);
        try {
            const q = query(collection(db, 'menu'));
            const querySnapshot = await getDocs(q);

            if (querySnapshot.empty) {
                // Initial migration if DB is empty
                const allItems: MenuItem[] = [
                    ...pizza_C.map(item => ({ ...item, category: 'Classiques' })),
                    ...pizza_B.map(item => ({ ...item, category: 'Pizzas by Flo' })),
                    ...spe_tom.map(item => ({ ...item, category: 'Spécialités Tomate' })),
                    ...spe_crem.map(item => ({ ...item, category: 'Spécialités Crème' })),
                    ...month.map(item => ({ ...item, category: 'Pizza du Mois' })),
                    ...drink.map(item => ({ ...item, category: 'Boissons' })),
                    ...pizze_fritte.map(item => ({ ...item, category: 'Pizzas Frites' })),
                    ...dessert.map(item => ({ ...item, category: 'Desserts' })),
                ];

                // We don't auto-migrate to avoid spamming writes on every load if something fails.
                // But for this simple app, we can just return the static data if DB is empty
                // or provide a function to migrate.
                // For now, let's just return static data but marked as such?
                // Actually, let's just use the static data as initial state if DB is empty
                // AND provide a way to seed the DB.
                setMenuItems(allItems);
            } else {
                const items: MenuItem[] = [];
                querySnapshot.forEach((doc) => {
                    items.push({ id: doc.id, ...doc.data() } as MenuItem);
                });
                setMenuItems(items);
            }
        } catch (error) {
            console.error("Error fetching menu:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMenu();
    }, []);

    const addMenuItem = async (item: MenuItem) => {
        try {
            const docRef = await addDoc(collection(db, 'menu'), item);
            setMenuItems([...menuItems, { ...item, id: docRef.id }]);
            return docRef.id;
        } catch (error) {
            console.error("Error adding item:", error);
            throw error;
        }
    };

    const updateMenuItem = async (id: string, item: Partial<MenuItem>) => {
        try {
            const itemRef = doc(db, 'menu', id);
            await updateDoc(itemRef, item);
            setMenuItems(menuItems.map(i => i.id === id ? { ...i, ...item } : i));
        } catch (error) {
            console.error("Error updating item:", error);
            throw error;
        }
    };

    const deleteMenuItem = async (id: string) => {
        try {
            await deleteDoc(doc(db, 'menu', id));
            setMenuItems(menuItems.filter(i => i.id !== id));
        } catch (error) {
            console.error("Error deleting item:", error);
            throw error;
        }
    };

    // Helper to seed DB
    const seedDatabase = async () => {
        setLoading(true);
        try {
            // 1. Clear existing items
            const q = query(collection(db, 'menu'));
            const snapshot = await getDocs(q);
            const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
            await Promise.all(deletePromises);

            // 2. Add new items
            const allItems: MenuItem[] = [
                ...pizza_C.map(item => ({ ...item, category: 'Classiques' })),
                ...pizza_B.map(item => ({ ...item, category: 'Pizzas by Flo' })),
                ...spe_tom.map(item => ({ ...item, category: 'Spécialités Tomate' })),
                ...spe_crem.map(item => ({ ...item, category: 'Spécialités Crème' })),
                ...month.map(item => ({ ...item, category: 'Pizza du Mois' })),
                ...drink.map(item => ({ ...item, category: 'Boissons' })),
                ...pizze_fritte.map(item => ({ ...item, category: 'Pizzas Frites' })),
                ...dessert.map(item => ({ ...item, category: 'Desserts' })),
            ];

            for (const item of allItems) {
                await addDoc(collection(db, 'menu'), item);
            }
            await fetchMenu();
        } catch (error) {
            console.error("Error seeding database:", error);
        } finally {
            setLoading(false);
        }
    };

    return { menuItems, loading, addMenuItem, updateMenuItem, deleteMenuItem, seedDatabase };
};
