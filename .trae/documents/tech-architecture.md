## 1. 架构设计

```mermaid
graph TD
    A["浏览器"] --> B["React 应用层"]
    B --> C["UI组件层 (TailwindCSS)"]
    B --> D["3D场景层 (@react-three/fiber)"]
    D --> E["建筑群生成模块"]
    D --> F["相机控制模块"]
    D --> G["交互检测模块"]
    D --> H["光照与环境模块"]
    D --> I["后处理效果模块"]
    J["建筑配置数据 (Mock)"] --> E
    K["日夜模式状态管理"] --> H
    K --> C
```

## 2. 技术描述

- **前端框架**: React@18 + TypeScript
- **构建工具**: Vite@5
- **样式方案**: TailwindCSS@3
- **3D引擎**: three@0.160 + @react-three/fiber@8 + @react-three/drei@9
- **3D后处理**: @react-three/postprocessing@2
- **动画库**: @react-spring/three@9
- **状态管理**: React useState/useContext (轻量场景无需Redux)
- **后端**: 无后端，纯前端应用，数据由Mock配置生成

## 3. 目录结构

```
src/
├── components/
│   ├── CityScene.tsx        # 3D城市主场景
│   ├── Buildings.tsx        # 建筑群组件
│   ├── Building.tsx         # 单个建筑组件
│   ├── Ground.tsx           # 地面与道路网格
│   ├── Lighting.tsx         # 光照系统
│   ├── InfoPopup.tsx        # 建筑信息浮层
│   ├── DayNightToggle.tsx   # 日夜切换开关
│   └── ControlsHint.tsx     # 操作提示
├── data/
│   └── buildings.ts         # 建筑配置数据
├── types/
│   └── index.ts             # TypeScript类型定义
├── hooks/
│   └── useDayNight.ts       # 日夜模式Hook
├── App.tsx
├── main.tsx
└── index.css
```

## 4. 核心模块说明

### 4.1 建筑群生成模块
- 输入：建筑配置数组（位置、尺寸、颜色、用途、名称）
- 输出：InstancedMesh优化的立方体建筑群
- 特性：入场弹性动画、根据用途着色、支持点击选中

### 4.2 相机控制模块
- 基于@react-three/drei的OrbitControls
- 支持：左键旋转、滚轮缩放、右键平移
- 限制：俯仰角限制在5°-85°，避免穿模
- 初始位置：(40, 30, 40)，看向城市中心

### 4.3 交互检测模块
- Raycaster射线检测
- 鼠标悬停：建筑轻微放大
- 点击选中：建筑外轮廓发光 + 信息浮层显示
- 点击空白处取消选中

### 4.4 日夜模式模块
- Context全局状态管理
- 影响：天空颜色、光照强度/颜色、建筑材质、后处理Bloom强度
- 平滑过渡动画

## 5. 数据模型

### 5.1 建筑数据定义

```typescript
interface BuildingData {
  id: string;
  name: string;
  position: [number, number, number];  // x, y, z
  size: [number, number, number];      // width, height, depth
  usage: 'commercial' | 'residential' | 'office' | 'public';
  height: number;  // 实际高度（米），用于显示
  description: string;
  color: string;   // 日间颜色
  nightColor?: string;  // 夜间颜色（可选）
}
```

### 5.2 建筑用途配色方案

| 用途 | 日间主色 | 夜间发光色 |
|------|----------|------------|
| 商业 | #E8B86D | #FFD700 |
| 住宅 | #5B8FB9 | #87CEEB |
| 办公 | #B0B0B0 | #F0F0F0 |
| 公共 | #E07A5F | #FF8C42 |

### 5.3 初始建筑数据

生成150栋左右建筑，采用中心放射式分布：
- 中心区域（0-10单位）：10-30层高建筑，密度高
- 中间区域（10-20单位）：5-15层建筑，密度中等
- 外围区域（20-30单位）：1-8层建筑，密度较低

## 6. 性能优化策略

1. **InstancedMesh**: 所有建筑使用单个InstancedMesh渲染，减少Draw Call
2. **视锥体剔除**: Three.js内置，自动处理
3. **LOD**: 远处建筑降低细节（本项目由于是立方体，简化为统一处理）
4. **限制建筑数量**: 控制在150-200栋，确保60fps
5. **后处理优化**: Bloom只在夜间开启，降低采样率

## 7. 路由定义

| 路由 | 用途 |
|------|------|
| / | 主页面，3D城市天际线浏览器 |
