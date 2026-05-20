import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import './App.css';

function App() {
    const [activePage, setActivePage] = useState('dashboard');

    const getPageTitle = () => {
        switch (activePage) {
            case 'dashboard': return '儀表板概覽';
            case 'orders': return '訂單管理';
            case 'products': return '商品管理';
            case 'customers': return '客戶管理';
            default: return '儀表板';
        }
    };

    const renderContent = () => {
        switch (activePage) {
            case 'dashboard':
                return <Dashboard />;
            case 'orders':
                return <Orders />;
            default:
                return (
                    <div className="glass-card placeholder-page active-anim">
                        <h3>{getPageTitle()} 頁面正在開發中...</h3>
                        <p>請前往儀表板或訂單管理查看已完成的功能。</p>
                    </div>
                );
        }
    };

    return (
        <div className="app-layout">
            <Sidebar activePage={activePage} setActivePage={setActivePage} />

            <div className="main-container">
                <Navbar pageTitle={getPageTitle()} />

                <main className="content-area">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
}

export default App;
