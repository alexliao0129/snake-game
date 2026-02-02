# 🐍 貪吃蛇遊戲 - Snake Game

一款具有高端視覺效果的經典網頁版貪吃蛇遊戲，採用現代化設計風格，支持用戶認證、遊戲記錄和排行榜功能。

![遊戲界面預覽](https://img.shields.io/badge/遊戲-貪吃蛇-00CED1?style=for-the-badge&logo=python&logoColor=white)
![技術棧](https://img.shields.io/badge/技術-HTML%20%7C%20CSS%20%7C%20JavaScript-purple?style=for-the-badge)
![響應式](https://img.shields.io/badge/響應式-支持移動端-green?style=for-the-badge)

## ✨ 功能特色

### 🎮 遊戲核心功能
- **經典貪吃蛇玩法**：控制蛇吃食物，蛇身會逐漸變長
- **碰撞檢測**：撞到牆壁或自身會導致遊戲結束
- **分數系統**：每吃一個食物獲得 10 分
- **難度選擇**：提供簡單、中等、困難三種難度

### 👤 用戶系統
- **用戶註冊/登錄**：創建個人帳號
- **會話保持**：登錄後刷新頁面仍保持登錄狀態

### 📊 數據記錄
- **遊戲記錄**：自動保存每局遊戲的分數和時長
- **排行榜**：全局排行榜顯示所有用戶的最佳成績

### 📱 響應式設計
- **自適應佈局**：支持桌面和移動設備
- **虛擬方向鍵**：觸控設備上自動顯示 D-Pad 方向控制器

## 🚀 快速開始

直接用瀏覽器打開 `index.html` 文件即可開始遊戲。

## 🎯 遊戲操作

| 按鍵 | 動作 |
|------|------|
| `↑` / `W` | 向上移動 |
| `↓` / `S` | 向下移動 |
| `←` / `A` | 向左移動 |
| `→` / `D` | 向右移動 |
| `空格鍵` | 暫停/繼續遊戲 |

## 📁 專案結構

```
snake-game/
├── index.html          # 主頁面
├── README.md           # 專案說明
├── css/
│   └── styles.css      # 設計系統與樣式
└── js/
    ├── storage.js      # 數據存儲服務
    ├── auth.js         # 用戶認證模塊
    ├── game.js         # 遊戲核心邏輯
    └── app.js          # 應用主控制器
```

## 🛠 技術棧

- HTML5 Canvas
- CSS3 (Glassmorphism 設計)
- JavaScript ES6+
- LocalStorage 數據持久化

## 📄 許可證

本專案僅供學習和演示用途。

**🎮 祝您遊戲愉快！**