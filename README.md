# Arcaea Roulette 🎰

一个采用 **Liquid Glass + 扁平化设计** 风格的 Arcaea 赛博轮盘赌网站。

![Design Style](https://img.shields.io/badge/Style-Liquid%20Glass-00d9ff?style=flat-square)
![Framework](https://img.shields.io/badge/Framework-Vue%203-4FC08D?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

## ✨ 特性

### 🎨 设计风格
- **Liquid Glass 效果**：毛玻璃质感，高斯模糊，半透明材质
- **扁平化设计**：简洁的圆角卡片，无过度装饰
- **赛博朋克配色**：青色 (#00d9ff) + 紫色 (#a855f7) 主题
- **动态粒子背景**：流动的光点效果
- **流畅动画**：使用 cubic-bezier 缓动函数

### 🎮 功能特性
- 🎲 7 首歌曲轮盘赌
- 💀 随机"中弹"机制
- 🎵 显示歌名和作曲家
- ✨ 流畅的旋转动画（4秒）
- 🎯 精确的指针定位系统
- 📱 完全响应式设计

### 🎼 歌曲列表
1. **Xterfusion** - REDALiCE × t+pazolite ⚠️ *危险*
2. **ΛZΛLEΛ** - ak+q × onoken
3. **MARENYX** - BlackY × Aoi
4. **INFINITE DIMENSION** - DJ Noriken × P*Light
5. **Code:Oblivion** - Kobaryo × Gram
6. **zephyrlasting** - s-don × nitro (lowiro)
7. **INCARNATOR₀₀** - Silentroom × N²

## 🚀 快速开始

### 运行项目
直接在浏览器中打开 `index.html` 即可运行，无需构建工具。

```bash
# 使用 VS Code Live Server
右键 index.html -> Open with Live Server

# 或使用 Python 简易服务器
python -m http.server 8000
```

### 文件结构
```
Arcaea-Roulette/
├── index.html      # 主页面
├── style.css       # Liquid Glass 样式
├── app.js          # Vue 3 应用逻辑
├── README.md       # 项目文档
└── LICENSE         # 许可证
```

## 🎨 设计系统

### 颜色变量
```css
--primary: #00d9ff      /* 青色 - 主色调 */
--secondary: #a855f7    /* 紫色 - 辅助色 */
--danger: #ff0055       /* 红色 - 危险状态 */
--dark: #0f0f23         /* 深色背景 */
```

### Liquid Glass 核心样式
```css
background: rgba(255, 255, 255, 0.03);
backdrop-filter: blur(30px) saturate(150%);
border: 1px solid rgba(255, 255, 255, 0.1);
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
```

## 🔧 自定义

### 修改歌曲列表
编辑 `app.js` 中的 `songs` 数组：

```javascript
{
    name: '歌曲名称',
    composer: '作曲家名字',
    isDanger: false,  // true = 中弹歌曲
    audioUrl: '/path/to/audio.mp3',
    subtitle: '描述文字'
}
```

### 调整轮盘大小
修改 `style.css` 中的 `.roulette-container`：

```css
.roulette-container {
    width: 450px;   /* 调整宽度 */
    height: 450px;  /* 调整高度 */
}
```

### 修改旋转速度
在 `app.js` 的 `spin()` 方法中调整：

```javascript
const spins = 5;  // 旋转圈数
setTimeout(() => { ... }, 4000);  // 动画时长（毫秒）
```

## 🎯 技术栈

- **Vue 3** - 渐进式 JavaScript 框架（CDN 引入）
- **CSS3** - 现代 CSS（Backdrop Filter, Grid, Flexbox）
- **Vanilla JavaScript** - 无需打包工具

## 📱 浏览器支持

- ✅ Chrome / Edge（推荐）
- ✅ Firefox
- ✅ Safari 14+
- ⚠️ 需要支持 `backdrop-filter` 属性

## 🎵 添加音频

将音频文件放入项目目录，然后在 `songs` 数组中设置 `audioUrl`：

```javascript
audioUrl: './audio/Xterfusion.mp3'
```

## 📄 许可证

MIT License - 自由使用和修改

## 🙏 致谢

- **Arcaea** - 游戏灵感来源
- **Vue.js** - 优秀的前端框架
- 所有出色的音乐制作人

---

Made with 💙 by BFladderbeanqwq
