// Facebook Friend Finder Assistant
class FriendFinderAssistant {
    constructor() {
        this.connections = [];
        this.todayRequests = 0;
        this.todayMessages = 0;
        this.weeklyConnections = 0;
        this.responseRate = 0;
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.updateTracker();
        this.loadSampleData();
    }

    setupEventListeners() {
        const findFriendsBtn = document.getElementById('findFriends');
        if (findFriendsBtn) {
            findFriendsBtn.addEventListener('click', () => this.findPotentialConnections());
        }
    }

    loadData() {
        const savedData = localStorage.getItem('friendFinderData');
        if (savedData) {
            const data = JSON.parse(savedData);
            this.todayRequests = data.todayRequests || 0;
            this.todayMessages = data.todayMessages || 0;
            this.weeklyConnections = data.weeklyConnections || 0;
            this.responseRate = data.responseRate || 0;
        }
    }

    saveData() {
        const data = {
            todayRequests: this.todayRequests,
            todayMessages: this.todayMessages,
            weeklyConnections: this.weeklyConnections,
            responseRate: this.responseRate
        };
        localStorage.setItem('friendFinderData', JSON.stringify(data));
    }

    loadSampleData() {
        // Sample data for demonstration purposes
        this.connections = [
            {
                id: 1,
                name: "Michael Johnson",
                location: "New York, NY",
                age: "45-55",
                interests: ["football", "golf", "business"],
                mutualFriends: 3,
                profileStrength: "High",
                connectionScore: 85
            },
            {
                id: 2,
                name: "Robert Williams",
                location: "Los Angeles, CA",
                age: "55-65",
                interests: ["golf", "tennis", "finance"],
                mutualFriends: 2,
                profileStrength: "Medium",
                connectionScore: 72
            },
            {
                id: 3,
                name: "David Thompson",
                location: "Chicago, IL",
                age: "35-45",
                interests: ["football", "baseball", "entrepreneurship"],
                mutualFriends: 4,
                profileStrength: "High",
                connectionScore: 88
            }
        ];
    }

    findPotentialConnections() {
        const location = document.getElementById('location').value;
        const interests = document.getElementById('interests').value;
        const ageRange = document.getElementById('ageRange').value;

        if (!location || !interests) {
            this.showNotification('Please fill in all required fields', 'error');
            return;
        }

        // Simulate finding connections
        this.showNotification('Finding potential connections...', 'info');
        
        setTimeout(() => {
            this.generateConnections(location, interests, ageRange);
            this.showResults();
        }, 2000);
    }

    generateConnections(location, interests, ageRange) {
        const interestList = interests.split(',').map(i => i.trim());
        const cities = this.getCitiesByState(location);
        
        this.connections = [];
        
        // Generate realistic connections based on criteria
        for (let i = 0; i < 8; i++) {
            const city = cities[Math.floor(Math.random() * cities.length)];
            const interest = interestList[Math.floor(Math.random() * interestList.length)];
            const age = this.getRandomAge(ageRange);
            
            const connection = {
                id: i + 1,
                name: this.generateRandomName(),
                location: city,
                age: age,
                interests: [interest, this.getRandomInterest()],
                mutualFriends: Math.floor(Math.random() * 5) + 1,
                profileStrength: this.getRandomProfileStrength(),
                connectionScore: Math.floor(Math.random() * 30) + 70
            };
            
            this.connections.push(connection);
        }
    }

    generateRandomName() {
        const firstNames = ['James', 'Robert', 'John', 'Michael', 'David', 'William', 'Richard', 'Joseph', 'Thomas', 'Christopher'];
        const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
        
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        
        return `${firstName} ${lastName}`;
    }

    getRandomAge(ageRange) {
        const ranges = {
            '25-35': '25-35',
            '35-45': '35-45',
            '45-55': '45-55',
            '55-65': '55-65',
            '65+': '65+'
        };
        return ranges[ageRange] || ageRange;
    }

    getRandomInterest() {
        const interests = ['golf', 'tennis', 'fishing', 'hiking', 'cooking', 'reading', 'travel', 'photography', 'music', 'art'];
        return interests[Math.floor(Math.random() * interests.length)];
    }

    getRandomProfileStrength() {
        const strengths = ['High', 'Medium', 'Low'];
        return strengths[Math.floor(Math.random() * strengths.length)];
    }

    getCitiesByState(location) {
        const stateCities = {
            'New York, NY': ['New York', 'Buffalo', 'Rochester', 'Syracuse', 'Albany'],
            'Los Angeles, CA': ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento', 'Fresno'],
            'Chicago, IL': ['Chicago', 'Springfield', 'Peoria', 'Rockford', 'Naperville'],
            'Houston, TX': ['Houston', 'Austin', 'Dallas', 'San Antonio', 'Fort Worth'],
            'Phoenix, AZ': ['Phoenix', 'Tucson', 'Mesa', 'Chandler', 'Scottsdale']
        };
        
        return stateCities[location] || [location];
    }

    showResults() {
        const resultsSection = document.getElementById('resultsSection');
        const resultsContainer = document.getElementById('resultsContainer');
        
        if (resultsSection && resultsContainer) {
            resultsSection.style.display = 'block';
            resultsContainer.innerHTML = '';
            
            this.connections.forEach(connection => {
                const connectionCard = this.createConnectionCard(connection);
                resultsContainer.appendChild(connectionCard);
            });
            
            this.showNotification(`Found ${this.connections.length} potential connections!`, 'success');
        }
    }

    createConnectionCard(connection) {
        const card = document.createElement('div');
        card.className = 'connection-card';
        
        const initials = connection.name.split(' ').map(n => n[0]).join('');
        
        card.innerHTML = `
            <div class="connection-header">
                <div class="connection-avatar">${initials}</div>
                <div class="connection-info">
                    <h4>${connection.name}</h4>
                    <p>${connection.location} • ${connection.age}</p>
                </div>
            </div>
            <div class="connection-tags">
                ${connection.interests.map(interest => `<span class="tag">${interest}</span>`).join('')}
                <span class="tag">${connection.mutualFriends} mutual friends</span>
                <span class="tag">${connection.profileStrength} profile</span>
            </div>
            <div class="connection-actions">
                <button class="btn-secondary" onclick="friendFinder.sendFriendRequest(${connection.id})">
                    <i class="fas fa-user-plus"></i> Send Request
                </button>
                <button class="btn-secondary" onclick="friendFinder.sendMessage(${connection.id})">
                    <i class="fas fa-comment"></i> Message
                </button>
            </div>
        `;
        
        return card;
    }

    sendFriendRequest(connectionId) {
        if (this.todayRequests >= 15) {
            this.showNotification('Daily limit reached. Wait until tomorrow to send more requests.', 'warning');
            return;
        }
        
        this.todayRequests++;
        this.updateTracker();
        this.saveData();
        
        this.showNotification('Friend request sent successfully!', 'success');
        
        // Simulate response after some time
        setTimeout(() => {
            if (Math.random() > 0.3) { // 70% acceptance rate
                this.weeklyConnections++;
                this.responseRate = Math.round((this.weeklyConnections / this.todayRequests) * 100);
                this.updateTracker();
                this.saveData();
            }
        }, Math.random() * 300000 + 60000); // 1-6 minutes
    }

    sendMessage(connectionId) {
        if (this.todayMessages >= 20) {
            this.showNotification('Daily message limit reached. Wait until tomorrow to send more messages.', 'warning');
            return;
        }
        
        this.todayMessages++;
        this.updateTracker();
        this.saveData();
        
        this.showNotification('Message sent successfully!', 'success');
    }

    updateTracker() {
        const todayRequestsEl = document.getElementById('todayRequests');
        const todayMessagesEl = document.getElementById('todayMessages');
        const weeklyConnectionsEl = document.getElementById('weeklyConnections');
        const responseRateEl = document.getElementById('responseRate');
        
        if (todayRequestsEl) todayRequestsEl.textContent = this.todayRequests;
        if (todayMessagesEl) todayMessagesEl.textContent = this.todayMessages;
        if (weeklyConnectionsEl) weeklyConnectionsEl.textContent = this.weeklyConnections;
        if (responseRateEl) responseRateEl.textContent = this.responseRate + '%';
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${this.getNotificationIcon(type)}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 500;
            animation: slideInRight 0.3s ease-out;
        `;
        
        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    getNotificationColor(type) {
        const colors = {
            success: '#4caf50',
            error: '#f44336',
            warning: '#ff9800',
            info: '#2196f3'
        };
        return colors[type] || '#2196f3';
    }

    // Reset daily counters (call this at midnight)
    resetDailyCounters() {
        this.todayRequests = 0;
        this.todayMessages = 0;
        this.updateTracker();
        this.saveData();
    }
}

// Initialize the application
let friendFinder;

document.addEventListener('DOMContentLoaded', () => {
    friendFinder = new FriendFinderAssistant();
    
    // Reset daily counters at midnight
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const timeUntilMidnight = tomorrow - now;
    
    setTimeout(() => {
        friendFinder.resetDailyCounters();
        // Reset every 24 hours
        setInterval(() => friendFinder.resetDailyCounters(), 24 * 60 * 60 * 1000);
    }, timeUntilMidnight);
});

// Add some helpful tips and strategies
const tips = [
    "💡 Focus on mutual friends - they're more likely to accept your request",
    "💡 Send personalized messages explaining why you want to connect",
    "💡 Engage with their posts before sending a friend request",
    "💡 Join relevant Facebook groups to find people with similar interests",
    "💡 Use the 'People You May Know' feature strategically",
    "💡 Don't send too many requests at once - space them out",
    "💡 Focus on quality connections rather than quantity",
    "💡 Be patient - building genuine connections takes time"
];

// Display random tips
setInterval(() => {
    const tip = tips[Math.floor(Math.random() * tips.length)];
    if (friendFinder && Math.random() > 0.7) { // 30% chance every interval
        friendFinder.showNotification(tip, 'info');
    }
}, 300000); // Every 5 minutes