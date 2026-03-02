// src/lib/data/orders.ts

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface OrderItem {
    productId: string;
    name: string;
    quantity: number;
    price: number;
    image: string;
}

export interface Order {
    id: string;
    customerId: string;
    customerName: string;
    customerEmail: string;
    items: OrderItem[];
    total: number;
    status: OrderStatus;
    createdAt: string;
    updatedAt: string;
    address: string;
    paymentMethod: string;
}

export const orders: Order[] = [
    {
        id: 'ORD-2401',
        customerId: 'u001',
        customerName: 'Priya Sharma',
        customerEmail: 'priya@email.com',
        items: [{ productId: 'p001', name: 'Omron BP Monitor', quantity: 1, price: 2499, image: 'https://placehold.co/60x60/EBF4FF/2F80ED?text=BP' }],
        total: 2499,
        status: 'Delivered',
        createdAt: '2026-02-20T09:30:00Z',
        updatedAt: '2026-02-23T14:00:00Z',
        address: '12, MG Road, Bangalore - 560001',
        paymentMethod: 'UPI',
    },
    {
        id: 'ORD-2402',
        customerId: 'u002',
        customerName: 'Rajesh Kumar',
        customerEmail: 'rajesh@email.com',
        items: [
            { productId: 'p003', name: 'Himalaya LiverCare', quantity: 2, price: 185, image: 'https://placehold.co/60x60/FFF8E1/F2994A?text=LC' },
            { productId: 'p004', name: 'Neurobion Forte', quantity: 1, price: 145, image: 'https://placehold.co/60x60/F3E8FF/9B51E0?text=NF' },
        ],
        total: 515,
        status: 'Shipped',
        createdAt: '2026-02-25T11:00:00Z',
        updatedAt: '2026-02-26T08:00:00Z',
        address: '45, Anna Nagar, Chennai - 600040',
        paymentMethod: 'Credit Card',
    },
    {
        id: 'ORD-2403',
        customerId: 'u003',
        customerName: 'Anjali Mehta',
        customerEmail: 'anjali@email.com',
        items: [{ productId: 'p005', name: 'Cetaphil Cream 250g', quantity: 1, price: 499, image: 'https://placehold.co/60x60/FEF2F2/EB5757?text=CC' }],
        total: 499,
        status: 'Processing',
        createdAt: '2026-02-28T15:20:00Z',
        updatedAt: '2026-02-28T15:20:00Z',
        address: '8B, Bandra West, Mumbai - 400050',
        paymentMethod: 'Net Banking',
    },
    {
        id: 'ORD-2404',
        customerId: 'u004',
        customerName: 'Suresh Pillai',
        customerEmail: 'suresh@email.com',
        items: [{ productId: 'p007', name: 'D-Protin Mango 500g', quantity: 2, price: 420, image: 'https://placehold.co/60x60/E8F5E9/27AE60?text=DP' }],
        total: 840,
        status: 'Pending',
        createdAt: '2026-03-01T07:00:00Z',
        updatedAt: '2026-03-01T07:00:00Z',
        address: '22, Sector 18, Noida - 201301',
        paymentMethod: 'COD',
    },
    {
        id: 'ORD-2405',
        customerId: 'u005',
        customerName: 'Meena Rajan',
        customerEmail: 'meena@email.com',
        items: [{ productId: 'p002', name: 'Glucometer BG-03', quantity: 1, price: 699, image: 'https://placehold.co/60x60/F0FFF4/27AE60?text=GM' }],
        total: 699,
        status: 'Cancelled',
        createdAt: '2026-02-18T13:00:00Z',
        updatedAt: '2026-02-19T09:00:00Z',
        address: '7, Jubilee Hills, Hyderabad - 500033',
        paymentMethod: 'UPI',
    },
];

export const revenueData = [
    { month: 'Sep', revenue: 42000, orders: 180 },
    { month: 'Oct', revenue: 54000, orders: 220 },
    { month: 'Nov', revenue: 61000, orders: 265 },
    { month: 'Dec', revenue: 78000, orders: 330 },
    { month: 'Jan', revenue: 65000, orders: 280 },
    { month: 'Feb', revenue: 89000, orders: 380 },
    { month: 'Mar', revenue: 95000, orders: 410 },
];

export const lowStockProducts = [
    { id: 'p008', name: 'Vicks VapoRub 50ml', sku: 'VCK-VR-50', stock: 0 },
    { id: 'p002', name: 'Glucometer BG-03', sku: 'DRM-BG03', stock: 4 },
    { id: 'p007', name: 'D-Protin Mango 500g', sku: 'DPR-MNG-500', stock: 7 },
];
