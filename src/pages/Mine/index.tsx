import { Cell, Button } from 'react-vant';
import React, { useState, useRef } from 'react';
import { StarO, ClockO, SettingO, InfoO, Description } from '@react-vant/icons';
import { useDispatch } from 'react-redux';
import { logout } from '@/store/modules/user';
import '@/styles/Mine/index.css';

const userInfo = {
    name: 'sngsng',
    phone: '18350981234'
};

export default function Mine() {
    const dispatch = useDispatch();
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const target = event.target;
        if (target && target.files && target.files.length > 0) {
            const file = target.files[0];
            console.log('后端需要的真正文件: ', file);
            //生成用于本地预览的url
            const url = URL.createObjectURL(file);
            console.log('avatar url: ', url)
            setPreviewUrl(url);

            // 在这里可以进行图片压缩或上传操作
            // compressAndUpload(file);

            // 重要：清理URL以防止内存泄漏
            return () => URL.revokeObjectURL(url);
        }
        setPreviewUrl(null)
    }

    const handleButtonClick = () => {
        console.log(fileInputRef.current);
        fileInputRef.current && fileInputRef.current.click();
    };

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

            {/* 隐藏的原生文件选择器 */}
            <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
            />

            <div className="mine-header">
                <div className="user-info-section">
                    <div className="avatar-container" onClick={handleButtonClick}>
                        <div className="avatar">
                            {
                                previewUrl ? <img className='avatar-img' src={previewUrl} alt="avatar" /> : 
                                <div>👤</div>
                            }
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