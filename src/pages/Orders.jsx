import React, { useState } from 'react';
import { Search, Filter, Download, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/Orders.css';

const Orders = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const allOrders = [
        { id: '#ORD-7234', customer: '王小明', date: '2026-05-20', email: 'wang@example.com', amount: 'NT$ 2,500', payment: '已付款', shipping: '已出貨', status: '已完成' },
        { id: '#ORD-7235', customer: '李美華', date: '2026-05-19', email: 'lee@example.com', amount: 'NT$ 1,200', payment: '待付款', shipping: '未出貨', status: '待付款' },
        { id: '#ORD-7236', customer: '張偉強', date: '2026-05-19', email: 'chang@example.com', amount: 'NT$ 4,800', payment: '已付款', shipping: '處理中', status: '處理中' },
        { id: '#ORD-7237', customer: '陳靜宜', date: '2026-05-18', email: 'chen@example.com', amount: 'NT$ 950', payment: '已退款', shipping: '-', status: '已取消' },
        { id: '#ORD-7238', customer: '林志豪', date: '2026-05-18', email: 'lin@example.com', amount: 'NT$ 3,200', payment: '已付款', shipping: '待出貨', status: '待出貨' },
        { id: '#ORD-7239', customer: '趙家駒', date: '2026-05-17', email: 'zhao@example.com', amount: 'NT$ 1,800', payment: '已付款', shipping: '已出貨', status: '已完成' },
    ];

    const getBadgeClass = (status) => {
        switch (status) {
            case '已完成': return 'badge-success';
            case '待付款': return 'badge-warning';
            case '處理中': return 'badge-info';
            case '已取消': return 'badge-danger';
            case '待出貨': return 'badge-info';
            case '已付款': return 'badge-success';
            case '未出貨': return 'badge-warning';
            case '已退款': return 'badge-danger';
            default: return 'badge-info';
        }
    };

    const filteredOrders = allOrders.filter(order =>
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.includes(searchTerm)
    );

    return (
        <div className="orders-container active-anim">
            <div className="orders-header">
                <div className="orders-actions">
                    <div className="search-box">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="搜尋訂單編號或客戶名稱..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="action-buttons">
                        <button className="secondary-btn"><Filter size={18} /> 篩選</button>
                        <button className="secondary-btn"><Download size={18} /> 匯出</button>
                        <button className="premium-btn">新增訂單</button>
                    </div>
                </div>
            </div>

            <div className="glass-card orders-table-card">
                <div className="table-wrapper">
                    <table className="orders-table">
                        <thead>
                            <tr>
                                <th><input type="checkbox" /></th>
                                <th>訂單內容</th>
                                <th>日期</th>
                                <th>付款狀態</th>
                                <th>出貨狀態</th>
                                <th>總額</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map((order) => (
                                <tr key={order.id}>
                                    <td><input type="checkbox" /></td>
                                    <td>
                                        <div className="order-info-cell">
                                            <p className="order-id-main">{order.id}</p>
                                            <p className="customer-sub">{order.customer} ({order.email})</p>
                                        </div>
                                    </td>
                                    <td>{order.date}</td>
                                    <td><span className={`badge ${getBadgeClass(order.payment)}`}>{order.payment}</span></td>
                                    <td><span className={`badge ${getBadgeClass(order.shipping)}`}>{order.shipping}</span></td>
                                    <td className="amount-cell">{order.amount}</td>
                                    <td>
                                        <button className="icon-btn"><MoreVertical size={18} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="table-pagination">
                    <p className="pagination-info">顯示 1 到 {filteredOrders.length} / 共 {allOrders.length} 筆訂單</p>
                    <div className="pagination-controls">
                        <button className="page-btn disabled"><ChevronLeft size={18} /></button>
                        <button className="page-btn active">1</button>
                        <button className="page-btn">2</button>
                        <button className="page-btn">3</button>
                        <button className="page-btn"><ChevronRight size={18} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Orders;
