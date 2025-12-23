import { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface Category {
    id: string;
    label: string;
    order: number;
}

const defaultCategories: Category[] = [
    { id: 'Classiques', label: 'Pizze Classiques', order: 0 },
    { id: 'Pizzas by Flo', label: 'Pizze By Flo', order: 1 },
    { id: 'Spécialités Tomate', label: 'Spécialités Tomates', order: 2 },
    { id: 'Spécialités Crème', label: 'Spécialités Crême', order: 3 },
    { id: 'Pizza du Mois', label: 'Pizze du Mois', order: 4 },
    { id: 'Pizzas Frites', label: 'Pizze Fritte', order: 5 },
    { id: 'Desserts', label: 'Desserts', order: 6 },
    { id: 'Boissons', label: 'Boissons', order: 7 },
];

export const useCategories = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const categoriesRef = doc(db, 'settings', 'categories');

        // Check if categories exist, if not seed them
        getDoc(categoriesRef).then((docSnap) => {
            if (!docSnap.exists()) {
                setDoc(categoriesRef, { list: defaultCategories });
            }
        });

        const unsubscribe = onSnapshot(categoriesRef, (docSnap) => {
            if (docSnap.exists()) {
                const data = docSnap.data();
                if (data.list) {
                    setCategories(data.list.sort((a: Category, b: Category) => a.order - b.order));
                }
            } else {
                setCategories(defaultCategories);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const updateCategories = async (newCategories: Category[]) => {
        try {
            await setDoc(doc(db, 'settings', 'categories'), { list: newCategories });
        } catch (error) {
            console.error("Error updating categories:", error);
            throw error;
        }
    };

    const addCategory = async (label: string) => {
        const newCategory: Category = {
            id: label, // Simple ID generation for now, could be improved
            label: label,
            order: categories.length
        };
        await updateCategories([...categories, newCategory]);
    };

    const deleteCategory = async (id: string) => {
        await updateCategories(categories.filter(c => c.id !== id));
    };

    return { categories, loading, updateCategories, addCategory, deleteCategory };
};
