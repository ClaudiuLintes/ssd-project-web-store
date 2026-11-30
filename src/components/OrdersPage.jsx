import React from 'react';
import OrderFilterMenu from './orders/OrderFilterMenu';
import OrderList from './orders/OrderList';
import '../css/OrdersPage.css';

const OrdersPage = () => {
    return (
        <div className="ordersPage-container">
            <div className="ordersPage-card">
                <OrderList />
            </div>
        </div>
    );
}

export default OrdersPage;
