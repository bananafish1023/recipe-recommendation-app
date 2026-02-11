// 应用状态
const appState = {
    currentScreen: 'input',
    query: '',
    recommendations: []
};

// DOM元素
const screens = {
    input: document.getElementById('input-screen'),
    results: document.getElementById('results-screen'),
    loading: document.getElementById('loading-screen')
};

const elements = {
    queryInput: document.getElementById('query-input'),
    searchBtn: document.getElementById('search-btn'),
    backBtn: document.getElementById('back-btn'),
    queryDisplay: document.getElementById('query-display'),
    recommendationsContainer: document.getElementById('recommendations-container'),
    quickTags: document.querySelectorAll('.tag')
};

// 初始化应用
function initApp() {
    // 事件监听
    elements.searchBtn.addEventListener('click', searchRecipes);
    elements.backBtn.addEventListener('click', backToSearch);
    
    // 回车键搜索
    elements.queryInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchRecipes();
        }
    });
    
    // 快速标签点击
    elements.quickTags.forEach(tag => {
        tag.addEventListener('click', () => {
            const query = tag.getAttribute('data-query');
            elements.queryInput.value = query;
            searchRecipes();
        });
    });
    
    // 初始化显示输入页面
    showScreen('input');
}

// 显示指定屏幕
function showScreen(screenName) {
    // 隐藏所有屏幕
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    
    // 显示目标屏幕
    screens[screenName].classList.add('active');
    appState.currentScreen = screenName;
    
    // 根据屏幕更新UI
    if (screenName === 'results') {
        displayResults();
    } else if (screenName === 'input') {
        elements.queryInput.focus();
    }
}

// 搜索菜谱
async function searchRecipes() {
    const query = elements.queryInput.value.trim();
    
    if (!query) {
        alert('请输入您的需求，例如：想吃带汤的');
        return;
    }
    
    appState.query = query;
    
    // 显示加载屏幕
    showScreen('loading');
    
    try {
        // 发送查询到服务器
        const response = await fetch('/api/recommend', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                query: query
            })
        });
        
        if (!response.ok) {
            throw new Error('服务器响应错误');
        }
        
        const data = await response.json();
        appState.recommendations = data.recommendations;
        
        // 显示结果
        showScreen('results');
    } catch (error) {
        console.error('搜索菜谱失败:', error);
        alert('无法获取菜谱推荐，请稍后重试');
        showScreen('input');
    }
}

// 显示结果
function displayResults() {
    // 更新查询显示
    elements.queryDisplay.textContent = `您的需求："${appState.query}"`;
    
    // 清空容器
    elements.recommendationsContainer.innerHTML = '';
    
    // 显示推荐菜谱
    appState.recommendations.forEach((recipe, index) => {
        const recipeCard = document.createElement('div');
        recipeCard.className = `recipe-card top-${index + 1}`;
        
        recipeCard.innerHTML = `
            <div class="card-header">
                <h3>${recipe.name}</h3>
                <div class="cuisine-badge">${recipe.cuisine}</div>
            </div>
            <div class="card-body">
                <p class="description">${recipe.description}</p>
                
                <div class="info-section">
                    <h4><i class="fas fa-fire"></i> 卡路里</h4>
                    <div class="calories-info">${recipe.calories}</div>
                </div>
                
                <div class="info-section">
                    <h4><i class="fas fa-shopping-basket"></i> 用料</h4>
                    <div class="ingredients-list">
                        ${recipe.ingredients.map(ingredient => `<span class="ingredient">${ingredient}</span>`).join('')}
                    </div>
                </div>
                
                <div class="info-section">
                    <h4><i class="fas fa-tags"></i> 标签</h4>
                    <div class="tags-list">
                        ${recipe.tags.map(tag => `<span class="recipe-tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
        
        elements.recommendationsContainer.appendChild(recipeCard);
    });
    
    // 如果没有推荐结果
    if (appState.recommendations.length === 0) {
        elements.recommendationsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search fa-3x"></i>
                <h3>未找到匹配的菜谱</h3>
                <p>请尝试其他关键词，或查看我们的示例</p>
            </div>
        `;
    }
}

// 返回搜索
function backToSearch() {
    elements.queryInput.value = '';
    showScreen('input');
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', initApp);