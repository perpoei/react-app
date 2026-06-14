const MineRouter = [
    {
        path: '/mine',
        // 在这里使用懒加载，不要在外部静态导入
        component: () => import("../../pages/Mine/index.tsx"),
    },
]
export default MineRouter