import React from 'react';
import { DollarSign, ShoppingCart, Users, Package, MoreHorizontal } from 'lucide-react';
import StatCard from '../components/StatCard';
import '../styles/Dashboard.css';

const Dashboard = () => {
    const stats = [
        { title: '總營收', value: 'NT$ 1,284,500', change: 12.5, isPositive: true, icon: DollarSign, color: '99, 102, 241' },
        { title: '總訂單', value: '3,842', change: 8.2, isPositive: true, icon: ShoppingCart, color: '16, 185, 129' },
        { title: '總客戶', value: '1,250', change: 4.1, isPositive: false, icon: Users, color: '139, 92, 246' },
        { title: '庫存商品', value: '428', change: 2.3, isPositive: true, icon: Package, color: '245, 158, 11' },
    ];

    const recentOrders = [
        { id: '#ORD-7234', customer: '王小明', date: '2026-05-20', amount: 'NT$ 2,500', status: '已完成' },
        { id: '#ORD-7235', customer: '李美華', date: '2026-05-19', amount: 'NT$ 1,200', status: '待出貨' },
        { id: '#ORD-7236', customer: '張偉強', date: '2026-05-19', amount: 'NT$ 4,800', status: '處理中' },
        { id: '#ORD-7237', customer: '陳靜宜', date: '2026-05-18', amount: 'NT$ 950', status: '已取消' },
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case '已完成': return 'badge-success';
            case '待出貨': return 'badge-info';
            case '處理中': return 'badge-warning';
            case '已取消': return 'badge-danger';
            default: return 'badge-info';
        }
    };

    return (
        <div className="dashboard-container active-anim">
            <div className="stats-grid">
                {stats.map((stat, i) => (
                    <StatCard key={i} {...stat} />
                ))}
            </div>

            <div className="dashboard-main-grid">
                <div className="glass-card chart-container">
                    <div className="card-header">
                        <h3>營收走勢</h3>
                        <button className="icon-btn"><MoreHorizontal size={20} /></button>
                    </div>
                    <div className="mock-chart">
                        <div className="chart-bar-container">
                            {[40, 70, 45, 90, 65, 85, 55].map((h, i) => (
                                <div key={i} className="chart-bar" style={{ height: `${h}%` }}>
                                    <div className="bar-tooltip">{h}k</div>
                                </div>
                            ))}
                        </div>
                        <div className="chart-labels">
                            <span>週一</span><span>週二</span><span>週三</span><span>週四</span><span>週五</span><span>週六</span><span>週日</span>
                        </div>
                    </div>
                </div>

                <div className="glass-card recent-orders">
                    <div className="card-header">
                        <h3>最近訂單</h3>
                        <button className="text-link">查看全部</button>
                    </div>
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>訂單編號</th>
                                    <th>客戶</th>
                                    <th>金額</th>
                                    <th>狀態</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map((order) => (
                                    <tr key={order.id}>
                                        <td className="order-id">{order.id}</td>
                                        <td>{order.customer}</td>
                                        <td>{order.amount}</td>
                                        <td><span className={`badge ${getStatusBadge(order.status)}`}>{order.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
