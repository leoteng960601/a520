import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  Settings, 
  Package, 
  ChevronRight,
  LogOut
} from 'lucide-react';
import '../styles/Sidebar.css';

const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { id: 'dashboard', label: '儀表板', icon: LayoutDashboard },
    { id: 'orders', label: '訂單管理', icon: ShoppingBag },
    { id: 'products', label: '商品管理', icon: Package },
    { id: 'customers', label: '客戶管理', icon: Users },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-box">
          <div className="logo-icon"></div>
          <span className="logo-text">NovaDash</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button 
                  className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                  onClick={() => setActivePage(item.id)}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                  {activePage === item.id && <ChevronRight size={16} className="active-arrow" />}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" className="avatar" />
          <div className="user-info">
            <p className="user-name">管理員</p>
            <p className="user-role">超級管理員</p>
          </div>
        </div>
        <button className="logout-btn">
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
