// Fix: Create full content for AdminPages.tsx.
import React, { useMemo, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import type { MenuItem } from '../types';

export const AdminDashboardPage: React.FC = () => {
    const { state } = useAppContext();
    const { orders, menuItems } = state;
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const revenue = orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.total, 0);

    const mostOrderedItems = useMemo(() => {
        const itemCounts: { [key: string]: number } = {};
        orders.forEach(order => {
            order.items.forEach(item => {
                itemCounts[item.id] = (itemCounts[item.id] || 0) + item.quantity;
            });
        });
        
        return Object.entries(itemCounts)
            .sort(([, countA], [, countB]) => countB - countA)
            .slice(0, 5)
            .map(([id, count]) => ({
                name: menuItems.find(mi => mi.id === id)?.name || 'Unknown Item',
                count
            }));
    }, [orders, menuItems]);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-500">Total Revenue</h3>
                    <p className="text-3xl font-bold">${revenue.toFixed(2)}</p>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-500">Total Orders</h3>
                    <p className="text-3xl font-bold">{totalOrders}</p>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-500">Pending Orders</h3>
                    <p className="text-3xl font-bold">{pendingOrders}</p>
                </div>
            </div>
            <div className="mt-8 bg-white p-6 rounded-lg shadow">
                <h2 className="text-2xl font-bold mb-4">Most Ordered Items</h2>
                {mostOrderedItems.length > 0 ? (
                    <ul className="space-y-2">
                        {mostOrderedItems.map((item, index) => (
                            <li key={index} className="flex justify-between p-2 rounded-md hover:bg-gray-50">
                                <span className="font-medium text-gray-700">{item.name}</span>
                                <span className="font-bold text-brand-primary">{item.count} orders</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-500">No order data available yet.</p>
                )}
            </div>
        </div>
    );
};

export const AdminMenuPage: React.FC = () => {
    const { state, dispatch } = useAppContext();
    const [newItem, setNewItem] = useState({ name: '', description: '', price: '', category: '' });
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageBase64, setImageBase64] = useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setNewItem({ ...newItem, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
                setImageBase64(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newItem.name || !newItem.price || !newItem.category || !imageBase64) {
            alert('Please fill all fields and upload an image.');
            return;
        }
        dispatch({ type: 'ADD_MENU_ITEM', payload: { ...newItem, price: parseFloat(newItem.price), imageUrl: imageBase64 } });
        // Reset form
        setNewItem({ name: '', description: '', price: '', category: '' });
        setImagePreview(null);
        setImageBase64('');
        const fileInput = document.getElementById('image') as HTMLInputElement;
        if(fileInput) fileInput.value = '';
    };
    
    const handleDelete = (id: string) => {
        if(window.confirm('Are you sure you want to delete this menu item?')) {
            dispatch({ type: 'REMOVE_MENU_ITEM', payload: { id }});
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Menu Management</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Add New Menu Item</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input type="text" name="name" value={newItem.name} onChange={handleInputChange} className="mt-1 block w-full input" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea name="description" value={newItem.description} onChange={handleInputChange} rows={3} className="mt-1 block w-full input" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div>
                                <label className="block text-sm font-medium text-gray-700">Price</label>
                                <input type="number" name="price" value={newItem.price} onChange={handleInputChange} className="mt-1 block w-full input" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Category</label>
                                <input type="text" name="category" value={newItem.category} onChange={handleInputChange} className="mt-1 block w-full input" required />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Image</label>
                            <input id="image" type="file" accept="image/*" onChange={handleImageChange} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-secondary file:text-brand-primary hover:file:bg-brand-primary/20" required />
                        </div>
                        {imagePreview && <img src={imagePreview} alt="Preview" className="mt-4 w-full h-32 object-cover rounded-md" />}
                        <button type="submit" className="w-full bg-brand-primary text-white py-2 rounded-md hover:opacity-90 font-semibold">Add Item</button>
                    </form>
                </div>
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Current Menu</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {state.menuItems.map(item => (
                            <div key={item.id} className="border rounded-lg p-4 flex flex-col">
                                <img src={item.imageUrl} alt={item.name} className="w-full h-32 object-cover rounded-md mb-4" />
                                <div className="flex-grow">
                                    <h3 className="font-bold">{item.name}</h3>
                                    <p className="text-sm text-gray-500">{item.category}</p>
                                </div>
                                <div className="mt-4 flex justify-between items-center">
                                    <span className="font-semibold text-brand-primary">${item.price.toFixed(2)}</span>
                                    <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
             <style>{`.input { border: 1px solid #d1d5db; border-radius: 0.375rem; padding: 0.5rem 0.75rem; width: 100%; } .input:focus { outline: 2px solid transparent; outline-offset: 2px; border-color: #c54d23; box-shadow: 0 0 0 1px #c54d23;}`}</style>
        </div>
    );
};

export const AdminOrdersPage: React.FC = () => {
     const { state } = useAppContext();
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Order History</h1>
             <div className="bg-white p-6 rounded-lg shadow">
                <p>Showing all {state.orders.length} orders.</p>
                 <p className="mt-4 text-gray-500">A detailed, filterable list of all past and current orders would be shown here.</p>
            </div>
        </div>
    );
};

export const AdminDealsPage: React.FC = () => {
    const { state, dispatch } = useAppContext();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleAddDeal = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !description) return;
        dispatch({ type: 'ADD_DEAL', payload: { title, description } });
        setTitle('');
        setDescription('');
    };

    const handleRemoveDeal = (id: string) => {
        if (window.confirm('Are you sure you want to delete this deal?')) {
            dispatch({ type: 'REMOVE_DEAL', payload: { id } });
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Manage Deals</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Add New Deal</h2>
                    <form onSubmit={handleAddDeal} className="space-y-4">
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" required />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" required />
                        </div>
                        <button type="submit" className="w-full bg-brand-primary text-white py-2 rounded-md hover:opacity-90 font-semibold">Add Deal</button>
                    </form>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Current Deals</h2>
                    <div className="space-y-4">
                        {state.deals.length > 0 ? state.deals.map(deal => (
                            <div key={deal.id} className="border p-4 rounded-md flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold">{deal.title}</h3>
                                    <p className="text-sm text-gray-600">{deal.description}</p>
                                </div>
                                <button onClick={() => handleRemoveDeal(deal.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Remove</button>
                            </div>
                        )) : <p className="text-gray-500">No active deals.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const AdminStaffPage: React.FC = () => {
    // Mock staff data
    const staff = [{ email: 'staff@manna.com', role: 'Staff' }];
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Staff Details</h1>
             <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-2xl font-bold mb-4">Registered Staff</h2>
                 <ul className="space-y-2">
                    {staff.map(member => (
                        <li key={member.email} className="border p-3 rounded-md">
                            <p className="font-semibold">{member.email}</p>
                            <p className="text-sm text-gray-500">{member.role}</p>
                        </li>
                    ))}
                 </ul>
            </div>
        </div>
    );
};