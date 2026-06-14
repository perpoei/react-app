import { NavBar, Cell, Button } from 'react-vant';
import { StarO, ClockO, SettingO, InfoO, Description } from '@react-vant/icons';
import { useDispatch } from 'react-redux';
import { logout } from '@/store/modules/user';
import '@/styles/Mine/index.css';

const userInfo = {
    name: 'Coder',
    phone: '18888888888'
};

export default function Mine() {
    const dispatch = useDispatch();

    /** 退出登录 */
    const handleLogout = () => {
        dispatch(logout());
    };

    const menuItems = [
        {
            title: '设置',
            icon: <SettingO style={{ fontSize: '1.2rem' }} />,
            onClick: () => console.log('设置')
        },
        {
            title: '我的收藏',
            icon: <StarO style={{ fontSize: '1.2rem' }} />,
            onClick: () => console.log('我的收藏')
        },
        {
            title: '历史记录',
            icon: <ClockO style={{ fontSize: '1.2rem' }} />,
            onClick: () => console.log('历史记录')
        },
    
        {
            title: '关于我们',
            icon: <InfoO style={{ fontSize: '1.2rem' }} />,
            onClick: () => console.log('关于我们')
        },
        {
            title: '版本信息',
            icon: <Description style={{ fontSize: '1.2rem' }} />,
            onClick: () => console.log('版本信息')
        }
    ];

    return (
        <div className="mine-container">
            <NavBar
                title="个人中心"
                fixed
                leftArrow={false}
            />

            <div className="mine-header">
                <div className="user-info-section">
                    <div className="avatar-container">
                        <div className="avatar">
                            👤
                        </div>
                        <div className="camera-icon">
                            📷
                        </div>
                    </div>
                    <div className="user-details">
                        <h2 className="user-name">{userInfo.name}</h2>
                        <p className="user-phone">{userInfo.phone}</p>
                    </div>
                </div>
            </div>

            {/* Menu Items */}
            <div className="mine-content">
                <div className="menu-section">
                    {menuItems.map((item, index) => (
                        <Cell
                            key={index}
                            title={item.title}
                            icon={item.icon}
                            isLink
                            onClick={item.onClick}
                            className="menu-item"
                        />
                    ))}
                </div>

                {/* Logout Button */}
                <div className="logout-section">
                    <Button
                        block
                        round
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        退出登录
                    </Button>
                </div>
            </div>
        </div>
    );
}