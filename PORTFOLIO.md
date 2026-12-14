# 待辦清單 Web App

這是一個在 GitHub Copilot 實戰工作坊中完成的待辦清單 Web App，提供簡單、清楚的日常事項管理介面。

## 線上展示

- [GitHub Pages 線上展示](https://cen632.github.io/copilot-workshop-agent-mode-mcp/)

## 功能

- 新增待辦事項
- 勾選或取消勾選完成狀態
- 刪除單筆待辦事項
- 使用「全部」、「未完成」與「已完成」篩選清單
- 顯示未完成事項數量
- 一次清除所有已完成事項，並在刪除前顯示確認對話框
- 顯示各篩選條件下的空狀態提示
- 切換淺色與深色主題
- 使用瀏覽器重新整理後保留待辦事項、篩選條件與主題偏好
- 提供鍵盤焦點樣式與適當的無障礙標籤

## 技術

- 使用純 HTML 建構頁面結構
- 使用 CSS 設計版面、互動狀態與淺色／深色主題
- 使用原生 JavaScript 處理待辦事項、篩選、主題與畫面更新
- 未使用框架或第三方套件
- 使用瀏覽器 `localStorage` 保存待辦事項、篩選條件與主題偏好
- 可直接在瀏覽器開啟，也可透過靜態網站託管服務發佈

## 開發方式

本專案是在 GitHub Copilot 實戰工作坊中，以 Agent Mode 協助讀取需求、檢視現有程式碼並進行必要修改。

開發過程也使用 MCP 讀取 GitHub Issue 的需求與內容，依 Issue 分別建立修正分支、處理程式變更並建立 Pull Request。此外，專案中的 `.github/prompts/fix-issue.prompt.md` 定義了「讀取 Issue → 確認計畫 → 建立分支 → 修改程式 → 驗證 → 提交與推送 → 建立 PR」的 agentic workflow，可依指定 Issue 編號重複執行這套流程。

## 我學到什麼

- 如何將需求拆解為可驗證的功能與修改範圍
- 如何使用瀏覽器原生能力與 `localStorage` 保存前端資料
- 如何用明確的空狀態與確認對話框改善使用者操作體驗
- 如何透過 GitHub Copilot Agent Mode 搭配 MCP 處理 Issue
- 如何使用工作坊提供的 prompt 建立可重複的修正與 PR 流程