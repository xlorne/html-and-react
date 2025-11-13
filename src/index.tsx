import ReactDOM from 'react-dom/client';
import Demo1 from './components/Demo1';
import Demo2 from './components/Demo2';


// 定义一个组件映射表，方便查找
const componentMap = {
  'demo1': Demo1, // ID -> 组件
  'demo2': Demo2,
};

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', () => {
  // 查找所有需要被React渲染的容器
  // 方式1: 通过ID查找 (你需要在HTML中给div指定特定ID)
  Object.entries(componentMap).forEach(([containerId, Component]) => {
    const container = document.getElementById(containerId);
    if (container && typeof Component === 'function') {
      const root = ReactDOM.createRoot(container);
      root.render(<Component />);
    }
  });
});