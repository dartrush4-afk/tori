/**
 * ==========================================
 * DARK WARRIOR ARENA - ETERNAL WAR
 * Полнофункциональная браузерная игра MMO Arena
 * ==========================================
 */

// ===== КОНФИГУРАЦИЯ ИГРЫ =====
const CONFIG = {
    mapWidth: 6000,
    mapHeight: 6000,
    maxEnemies: 20,
    botsPerWave: 10,
    bossSpawnTime: 600000, // 10 минут
    difficultyMultiplier: 1,
    biomes: [
        { x: 0, y: 0, width: 1560, height: 750, name: 'Руины города', color: '#333333' },
        { x: 1560, y: 0, width: 1560, height: 750, name: 'Пустоши', color: '#4a4a2a' },
        { x: 3120, y: 0, width: 1560, height: 750, name: 'Военная база', color: '#2a3a4a' },
        { x: 4680, y: 0, width: 1560, height: 750, name: 'Промышленный район', color: '#3a3a3a' },
        { x: 0, y: 750, width: 1560, height: 750, name: 'Заражённые территории', color: '#4a2a4a' },
        { x: 1560, y: 750, width: 3120, height: 1500, name: 'Центральная арена', color: '#1a1a1a' },
    ]
};

// ===== КЛАССЫ ИГРОВЫХ ОБЪЕКТОВ =====

/**
 * Базовый класс для всех живых существ
 */
class Creature {
    constructor(x, y, config = {}) {
        this.x = x;
        this.y = y;
        this.width = config.width || 20;
        this.height = config.height || 20;
        this.velocityX = 0;
        this.velocityY = 0;
        this.maxHealth = config.maxHealth || 100;
        this.health = this.maxHealth;
        this.speed = config.speed || 2;
        this.angle = 0;
        this.color = config.color || '#666666';
        this.faction = config.faction || 'neutral';
    }
    
    takeDamage(amount) {
        this.health -= amount;
        return this.health <= 0;
    }
    
    regenerate(amount) {
        this.health = Math.min(this.health + amount, this.maxHealth);
    }
    
    update(deltaTime = 1) {
        this.x += this.velocityX * this.speed;
        this.y += this.velocityY * this.speed;
        this.x = Math.max(this.width / 2, Math.min(CONFIG.mapWidth - this.width / 2, this.x));
        this.y = Math.max(this.height / 2, Math.min(CONFIG.mapHeight - this.height / 2, this.y));
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
        
        if (this.health < this.maxHealth) {
            ctx.fillStyle = '#8b0000';
            ctx.fillRect(-this.width / 2, -this.height / 2 - 10, this.width, 5);
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(-this.width / 2, -this.height / 2 - 10, (this.health / this.maxHealth) * this.width, 5);
        }
        ctx.restore();
    }
}

/**
 * Класс игрока
 */
class Player extends Creature {
    constructor(x, y) {
        super(x, y, {
            width: 50,
            height: 50,
            maxHealth: 100,
            speed: 3.0,
            color: '#00ff00',
            faction: 'empire'
        });
        
        this.level = 1;
        this.experience = 0;
        this.experienceToLevel = 100;
        this.kills = 0;
        this.statPoints = 0;
        this.currentClass = 0;
        
        this.stats = {
            damageMultiplier: 1.0,
            maxHealth: 100,
            speed: 3.0,
            regeneration: 0.1,
            reloadSpeed: 1.0
        };
        
        // 4 Вида оружия
        this.weapons = [
            { name: 'Нож', type: 'melee', damage: 2005, fireRate: 15, maxAmmo: Infinity, currentAmmo: Infinity, distance: 80 },
            { name: 'Пистолет', type: 'ranged', damage: 15, fireRate: 20, maxAmmo: 12, currentAmmo: 12, reloadSpeed: 1.0 },
            { name: 'Штурмовая винтовка', type: 'ranged', damage: 24, fireRate: 8, maxAmmo: 30, currentAmmo: 30, reloadSpeed: 2.0 },
            { name: 'Граната', type: 'throwable', damage: 120, fireRate: 60, maxAmmo: 3, currentAmmo: 3 }
        ];
        this.currentWeaponIndex = 1; // Старт с пистолетом
        
        this.reloadTimer = 0;
        this.shootTimer = 0;
        
        this.classes = [
            { name: 'Новобранец', icon: '🎖️', requirements: 0 },
            { name: 'Штурмовик', icon: '🎯', requirements: 2 },
            { name: 'Ветеран', icon: '⚡', requirements: 5 },
            { name: 'Элитный гвардеец', icon: '👑', requirements: 10 },
            { name: 'Тяжёлый штурмовик', icon: '🛡️', requirements: 15 },
            { name: 'Псайкер', icon: '🔮', requirements: 20 },
            { name: 'Терминатор', icon: '🤖', requirements: 25 },
            { name: 'Герой Империума', icon: '⚔️', requirements: 30 },
            { name: 'Полубожественный воин', icon: '✨', requirements: 40 }
        ];
        
        this.loadProgress();
    }
    
    addExperience(amount) {
        this.experience += amount;
        while (this.experience >= this.experienceToLevel) {
            this.levelUp();
        }
    }
    
    levelUp() {
        this.level++;
        this.experience -= this.experienceToLevel;
        this.experienceToLevel = Math.floor(100 * Math.pow(1.1, this.level - 1));
        this.statPoints += 1;
        
        this.checkEvolution();
        showNotification(`⭐ Уровень ${this.level}! +1 очко улучшения`, 'level-up');
    }
    
    checkEvolution() {
        if (this.currentClass < this.classes.length - 1) {
            const nextClass = this.classes[this.currentClass + 1];
            if (this.level >= nextClass.requirements) {
                this.currentClass++;
                this.maxHealth *= 1.2;
                this.health = this.maxHealth;
                this.stats.maxHealth = this.maxHealth;
                showNotification(`🚀 Эволюция! ${nextClass.name} ${nextClass.icon}`, 'level-up');
            }
        }
    }
    
    upgradeStat(statName) {
        if (this.statPoints > 0) {
            switch (statName) {
                case 'damage':
                    this.stats.damageMultiplier += 0.15;
                    break;
                case 'maxHealth':
                    this.stats.maxHealth += 20;
                    this.maxHealth += 20;
                    this.health += 20;
                    break;
                case 'speed':
                    this.stats.speed += 0.2;
                    this.speed += 0.2;
                    break;
                case 'regeneration':
                    this.stats.regeneration += 0.1;
                    break;
                case 'reloadSpeed':
                    this.stats.reloadSpeed += 0.15;
                    break;
            }
            this.statPoints--;
        }
    }
    
    shoot(targetX, targetY) {
        const weapon = this.weapons[this.currentWeaponIndex];
        
        if (this.shootTimer > 0 || this.reloadTimer > 0) return;
        
        // Проверка патронов для огнестрела и гранат
        if (weapon.type !== 'melee' && weapon.maxAmmo !== Infinity && weapon.currentAmmo <= 0) {
            this.reload();
            return;
        }

        const angle = Math.atan2(targetY - this.y, targetX - this.x);
        this.shootTimer = weapon.fireRate;
        const finalDamage = weapon.damage * this.stats.damageMultiplier;

        // 1. ЛОГИКА НОЖА (Ближний бой)
        if (weapon.type === 'melee') {
            createMuzzleFlash(this.x + Math.cos(angle) * 40, this.y + Math.sin(angle) * 40, angle);
            
            enemies.forEach(enemy => {
                const dist = Math.hypot(enemy.x - this.x, enemy.y - this.y);
                if (dist <= weapon.distance) {
                    const enemyAngle = Math.atan2(enemy.y - this.y, enemy.x - this.x);
                    if (Math.abs(angle - enemyAngle) < 1.2) { 
                        if (enemy.takeDamage(finalDamage)) {
                            const xpGain = enemy.type === 'boss' ? 100 : 15;
                            this.addExperience(xpGain);
                            this.kills++;
                            createExplosion(enemy.x, enemy.y, '#ff4444');
                            showNotification(`💥 Зарезал! +${xpGain} опыта`, 'kill');
                        }
                    }
                }
            });
        }
        
        // 2. ЛОГИКА ОГНЕСТРЕЛА (Пистолет, Винтовка)
        else if (weapon.type === 'ranged') {
            weapon.currentAmmo--;
            
            const forwardOffset = 92; 
            const rightOffset = 22; 
            
            const spawnX = this.x + Math.cos(angle) * forwardOffset - Math.sin(angle) * rightOffset;
            const spawnY = this.y + Math.sin(angle) * forwardOffset + Math.cos(angle) * rightOffset;
            
            const projectile = new Projectile(spawnX, spawnY, angle, finalDamage, 'player');
            projectiles.push(projectile);
            
            createMuzzleFlash(spawnX, spawnY, angle);
        }
        
        // 3. ЛОГИКА ГРАНАТЫ
        else if (weapon.type === 'throwable') {
            weapon.currentAmmo--;
            
            const dist = Math.min(350, Math.hypot(targetY - this.y, targetX - this.x));
            const throwX = this.x + Math.cos(angle) * dist;
            const throwY = this.y + Math.sin(angle) * dist;
            
            setTimeout(() => {
                createExplosion(throwX, throwY, '#ffaa00');
                enemies.forEach(enemy => {
                    if (Math.hypot(enemy.x - throwX, enemy.y - throwY) < 130) {
                        if (enemy.takeDamage(finalDamage)) {
                            const xpGain = enemy.type === 'boss' ? 100 : 15;
                            this.addExperience(xpGain);
                            this.kills++;
                        }
                    }
                });
            }, 600);
        }
        
        updatePlayerInfo();
    }
    
    reload() {
        const weapon = this.weapons[this.currentWeaponIndex];
        if (weapon.type === 'melee' || weapon.currentAmmo === weapon.maxAmmo) return;
        
        if (this.reloadTimer <= 0) {
            const baseReloadTime = (weapon.reloadSpeed || 1.5) * 45; 
            this.reloadTimer = baseReloadTime / this.stats.reloadSpeed;
            showNotification(`🔄 Перезарядка: ${weapon.name}...`, 'reload');
        }
    }
    
    update(deltaTime = 1) {
        super.update(deltaTime);
        
        if (this.shootTimer > 0) this.shootTimer--;
        
        if (this.reloadTimer > 0) {
            this.reloadTimer--;
            if (this.reloadTimer <= 0) {
                this.weapons[this.currentWeaponIndex].currentAmmo = this.weapons[this.currentWeaponIndex].maxAmmo;
                updatePlayerInfo();
            }
        }
        
        if (this.health < this.maxHealth) {
            this.regenerate(this.stats.regeneration);
        }
        
        return this.health > 0;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.rotate(-Math.PI / 2);

        ctx.fillStyle = '#4a5d4e';   
        ctx.strokeStyle = '#2d3b30'; 
        ctx.lineWidth = 2.5;

        const armWidth = 12;         
        const armLength = 25;        
        const armSpread = 18;        
        const armForwardOffset = 10; 

        this.drawArm(ctx, -armSpread, armForwardOffset, armWidth, armLength);
        this.drawArm(ctx, armSpread, armForwardOffset, armWidth, armLength);

        if (playerImage && playerImage.complete) {
            ctx.drawImage(playerImage, -this.width, -this.width, this.width * 2, this.width * 2);
        } else {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(0, 0, this.width / 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }

        ctx.rotate(Math.PI / 2);
        ctx.rotate(Math.PI / 2);

        const weaponForwardOffset = 25; 
        ctx.translate(0, -weaponForwardOffset);

        const weapon = this.weapons[this.currentWeaponIndex];
        
        if (weapon.name === 'Нож' && knifeImage && knifeImage.complete) {
            const knifeWidth = 30;
            const knifeHeight = 50;
            ctx.drawImage(knifeImage, -knifeWidth / 12, -knifeHeight + 5, knifeWidth, knifeHeight);
        } else if (weapon.name === 'Пистолет' && pistolImage && pistolImage.complete) {
            // Отрисовка нового спрайта пистолета
            const pistolWidth = 80;
            const pistolHeight = 60;
            ctx.drawImage(pistolImage, -pistolWidth / 3, -pistolHeight + 20, pistolWidth, pistolHeight);
        } else if (weapon.name === 'Штурмовая винтовка' && gunImage && gunImage.complete) {
            const gunWidth = 150;
            const gunHeight = 100;
            ctx.drawImage(gunImage, -gunWidth / 3, -gunHeight + 30, gunWidth, gunHeight);
        } else {
            // Рисуем заглушки разного оружия, если картинки нет или это нож/граната
            ctx.fillStyle = '#333333';
            if (weapon.name === 'Нож') {
                ctx.fillStyle = '#cccccc';
                ctx.fillRect(-3, -30, 6, 35);
            } else if (weapon.name === 'Граната') {
                ctx.fillStyle = '#115511';
                ctx.beginPath();
                ctx.arc(0, -15, 10, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-4, -50, 8, 60); 
            }
        }

        ctx.restore();

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.fillStyle = '#8b0000';
        ctx.fillRect(-this.width / 2, -this.height / 2 - 15, this.width, 5);
        ctx.fillStyle = '#00ff00';
        ctx.fillRect(-this.width / 2, -this.height / 2 - 15, (this.health / this.maxHealth) * this.width, 5);
        ctx.restore();
    }

    drawArm(ctx, offsetX, offsetY, width, length) {
        ctx.beginPath();
        ctx.arc(offsetX, offsetY + length - width / 2, width / 2, 0, Math.PI, false);
        ctx.lineTo(offsetX - width / 2, offsetY);
        ctx.lineTo(offsetX + width / 2, offsetY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
    
    saveProgress() {
        const progress = {
            level: this.level,
            experience: this.experience,
            kills: this.kills,
            currentClass: this.currentClass,
            stats: this.stats
        };
        localStorage.setItem('darkWarriorProgress', JSON.stringify(progress));
    }
    
    loadProgress() {
        const saved = localStorage.getItem('darkWarriorProgress');
        if (saved) {
            try {
                const progress = JSON.parse(saved);
                this.level = progress.level || 1;
                this.experience = progress.experience || 0;
                this.kills = progress.kills || 0;
                this.currentClass = progress.currentClass || 0;
                this.stats = { ...this.stats, ...progress.stats };
                
                this.maxHealth = this.stats.maxHealth;
                this.health = this.maxHealth;
                this.speed = this.stats.speed;
            } catch (e) {
                console.log('Ошибка загрузки прогресса');
            }
        }
    }
}

/**
 * Класс противника (бот)
 */
class Enemy extends Creature {
    constructor(x, y, type = 'normal') {
        const configs = {
            normal: { width: 20, height: 20, maxHealth: 30, speed: 1.5, color: '#ff4444', damage: 5, icon: '👹' },
            mutant: { width: 25, height: 25, maxHealth: 50, speed: 2, color: '#ff6666', damage: 8, icon: '👾' },
            demon: { width: 30, height: 30, maxHealth: 80, speed: 2.5, color: '#cc0000', damage: 12, icon: '😈' },
            robot: { width: 22, height: 22, maxHealth: 60, speed: 2.2, color: '#666699', damage: 10, icon: '🤖' },
            boss: { width: 50, height: 50, maxHealth: 500, speed: 1.8, color: '#ff0000', damage: 25, icon: '👑' }
        };
        
        const config = configs[type] || configs.normal;
        super(x, y, { ...config, faction: 'chaos' });
        
        this.type = type;
        this.aiTimer = 0;
        this.shootTimer = 0;
        this.targetPlayer = null;
        this.groupId = Math.floor(Math.random() * 5);
        this.damage = config.damage;
        this.icon = config.icon;
    }
    
    updateAI(playerInstance, allEnemies) {
        if (!this.targetPlayer || this.targetPlayer.health <= 0) {
            const distance = Math.hypot(playerInstance.x - this.x, playerInstance.y - this.y);
            if (distance < 300) {
                this.targetPlayer = playerInstance;
            }
        }
        
        if (this.targetPlayer && this.targetPlayer.health > 0) {
            const dx = this.targetPlayer.x - this.x;
            const dy = this.targetPlayer.y - this.y;
            const distance = Math.hypot(dx, dy);
            
            if (distance > 5) {
                this.velocityX = dx / distance;
                this.velocityY = dy / distance;
                
                if (distance < 250 && this.shootTimer <= 0) {
                    this.shootAtTarget(this.targetPlayer);
                    this.shootTimer = 40; 
                }
            } else {
                this.velocityX = 0;
                this.velocityY = 0;
            }
        } else {
            this.aiTimer++;
            if (this.aiTimer > 120) {
                this.velocityX = (Math.random() - 0.5) * 2;
                this.velocityY = (Math.random() - 0.5) * 2;
                this.aiTimer = 0;
            }
        }
        
        projectiles.forEach(proj => {
            if (proj.owner !== 'enemy' && Math.hypot(proj.x - this.x, proj.y - this.y) < 50) {
                this.velocityX = (this.x - proj.x) / 50;
                this.velocityY = (this.y - proj.y) / 50;
            }
        });
        
        if (this.shootTimer > 0) this.shootTimer--;
    }
    
    shootAtTarget(target) {
        const angle = Math.atan2(target.y - this.y, target.x - this.x);
        const noise = (Math.random() - 0.5) * 0.3;
        
        projectiles.push(new Projectile(
            this.x + Math.cos(angle) * 10,
            this.y + Math.sin(angle) * 10,
            angle + noise,
            this.damage,
            'enemy'
        ));
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(0, 0, this.width / 2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#ff8888';
        ctx.lineWidth = 1;
        ctx.stroke();
        
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.icon, 0, 0);
        
        ctx.fillStyle = '#8b0000';
        ctx.fillRect(-this.width / 2, -this.height / 2 - 15, this.width, 4);
        ctx.fillStyle = '#ff4444';
        ctx.fillRect(-this.width / 2, -this.height / 2 - 15, (this.health / this.maxHealth) * this.width, 4);
        
        ctx.restore();
    }
}

/**
 * Класс снаряда
 */
class Projectile {
    constructor(x, y, angle, damage, owner) {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.damage = damage;
        this.owner = owner; 
        this.speed = 10;
        this.lifetime = 120;
        this.color = owner === 'player' ? '#00ff00' : '#ff4444';
        this.radius = owner === 'player' ? 3 : 2;
        this.trail = [];
    }
    
    update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.lifetime--;
        
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > 8) {
            this.trail.shift();
        }
        
        return this.lifetime > 0 && 
               this.x > 0 && this.x < CONFIG.mapWidth &&
               this.y > 0 && this.y < CONFIG.mapHeight;
    }
    
    draw(ctx) {
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        this.trail.forEach((point, index) => {
            if (index === 0) ctx.moveTo(point.x, point.y);
            else ctx.lineTo(point.x, point.y);
        });
        ctx.stroke();
        
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

/**
 * Класс частицы эффектов
 */
class Particle {
    constructor(x, y, vx, vy, color, lifetime) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.color = color;
        this.lifetime = lifetime;
        this.maxLifetime = lifetime;
        this.radius = Math.random() * 3 + 1;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.05; 
        this.lifetime--;
        return this.lifetime > 0;
    }
    
    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.lifetime / this.maxLifetime;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

// ===== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ =====
let canvas, ctx;
let player;
let enemies = [];
let projectiles = [];
let particles = [];
let camera = { x: 0, y: 0 };
let gameRunning = false;
let gameMode = 'arena';
let currentWave = 0;
let bossSpawned = false;
let bossTimer = 0;
let leaderboard = [];
let isMouseDown = false; 
let mouseXCurrent = 0;
let mouseYCurrent = 0;

const keys = { w: false, a: false, s: false, d: false, shift: false };
let playerImage = null;
let gunImage = null;
let knifeImage = null;
let pistolImage = null; // Новая переменная для пистолета

// ===== ИНИЦИАЛИЗАЦИЯ ИГРЫ =====
document.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('game-canvas');
    ctx = canvas.getContext('2d');
    
    enemies = [];
    projectiles = [];
    particles = [];
    
    playerImage = new Image();
    playerImage.src = 'hero1.png';
    
    gunImage = new Image();
    gunImage.src = 'gun-ak.png';
    
    knifeImage = new Image();
    knifeImage.src = 'knife.png';
    
    pistolImage = new Image(); // Загрузка спрайта пистолета
    pistolImage.src = 'pist1.png';
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    setupInputHandlers();
    setupMenuHandlers();
});

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function setupInputHandlers() {
    document.addEventListener('keydown', (e) => {
        const code = e.code;
        
        if (code === 'KeyW') keys.w = true;
        if (code === 'KeyA') keys.a = true;
        if (code === 'KeyS') keys.s = true;
        if (code === 'KeyD') keys.d = true;
        if (code === 'ShiftLeft' || code === 'ShiftRight') keys.shift = true;
        
        if (code === 'KeyU' && gameRunning) toggleUpgradeMenu();
        if (code === 'KeyR' && gameRunning && player) player.reload();
        
        if (code === 'Digit1') selectWeapon(0);
        if (code === 'Digit2') selectWeapon(1);
        if (code === 'Digit3') selectWeapon(2);
        if (code === 'Digit4') selectWeapon(3);
    });
    
    document.addEventListener('keyup', (e) => {
        const code = e.code;
        
        if (code === 'KeyW') keys.w = false;
        if (code === 'KeyA') keys.a = false;
        if (code === 'KeyS') keys.s = false;
        if (code === 'KeyD') keys.d = false;
        if (code === 'ShiftLeft' || code === 'ShiftRight') keys.shift = false;
    });
    
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouseXCurrent = e.clientX - rect.left;
        mouseYCurrent = e.clientY - rect.top;
    });
    
    window.addEventListener('mousedown', (e) => {
        if (!gameRunning || e.target.closest('#upgrade-menu') || e.target.tagName === 'BUTTON') return;
        if (e.button === 0) isMouseDown = true;
    });
    
    window.addEventListener('mouseup', () => {
        isMouseDown = false;
    });
}

function setupMenuHandlers() {
    document.getElementById('start-game-btn').addEventListener('click', () => {
        document.getElementById('main-menu').classList.add('hidden');
        document.getElementById('mode-menu').classList.remove('hidden');
    });
    
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            gameMode = btn.dataset.mode;
            document.getElementById('mode-menu').classList.add('hidden');
            startGameSession();
        });
    });
    
    document.getElementById('close-upgrade-menu').addEventListener('click', () => {
        document.getElementById('upgrade-menu').classList.add('hidden');
    });
    
    document.getElementById('respawn-btn').addEventListener('click', () => {
        document.getElementById('death-screen').classList.add('hidden');
        respawnPlayer();
    });
}

function startGameSession() {
    enemies = [];
    projectiles = [];
    particles = [];
    
    currentWave = 1;
    bossSpawned = false;
    bossTimer = CONFIG.bossSpawnTime;
    
    player = new Player(CONFIG.mapWidth / 2, CONFIG.mapHeight / 2);
    gameRunning = true;
    
    if (gameMode === 'survival') {
        document.getElementById('wave-counter').classList.remove('hidden');
    }
    
    // ИСПРАВЛЕНИЕ: Спавним начальных врагов для обычного режима arena
    if (gameMode === 'arena') {
        spawnEnemies(CONFIG.maxEnemies);
    }
    
    requestAnimationFrame(gameLoop);
}

function spawnEnemies(count) {
    const types = ['normal', 'mutant', 'demon', 'robot'];
    for (let i = 0; i < count; i++) {
        let x, y;
        let attempts = 0;
        do {
            x = Math.random() * CONFIG.mapWidth;
            y = Math.random() * CONFIG.mapHeight;
            attempts++;
        } while (Math.hypot(x - player.x, y - player.y) < 300 && attempts < 10);
        
        const type = types[Math.floor(Math.random() * types.length)];
        enemies.push(new Enemy(x, y, type));
    }
}

function spawnBoss() {
    const side = Math.floor(Math.random() * 4);
    let x, y;
    switch (side) {
        case 0: x = CONFIG.mapWidth / 2; y = 100; break;
        case 1: x = CONFIG.mapWidth - 100; y = CONFIG.mapHeight / 2; break;
        case 2: x = CONFIG.mapWidth / 2; y = CONFIG.mapHeight - 100; break;
        case 3: x = 100; y = CONFIG.mapHeight / 2; break;
    }
    enemies.push(new Enemy(x, y, 'boss'));
    bossSpawned = true;
    
    const warning = document.getElementById('boss-warning');
    warning.classList.remove('hidden');
    setTimeout(() => warning.classList.add('hidden'), 3000);
}

function respawnPlayer() {
    const px = Math.random() * CONFIG.mapWidth;
    const py = Math.random() * CONFIG.mapHeight;
    player = new Player(px, py);
    gameRunning = true;
    
    // Перезапуск врагов при респавне в режиме arena
    if (gameMode === 'arena') {
        enemies = [];
        spawnEnemies(CONFIG.maxEnemies);
    }
}

function toggleUpgradeMenu() {
    const menu = document.getElementById('upgrade-menu');
    menu.classList.toggle('hidden');
    updateUpgradeMenu();
}

function selectWeapon(index) {
    if (!player || index < 0 || index >= player.weapons.length) return;
    player.currentWeaponIndex = index;
    player.reloadTimer = 0; 
    updatePlayerInfo();
    showNotification(`🔫 Выбрано: ${player.weapons[index].name}`);
}

function updatePlayerInfo() {
    if (!player) return;
    const classInfo = player.classes[player.currentClass];
    document.getElementById('player-class').textContent = `Класс: ${classInfo.icon} ${classInfo.name}`;
    document.getElementById('player-kills').textContent = `Убийств: ${player.kills}`;
    
    const wp = player.weapons[player.currentWeaponIndex];
    const ammoDisp = wp.maxAmmo === Infinity ? '∞' : `${wp.currentAmmo} / ${wp.maxAmmo}`;
    document.getElementById('player-weapon').textContent = `Оружие: ${wp.name} (${ammoDisp})`;
    
    const healthPercent = (player.health / player.maxHealth) * 100;
    document.getElementById('health-bar').style.width = healthPercent + '%';
    document.getElementById('health-text').textContent = `${Math.ceil(player.health)} / ${player.maxHealth}`;
    
    const expPercent = (player.experience / player.experienceToLevel) * 100;
    document.getElementById('experience-bar').style.width = expPercent + '%';
    document.getElementById('level-text').textContent = `Уровень ${player.level} (${player.statPoints} очков)`;
}

function updateUpgradeMenu() {
    if (!player) return;
    document.getElementById('points-available').textContent = player.statPoints;
    document.getElementById('damage-value').textContent = `x${player.stats.damageMultiplier.toFixed(2)}`;
    document.getElementById('max-health-value').textContent = player.stats.maxHealth;
    document.getElementById('speed-value').textContent = player.stats.speed.toFixed(1);
    document.getElementById('regeneration-value').textContent = player.stats.regeneration.toFixed(2);
    document.getElementById('reload-speed-value').textContent = `x${player.stats.reloadSpeed.toFixed(2)}`;
}

function upgradeStat(statName) {
    player.upgradeStat(statName);
    updateUpgradeMenu();
    updatePlayerInfo();
}

function updateLeaderboard() {
    if (!player) return;
    leaderboard = [{ name: `Воин ${player.level}`, kills: player.kills, level: player.level }];
    const list = document.getElementById('leaderboard-list');
    if (list) {
        list.innerHTML = '';
        leaderboard.forEach((entry, index) => {
            const li = document.createElement('li');
            li.innerHTML = `<span>${index + 1}. ${entry.name}</span> <span>${entry.kills}</span>`;
            list.appendChild(li);
        });
    }
}

function showNotification(text, type = 'default') {
    const container = document.getElementById('notifications');
    if (!container) return;
    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    notif.innerHTML = text;
    container.appendChild(notif);
    
    setTimeout(() => {
        notif.style.opacity = '0';
        setTimeout(() => notif.remove(), 300);
    }, 2000);
}

function createMuzzleFlash(x, y, angle) {
    for (let i = 0; i < 5; i++) {
        const particleAngle = angle + (Math.random() - 0.5) * 0.5;
        particles.push(new Particle(
            x + Math.cos(particleAngle) * 5,
            y + Math.sin(particleAngle) * 5,
            Math.cos(particleAngle) * 2,
            Math.sin(particleAngle) * 2,
            '#ffaa00',
            15
        ));
    }
}

function createExplosion(x, y, color = '#ff4444') {
    for (let i = 0; i < 20; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        particles.push(new Particle(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, color, 30));
    }
}

/**
 * Основной игровой цикл
 */
function gameLoop() {
    if (gameRunning && player) {
        player.velocityX = 0;
        player.velocityY = 0;
        
        if (keys.w) player.velocityY = -1;
        if (keys.s) player.velocityY = 1;
        if (keys.a) player.velocityX = -1;
        if (keys.d) player.velocityX = 1;
        
        const length = Math.hypot(player.velocityX, player.velocityY);
        if (length > 0) {
            player.velocityX /= length;
            player.velocityY /= length;
        }
        
        player.angle = Math.atan2((mouseYCurrent + camera.y) - player.y, (mouseXCurrent + camera.x) - player.x);

        if (isMouseDown) {
            player.shoot(mouseXCurrent + camera.x, mouseYCurrent + camera.y);
        }
        
        if (!player.update()) {
            gameRunning = false;
            document.getElementById('death-screen').classList.remove('hidden');
            document.getElementById('death-level').textContent = player.level;
            document.getElementById('death-kills').textContent = player.kills;
            document.getElementById('death-class').textContent = player.classes[player.currentClass].name;
        }
        
        enemies = enemies.filter(enemy => {
            enemy.updateAI(player, enemies);
            enemy.update();
            return enemy.health > 0;
        });
        
        projectiles = projectiles.filter(proj => {
            if (!proj.update()) return false;
            
            let hit = false;
            if (proj.owner === 'player') {
                for (let j = enemies.length - 1; j >= 0; j--) {
                    const enemy = enemies[j];
                    if (Math.hypot(proj.x - enemy.x, proj.y - enemy.y) < enemy.width / 2 + proj.radius) {
                        hit = true;
                        if (enemy.takeDamage(proj.damage)) {
                            const xpGain = enemy.type === 'boss' ? 50 : 10;
                            player.addExperience(xpGain);
                            player.kills++;
                            createExplosion(enemy.x, enemy.y, '#ff4444');
                            showNotification(`💥 Убийство! +${xpGain} опыта`, 'kill');
                        } else {
                            createExplosion(proj.x, proj.y, '#ffaa00');
                        }
                        break;
                    }
                }
            }
            
            if (!hit && proj.owner === 'enemy') {
                if (Math.hypot(proj.x - player.x, proj.y - player.y) < player.width / 2 + proj.radius) {
                    hit = true;
                    player.takeDamage(proj.damage);
                    createExplosion(proj.x, proj.y, '#ff0000');
                }
            }
            
            return !hit;
        });
        
        particles = particles.filter(p => p.update());
        
        if (gameMode === 'survival') {
            bossTimer -= 16.66; 
            if (bossTimer <= 0 && !bossSpawned) {
                spawnBoss();
                bossTimer = CONFIG.bossSpawnTime;
            }
        }
        
        // ИСПРАВЛЕНИЕ: Логика циклического спавна врагов для обоих режимов
        if (gameMode === 'survival' && enemies.length === 0) {
            currentWave++;
            const waveEl = document.getElementById('current-wave');
            if (waveEl) waveEl.textContent = currentWave;
            spawnEnemies(Math.floor(CONFIG.botsPerWave * (1 + currentWave * 0.5)));
            bossSpawned = false;
        } else if (gameMode === 'arena' && enemies.length < CONFIG.maxEnemies / 2) {
            // Если в обычном режиме перебита половина врагов, доспавниваем новых
            spawnEnemies(CONFIG.maxEnemies - enemies.length);
        }
        
        camera.x = player.x - canvas.width / 2;
        camera.y = player.y - canvas.height / 2;
        
        updatePlayerInfo();
        updateLeaderboard();
    }
    
    draw();
    requestAnimationFrame(gameLoop);
}

function draw() {
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    drawMap();
    
    ctx.save();
    ctx.translate(-camera.x, -camera.y);
    
    enemies.forEach(enemy => enemy.draw(ctx));
    projectiles.forEach(proj => proj.draw(ctx));
    particles.forEach(particle => particle.draw(ctx));
    
    if (player && gameRunning) {
        player.draw(ctx);
        
        const aimLength = 30;
        const aimX = player.x + Math.cos(player.angle) * aimLength;
        const aimY = player.y + Math.sin(player.angle) * aimLength;
        
        ctx.strokeStyle = '#00ff0066';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(player.x, player.y);
        ctx.lineTo(aimX, aimY);
        ctx.stroke();
        
        ctx.fillStyle = '#00ff0033';
        ctx.beginPath();
        ctx.arc(aimX, aimY, 5, 0, Math.PI * 2);
        ctx.fill();
    }
    
    ctx.restore();
    drawMinimap();
}

function drawMap() {
    CONFIG.biomes.forEach(biome => {
        if (biome.x + biome.width > camera.x &&
            biome.x < camera.x + canvas.width &&
            biome.y + biome.height > camera.y &&
            biome.y < camera.y + canvas.height) {
            
            ctx.fillStyle = biome.color;
            ctx.fillRect(biome.x - camera.x, biome.y - camera.y, biome.width, biome.height);
            
            ctx.strokeStyle = '#ffffff33';
            ctx.lineWidth = 1;
            ctx.strokeRect(biome.x - camera.x, biome.y - camera.y, biome.width, biome.height);
            
            ctx.fillStyle = '#ffffff44';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(biome.name, biome.x + biome.width / 2 - camera.x, biome.y + biome.height / 2 - camera.y);
        }
    });
}

function drawMinimap() {
    const minimapCanvas = document.getElementById('minimap');
    if (!minimapCanvas) return;
    
    const miniCtx = minimapCanvas.getContext('2d');
    const scale = minimapCanvas.width / CONFIG.mapWidth;
    
    miniCtx.fillStyle = '#1a1a1a';
    miniCtx.fillRect(0, 0, minimapCanvas.width, minimapCanvas.height);
    
    miniCtx.strokeStyle = '#8b0000';
    miniCtx.lineWidth = 2;
    miniCtx.strokeRect(0, 0, minimapCanvas.width, minimapCanvas.height);
    
    if (player) {
        miniCtx.fillStyle = '#00ff00';
        miniCtx.beginPath();
        miniCtx.arc(player.x * scale, player.y * scale, 3, 0, Math.PI * 2);
        miniCtx.fill();
    }
    
    miniCtx.fillStyle = '#ff4444';
    enemies.forEach(enemy => {
        miniCtx.beginPath();
        miniCtx.arc(enemy.x * scale, enemy.y * scale, 2, 0, Math.PI * 2);
        miniCtx.fill();
    });
    
    miniCtx.strokeStyle = '#00ff0044';
    miniCtx.lineWidth = 1;
    miniCtx.strokeRect(camera.x * scale, camera.y * scale, canvas.width * scale, canvas.height * scale);
}

// ===== АВТОСОХРАНЕНИЕ =====
setInterval(() => {
    if (player && gameRunning) {
        player.saveProgress();
    }
}, 30000);