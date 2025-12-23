import React, { useState, useEffect } from 'react';
import { useMenu, MenuItem } from '../hooks/useMenu';
import { useHours, Hours } from '../hooks/useHours';
import { useBanner, BannerSettings } from '../hooks/useBanner';
import { useCategories } from '../hooks/useCategories';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Save, Loader2, Clock, ChevronDown, ChevronUp, AlertCircle, List } from 'lucide-react';



const AdminDashboard = () => {
    const { user, loading: authLoading } = useAuth();
    const { menuItems, loading: menuLoading, addMenuItem, updateMenuItem, deleteMenuItem, seedDatabase } = useMenu();
    const { hours, updateHours } = useHours();
    const { banner, updateBanner } = useBanner();
    const { categories, addCategory, deleteCategory } = useCategories();

    const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
    const [isAdding, setIsAdding] = useState(false);
    const [newItem, setNewItem] = useState<MenuItem>({
        name: '',
        ingredients: '',
        price: '',
        category: 'Classiques',
        isVegetarian: false,
        isPopular: false
    });

    const [editingHours, setEditingHours] = useState<Hours | null>(null);
    const [editingBanner, setEditingBanner] = useState<BannerSettings | null>(null);
    const [activeTab, setActiveTab] = useState<'menu' | 'hours' | 'banner' | 'categories'>('menu');
    const [newCategory, setNewCategory] = useState('');
    const [notification, setNotification] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

    const showNotification = (message: string) => {
        setNotification({ message, visible: true });
        setTimeout(() => {
            setNotification(prev => ({ ...prev, visible: false }));
        }, 3000);
    };

    useEffect(() => {
        if (hours) {
            setEditingHours(hours);
        }
    }, [hours]);

    useEffect(() => {
        if (banner) {
            setEditingBanner(banner);
        }
    }, [banner]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (authLoading) return <div className="flex justify-center items-center h-screen"><Loader2 className="animate-spin" /></div>;
    if (!user) return <Navigate to="/" />;

    const handleAddItem = async (e: React.FormEvent) => {
        e.preventDefault();
        await addMenuItem(newItem);
        setIsAdding(false);
        setNewItem({ name: '', ingredients: '', price: '', category: 'Classiques', isVegetarian: false, isPopular: false });
        showNotification('Élément ajouté avec succès !');
    };

    const handleUpdateItem = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editingItem && editingItem.id) {
            await updateMenuItem(editingItem.id, editingItem);
            setEditingItem(null);
            showNotification('Élément mis à jour avec succès !');
        }
    };

    const handleDeleteItem = async (id: string) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) {
            await deleteMenuItem(id);
            showNotification('Élément supprimé avec succès !');
        }
    };

    const handleUpdateHours = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editingHours) {
            await updateHours(editingHours);
            showNotification('Horaires mis à jour avec succès !');
        }
    };

    const handleUpdateBanner = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editingBanner) {
            await updateBanner(editingBanner);
            showNotification('Bannière mise à jour avec succès !');
        }
    };

    const handleAddCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newCategory.trim()) {
            await addCategory(newCategory.trim());
            setNewCategory('');
            showNotification('Catégorie ajoutée avec succès !');
        }
    };

    const handleDeleteCategory = async (id: string) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
            await deleteCategory(id);
            showNotification('Catégorie supprimée avec succès !');
        }
    };

    const filteredItems = (category: string) => menuItems.filter(item => item.category === category);

    return (
        <div className="min-h-screen relative">
            <div className="absolute inset-0 z-0">
                <img
                    src="https://i.imgur.com/TlPp0Fy.jpeg"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 fixed"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 py-8 pt-28">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 bg-white/90 p-6 rounded-lg shadow-lg backdrop-blur-sm gap-4">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center md:text-left">Tableau de bord Admin</h1>
                    <div className="flex space-x-2">
                        <button
                            onClick={() => setActiveTab('menu')}
                            className={`px-4 py-2 rounded ${activeTab === 'menu' ? 'bg-red-600 text-white' : 'bg-gray-200'}`}
                        >
                            Menu
                        </button>
                        <button
                            onClick={() => setActiveTab('hours')}
                            className={`px-4 py-2 rounded ${activeTab === 'hours' ? 'bg-red-600 text-white' : 'bg-gray-200'}`}
                        >
                            Horaires
                        </button>
                        <button
                            onClick={() => setActiveTab('banner')}
                            className={`px-4 py-2 rounded ${activeTab === 'banner' ? 'bg-red-600 text-white' : 'bg-gray-200'}`}
                        >
                            Bannière
                        </button>
                        <button
                            onClick={() => setActiveTab('categories')}
                            className={`px-4 py-2 rounded ${activeTab === 'categories' ? 'bg-red-600 text-white' : 'bg-gray-200'}`}
                        >
                            Catégories
                        </button>
                    </div>
                </div>

                {activeTab === 'menu' ? (
                    <>
                        <div className="flex justify-end mb-6">
                            <button
                                onClick={() => {
                                    if (window.confirm('Attention : Cela va supprimer tous les éléments actuels et réinitialiser le menu avec les données par défaut. Continuer ?')) {
                                        seedDatabase();
                                    }
                                }}
                                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 mr-4"
                            >
                                Réinitialiser le menu (Correction doublons)
                            </button>
                            <button
                                onClick={() => setIsAdding(true)}
                                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center"
                            >
                                <Plus size={20} className="mr-2" /> Ajouter un élément
                            </button>
                        </div>

                        {isAdding && (
                            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                                <div className="bg-white rounded-lg p-6 w-full max-w-lg">
                                    <h2 className="text-xl font-bold mb-4">Ajouter un élément</h2>
                                    <form onSubmit={handleAddItem} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium">Nom</label>
                                            <input
                                                className="w-full border p-2 rounded"
                                                value={newItem.name}
                                                onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium">Ingrédients</label>
                                            <textarea
                                                className="w-full border p-2 rounded"
                                                value={newItem.ingredients}
                                                onChange={e => setNewItem({ ...newItem, ingredients: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium">Prix</label>
                                                <input
                                                    className="w-full border p-2 rounded"
                                                    value={newItem.price}
                                                    onChange={e => setNewItem({ ...newItem, price: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium">Catégorie</label>
                                                <select
                                                    className="w-full border p-2 rounded"
                                                    value={newItem.category}
                                                    onChange={e => setNewItem({ ...newItem, category: e.target.value })}
                                                >
                                                    {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.label}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                        <div className="flex space-x-4">
                                            <label className="flex items-center space-x-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={newItem.isVegetarian || false}
                                                    onChange={e => setNewItem({ ...newItem, isVegetarian: e.target.checked })}
                                                    className="rounded text-green-600 focus:ring-green-500"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Végétarien</span>
                                            </label>
                                            <label className="flex items-center space-x-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={newItem.isPopular || false}
                                                    onChange={e => setNewItem({ ...newItem, isPopular: e.target.checked })}
                                                    className="rounded text-yellow-500 focus:ring-yellow-400"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Populaire</span>
                                            </label>
                                        </div>
                                        <div className="flex justify-end space-x-2">
                                            <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 border rounded">Annuler</button>
                                            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Ajouter</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        {editingItem && (
                            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                                <div className="bg-white rounded-lg p-6 w-full max-w-lg">
                                    <h2 className="text-xl font-bold mb-4">Modifier l'élément</h2>
                                    <form onSubmit={handleUpdateItem} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium">Nom</label>
                                            <input
                                                className="w-full border p-2 rounded"
                                                value={editingItem.name}
                                                onChange={e => setEditingItem({ ...editingItem, name: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium">Ingrédients</label>
                                            <textarea
                                                className="w-full border p-2 rounded"
                                                value={editingItem.ingredients}
                                                onChange={e => setEditingItem({ ...editingItem, ingredients: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium">Prix</label>
                                                <input
                                                    className="w-full border p-2 rounded"
                                                    value={editingItem.price}
                                                    onChange={e => setEditingItem({ ...editingItem, price: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium">Catégorie</label>
                                                <select
                                                    className="w-full border p-2 rounded"
                                                    value={editingItem.category}
                                                    onChange={e => setEditingItem({ ...editingItem, category: e.target.value })}
                                                >
                                                    {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.label}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                        <div className="flex space-x-4">
                                            <label className="flex items-center space-x-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={editingItem.isVegetarian || false}
                                                    onChange={e => setEditingItem({ ...editingItem, isVegetarian: e.target.checked })}
                                                    className="rounded text-green-600 focus:ring-green-500"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Végétarien</span>
                                            </label>
                                            <label className="flex items-center space-x-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={editingItem.isPopular || false}
                                                    onChange={e => setEditingItem({ ...editingItem, isPopular: e.target.checked })}
                                                    className="rounded text-yellow-500 focus:ring-yellow-400"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Populaire</span>
                                            </label>
                                        </div>
                                        <div className="flex justify-end space-x-2">
                                            <button type="button" onClick={() => setEditingItem(null)} className="px-4 py-2 border rounded">Annuler</button>
                                            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Sauvegarder</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        <div className="space-y-4">
                            {categories.map(category => (
                                <CategorySection
                                    key={category.id}
                                    category={category.label}
                                    items={filteredItems(category.id)}
                                    onEdit={setEditingItem}
                                    onDelete={handleDeleteItem}
                                />
                            ))}
                        </div>
                    </>
                ) : activeTab === 'hours' ? (
                    <div className="bg-white/95 p-4 md:p-6 rounded-lg shadow-md max-w-2xl mx-auto backdrop-blur-sm">
                        <div className="flex items-center mb-6">
                            <Clock className="text-red-600 mr-3" size={24} />
                            <h2 className="text-2xl font-bold">Modifier les Horaires</h2>
                        </div>

                        {editingHours && (
                            <form onSubmit={handleUpdateHours} className="space-y-6">
                                {[
                                    { key: 'monday', label: 'Lundi' },
                                    { key: 'tuesday', label: 'Mardi' },
                                    { key: 'wednesday', label: 'Mercredi' },
                                    { key: 'thursday', label: 'Jeudi' },
                                    { key: 'friday', label: 'Vendredi' },
                                    { key: 'saturday', label: 'Samedi' },
                                    { key: 'sunday', label: 'Dimanche' }
                                ].map((day) => {
                                    const dayKey = day.key as keyof Hours;
                                    const daySchedule = editingHours[dayKey];

                                    return (
                                        <div key={day.key} className="p-4 border rounded-lg bg-gray-50">
                                            <div className="flex items-center justify-between mb-2">
                                                <label className="font-semibold text-gray-800">{day.label}</label>
                                                <label className="flex items-center cursor-pointer text-sm">
                                                    <input
                                                        type="checkbox"
                                                        className="mr-2 rounded text-red-600 focus:ring-red-500"
                                                        checked={!daySchedule.isOpen}
                                                        onChange={e => setEditingHours({
                                                            ...editingHours,
                                                            [dayKey]: { ...daySchedule, isOpen: !e.target.checked }
                                                        })}
                                                    />
                                                    Fermé
                                                </label>
                                            </div>
                                            <input
                                                className={`w-full border p-2 rounded focus:ring-2 focus:ring-red-500 outline-none ${!daySchedule.isOpen ? 'bg-gray-200 text-gray-500' : 'bg-white'}`}
                                                value={daySchedule.time}
                                                onChange={e => setEditingHours({
                                                    ...editingHours,
                                                    [dayKey]: { ...daySchedule, time: e.target.value }
                                                })}
                                                disabled={!daySchedule.isOpen}
                                                placeholder={!daySchedule.isOpen ? "Fermé" : "Ex: 11h30-14h30, 17h30-22h"}
                                            />
                                        </div>
                                    );
                                })}

                                <button
                                    type="submit"
                                    className="w-full bg-red-600 text-white py-3 rounded hover:bg-red-700 font-semibold flex justify-center items-center sticky bottom-4 shadow-lg"
                                >
                                    <Save size={20} className="mr-2" /> Enregistrer les horaires
                                </button>
                            </form>
                        )}
                    </div>
                ) : activeTab === 'banner' ? (
                    <div className="bg-white/95 p-4 md:p-6 rounded-lg shadow-md max-w-2xl mx-auto backdrop-blur-sm">
                        <div className="flex items-center mb-6">
                            <AlertCircle className="text-red-600 mr-3" size={24} />
                            <h2 className="text-2xl font-bold">Bannière d'information</h2>
                        </div>

                        {editingBanner && (
                            <form onSubmit={handleUpdateBanner} className="space-y-6">
                                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border">
                                    <input
                                        type="checkbox"
                                        id="bannerVisible"
                                        className="w-5 h-5 text-red-600 rounded focus:ring-red-500"
                                        checked={editingBanner.isVisible}
                                        onChange={e => setEditingBanner({ ...editingBanner, isVisible: e.target.checked })}
                                    />
                                    <label htmlFor="bannerVisible" className="font-medium text-gray-700 cursor-pointer">
                                        Afficher la bannière sur le site
                                    </label>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                    <textarea
                                        className="w-full border p-3 rounded focus:ring-2 focus:ring-red-500 outline-none min-h-[100px]"
                                        value={editingBanner.message}
                                        onChange={e => setEditingBanner({ ...editingBanner, message: e.target.value })}
                                        placeholder="Ex: Fermeture exceptionnelle le 24 décembre..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Type de message</label>
                                    <div className="grid grid-cols-3 gap-4">
                                        <button
                                            type="button"
                                            onClick={() => setEditingBanner({ ...editingBanner, type: 'info' })}
                                            className={`p-3 rounded border text-center ${editingBanner.type === 'info' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white hover:bg-gray-50'}`}
                                        >
                                            Info (Bleu)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setEditingBanner({ ...editingBanner, type: 'warning' })}
                                            className={`p-3 rounded border text-center ${editingBanner.type === 'warning' ? 'bg-yellow-500 text-white border-yellow-500' : 'bg-white hover:bg-gray-50'}`}
                                        >
                                            Attention (Jaune)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setEditingBanner({ ...editingBanner, type: 'error' })}
                                            className={`p-3 rounded border text-center ${editingBanner.type === 'error' ? 'bg-red-600 text-white border-red-600' : 'bg-white hover:bg-gray-50'}`}
                                        >
                                            Urgent (Rouge)
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t">
                                    <h3 className="text-sm font-medium text-gray-500 mb-4">Aperçu</h3>
                                    <div className={`px-4 py-3 rounded shadow-sm flex items-center justify-center text-center font-medium ${editingBanner.type === 'error' ? 'bg-red-600 text-white' :
                                        editingBanner.type === 'warning' ? 'bg-yellow-500 text-white' :
                                            'bg-blue-600 text-white'
                                        }`}>
                                        <p>{editingBanner.message || "Votre message apparaîtra ici"}</p>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-red-600 text-white py-3 rounded hover:bg-red-700 font-semibold flex justify-center items-center"
                                >
                                    <Save size={20} className="mr-2" /> Enregistrer la bannière
                                </button>
                            </form>
                        )}
                    </div>
                ) : (
                    <div className="bg-white/95 p-4 md:p-6 rounded-lg shadow-md max-w-2xl mx-auto backdrop-blur-sm">
                        <div className="flex items-center mb-6">
                            <List className="text-red-600 mr-3" size={24} />
                            <h2 className="text-2xl font-bold">Gérer les Catégories</h2>
                        </div>

                        <div className="space-y-6">
                            <form onSubmit={handleAddCategory} className="flex gap-2">
                                <input
                                    className="flex-grow border p-2 rounded"
                                    value={newCategory}
                                    onChange={e => setNewCategory(e.target.value)}
                                    placeholder="Nouvelle catégorie..."
                                    required
                                />
                                <button
                                    type="submit"
                                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center"
                                >
                                    <Plus size={20} className="mr-2" /> Ajouter
                                </button>
                            </form>

                            <div className="space-y-2">
                                {categories.map((category) => (
                                    <div key={category.id} className="flex justify-between items-center p-3 bg-gray-50 rounded border">
                                        <span className="font-medium">{category.label}</span>
                                        <button
                                            onClick={() => handleDeleteCategory(category.id)}
                                            className="text-red-600 hover:bg-red-100 p-2 rounded"
                                            title="Supprimer"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                ))}
                                {categories.length === 0 && (
                                    <p className="text-gray-500 italic text-center py-4">Aucune catégorie définie.</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Notification Toast */}
            {notification.visible && (
                <div className="fixed bottom-4 right-4 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in-up flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    {notification.message}
                </div>
            )}
        </div>
    );
};

interface CategorySectionProps {
    category: string;
    items: MenuItem[];
    onEdit: (item: MenuItem) => void;
    onDelete: (id: string) => void;
}

const CategorySection: React.FC<CategorySectionProps> = ({ category, items, onEdit, onDelete }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-white/95 rounded-lg shadow-md backdrop-blur-sm overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-6 bg-white/50 hover:bg-gray-50 transition-colors text-left"
            >
                <h2 className="text-xl font-bold text-gray-800">{category}</h2>
                <div className="flex items-center text-gray-500">
                    <span className="mr-3 text-sm font-medium">{items.length} éléments</span>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
            </button>

            {isOpen && (
                <div className="p-6 pt-0 border-t border-gray-100">
                    <div className="grid grid-cols-1 gap-4 mt-4">
                        {items.map(item => (
                            <div key={item.id} className="flex justify-between items-center p-4 border rounded hover:bg-gray-50">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-lg">{item.name}</h3>
                                        {item.isVegetarian && <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Végé</span>}
                                        {item.isPopular && <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">Populaire</span>}
                                    </div>
                                    <p className="text-gray-600">{item.ingredients}</p>
                                    <p className="font-semibold text-red-600">{item.price} €</p>
                                </div>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => onEdit(item)}
                                        disabled={!item.id}
                                        className={`p-2 rounded ${!item.id ? 'text-gray-400 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-100'}`}
                                        title={!item.id ? "Veuillez d'abord initialiser la base de données" : "Modifier"}
                                    >
                                        <Edit size={20} />
                                    </button>
                                    <button
                                        onClick={() => item.id && onDelete(item.id)}
                                        disabled={!item.id}
                                        className={`p-2 rounded ${!item.id ? 'text-gray-400 cursor-not-allowed' : 'text-red-600 hover:bg-red-100'}`}
                                        title={!item.id ? "Veuillez d'abord initialiser la base de données" : "Supprimer"}
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {items.length === 0 && (
                            <p className="text-gray-500 italic">Aucun élément dans cette catégorie.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
