# Git 基本操作指南

## 分支管理

### 1. 查看分支
```cmd
# 查看本地分支
git branch

# 查看所有分支（包含遠端）
git branch -a

# 查看遠端分支
git branch -r
```

### 2. 創建分支
```cmd
# 創建新分支但不切換
git branch 分支名稱

# 創建並切換到新分支
git checkout -b 分支名稱

# 或使用新語法
git switch -c 分支名稱
```

### 3. 切換分支
```cmd
# 切換到指定分支
git checkout 分支名稱

# 或使用新語法
git switch 分支名稱

# 切換到上一個分支
git switch -
```

### 4. 刪除分支
```cmd
# 刪除本地分支
git branch -d 分支名稱

# 強制刪除本地分支
git branch -D 分支名稱

# 刪除遠端分支
git push origin --delete 分支名稱
```

## 推送操作

### 5. 推送分支到遠端
```cmd
# 推送當前分支到遠端（首次推送）
git push -u origin 分支名稱

# 推送當前分支（已設定上游分支）
git push

# 推送指定分支
git push origin 分支名稱

# 推送所有分支
git push --all origin
```

### 6. 拉取遠端更新
```cmd
# 拉取並合併
git pull

# 僅拉取不合併
git fetch

# 拉取指定分支
git pull origin 分支名稱
```

## 基本操作

### 7. 檔案操作
```cmd
# 添加檔案到暫存區
git add 檔案名稱
git add .  # 添加所有檔案

# 提交變更
git commit -m "提交訊息"

# 查看狀態
git status

# 查看提交歷史
git log
git log --oneline  # 簡潔顯示
```

### 8. 遠端操作
```cmd
# 查看遠端儲存庫
git remote -v

# 添加遠端儲存庫
git remote add origin https://github.com/username/repository.git

# 移除遠端儲存庫
git remote remove origin
```

## 日常開發工作流程

### 日常開發完成後的提交流程

#### 1. 檢查變更狀態
```cmd
# 查看修改了哪些檔案
git status

# 查看具體變更內容
git diff
```

#### 2. 暫存變更
```cmd
# 添加所有變更檔案
git add .

# 或選擇性添加檔案
git add src/components/NewsCard.tsx
git add App.tsx
```

#### 3. 提交變更
```cmd
# 提交變更並添加有意義的訊息
git commit -m "feat: Add news card component with API integration"

# 或使用更詳細的提交格式
git commit -m "feat: Add news card component

- Create NewsCard component with title and content display
- Add API integration for fetching news data
- Implement loading state and error handling"
```

#### 4. 推送到遠端
```cmd
# 推送當前分支
git push

# 如果是新分支首次推送
git push -u origin feature/news-card
```

## 結束開發時的完整流程

### 方案 1：直接在 main 分支開發（小型專案）
```cmd
# 1. 確認所有變更已提交
git status

# 2. 添加並提交最終變更
git add .
git commit -m "feat: Complete PipiNews app v1.0"

# 3. 推送到遠端
git push

# 4. 創建標籤標記版本
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

### 方案 2：使用功能分支開發（推薦）
```cmd
# 1. 確認功能分支上的變更
git status
git add .
git commit -m "feat: Complete news list and detail views"

# 2. 推送功能分支
git push -u origin feature/complete-app

# 3. 切換到 main 分支
git switch main

# 4. 合併功能分支
git merge feature/complete-app

# 5. 推送合併結果
git push

# 6. 創建版本標籤
git tag -a v1.0.0 -m "PipiNews App v1.0.0 - Initial release"
git push origin v1.0.0

# 7. 清理功能分支
git branch -d feature/complete-app
git push origin --delete feature/complete-app
```

## 業界標準提交訊息格式

### Conventional Commits 格式
```cmd
# 新功能
git commit -m "feat: add user authentication"

# 錯誤修復
git commit -m "fix: resolve news loading issue"

# 文檔更新
git commit -m "docs: update README with setup instructions"

# 樣式調整
git commit -m "style: improve news card UI design"

# 重構
git commit -m "refactor: optimize API service structure"

# 測試
git commit -m "test: add unit tests for news component"

# 建置相關
git commit -m "build: update expo dependencies"
```

## 實用範例

### 常見開發流程
```cmd
# 1. 創建功能分支
git checkout -b feature/news-list

# 2. 進行開發...修改檔案

# 3. 添加並提交變更
git add .
git commit -m "Add news list component"

# 4. 推送分支到遠端
git push -u origin feature/news-list

# 5. 切換回主分支
git switch main

# 6. 拉取最新更新
git pull

# 7. 合併功能分支
git merge feature/news-list

# 8. 推送合併結果
git push

# 9. 刪除功能分支
git branch -d feature/news-list
git push origin --delete feature/news-list
```

### 緊急修復流程
```cmd
# 1. 從主分支創建修復分支
git checkout main
git checkout -b hotfix/urgent-bug-fix

# 2. 修復問題
git add .
git commit -m "Fix urgent bug"

# 3. 推送修復分支
git push -u origin hotfix/urgent-bug-fix

# 4. 合併回主分支
git checkout main
git merge hotfix/urgent-bug-fix
git push

# 5. 清理修復分支
git branch -d hotfix/urgent-bug-fix
git push origin --delete hotfix/urgent-bug-fix
```

## 版本標籤管理

### 創建版本標籤
```cmd
# 創建帶註解的標籤
git tag -a v1.0.0 -m "Release version 1.0.0"

# 推送標籤到遠端
git push origin v1.0.0

# 推送所有標籤
git push origin --tags

# 查看所有標籤
git tag

# 刪除本地標籤
git tag -d v1.0.0

# 刪除遠端標籤
git push origin --delete v1.0.0
```

## 注意事項

1. **分支命名規範**：
   - `feature/功能名稱` - 新功能開發
   - `bugfix/錯誤修復` - 一般錯誤修復
   - `hotfix/緊急修復` - 緊急錯誤修復
   - `develop` - 開發分支
   - `main` 或 `master` - 主分支

2. **提交訊息規範**：
   - 使用 Conventional Commits 格式
   - 簡潔明確描述變更內容
   - 可使用中文或英文
   - 格式：`type: description`

3. **最佳實踐**：
   - 經常提交小的變更
   - 推送前先拉取最新變更
   - 使用有意義的分支名稱和提交訊息
   - 定期清理已合併的分支
   - 使用版本標籤標記重要里程碑
   - 功能完成後及時合併和清理分支