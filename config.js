/**
 * ==========================================
 * CONFIGURATION FILE - Расширяемая конфигурация игры
 * ==========================================
 * 
 * Этот файл содержит все настраиваемые параметры игры
 * и позволяет легко добавлять новые элементы без изменения основного кода.
 * 
 * ВАЖНО: Эта конфигурация импортируется в game.js
 * Помните о правильном синтаксисе JSON-like объектов!
 */

// ===== БАЛАНСИРОВКА ИГРЫ =====
const GAME_BALANCE = {
    // Опыт
    experience: {
        baseXpPerKill: 10,
        xpPerLevel: 100,
        xpLevelMultiplier: 1.1, // Каждый уровень требует на 10% больше XP
        bossXpMultiplier: 5     // Босс даёт в 5 раз больше XP
    },
    
    // Враги
    enemies: {
        maxConcurrent: 10,      // Максимум врагов на карте одновременно
        spawnRate: 60,          // Враги спаунятся каждые N кадров в волне
        difficultyPerWave: 1.5, // Множитель сложности за волну
    },
    
    // Босс
    boss: {
        spawnInterval: 600000,  // 10 минут между боссами
        warnTime: 3000,         // 3 секунды предупреждение
        healthMultiplier: 2     // Множитель здоровья в волне
    },
    
    // Регенерация
    regeneration: {
        baseRate: 0.1,          // HP восстановления в секунду
        regenStartDelay: 5000   // Регенерация начинается спустя 5 сек без урона
    }
};

// ===== ТИПЫ ВРАГОВ =====
/**
 * Добавьте новых врагов, скопировав шаблон и изменив значения
 * 
 * ШАБЛОН:
 * 'typeName': {
 *     width: 20,
 *     height: 20,
 *     maxHealth: 30,
 *     speed: 1.5,
 *     color: '#ff4444',
 *     damage: 5,
 *     icon: '👹'
 * }
 */
const ENEMY_TYPES = {
    // БАЗОВЫЕ ВРАГИ
    normal: {
        name: 'Еретик',
        width: 20,
        height: 20,
        maxHealth: 30,
        speed: 1.0,
        color: '#ff4444',
        damage: 5,
        icon: '👹',
        fireRate: 0.08,
        accuracy: 0.8,
        xpReward: 10
    },
    
    mutant: {
        name: 'Мутант',
        width: 25,
        height: 25,
        maxHealth: 50,
        speed: 1.5,
        color: '#ff6666',
        damage: 8,
        icon: '👾',
        fireRate: 0.1,
        accuracy: 0.7,
        xpReward: 15
    },
    
    demon: {
        name: 'Демонический', 
        width: 30,
        height: 30,
        maxHealth: 80,
        speed: 1.8,
        color: '#cc0000',
        damage: 12,
        icon: '😈',
        fireRate: 0.12,
        accuracy: 0.9,
        xpReward: 25
    },
    
    robot: {
        name: 'Робот',
        width: 22,
        height: 22,
        maxHealth: 60,
        speed: 1.6,
        color: '#666699',
        damage: 10,
        icon: '🤖',
        fireRate: 0.15, // Очень быстрая стрельба
        accuracy: 0.95, // Точные стрелки
        xpReward: 20
    },
    
    glm: {
        name: 'GLM',
        width: 24,
        height: 24,
        maxHealth: 55,
        speed: 1.7,
        color: '#4169e1',
        damage: 9,
        icon: '🔵',
        fireRate: 0.12,
        accuracy: 0.88,
        xpReward: 18
    },
    
    // БОСС
    boss: {
        name: 'Апокалиптический вождь',
        width: 50,
        height: 50,
        maxHealth: 500,
        speed: 1.8,
        color: '#ff0000',
        damage: 25,
        icon: '👑',
        fireRate: 0.2,
        accuracy: 0.95,
        xpReward: 500
    }
    
    // КАК ДОБАВИТЬ НОВОГО ВРАГА:
    // shadowknight: {
    //     name: 'Теневой рыцарь',
    //     width: 28,
    //     height: 28,
    //     maxHealth: 70,
    //     speed: 2.8,
    //     color: '#330033',
    //     damage: 15,
    //     icon: '🗡️',
    //     fireRate: 0.18,
    //     accuracy: 0.85,
    //     xpReward: 30
    // }
};

// ===== ТИПЫ ОРУЖИЯ =====
/**
 * Система оружия для игрока
 * Добавьте новое оружие по этому шаблону
 */
const WEAPONS = {
    laserRifle: {
        name: 'Лазерная винтовка',
        icon: '🔫',
        baseDamage: 10,
        fireRate: 0.1,
        magazineSize: 30,
        reloadTime: 30,
        projectileSpeed: 5,
        projectileColor: '#00ff00',
        accuracy: 0.95,
        cost: 0 // 0 = начальное оружие
    },
    
    bolter: {
        name: 'Болтер',
        icon: '💣',
        baseDamage: 20,
        fireRate: 0.15,
        magazineSize: 20,
        reloadTime: 45,
        projectileSpeed: 6,
        projectileColor: '#ffaa00',
        accuracy: 0.85,
        cost: 1000 // Нужны очки для покупки
    },
    
    plasmaCannon: {
        name: 'Плазменная пушка',
        icon: '⚡',
        baseDamage: 15,
        fireRate: 0.08,
        magazineSize: 40,
        reloadTime: 25,
        projectileSpeed: 7,
        projectileColor: '#ff00ff',
        accuracy: 0.9,
        cost: 1500
    },
    
    meltagun: {
        name: 'Мельта-оружие',
        icon: '🔥',
        baseDamage: 30,
        fireRate: 0.3,
        magazineSize: 15,
        reloadTime: 60,
        projectileSpeed: 4,
        projectileColor: '#ff6600',
        accuracy: 0.7,
        cost: 2000
    },
    
    rocketLauncher: {
        name: 'Ракетница',
        icon: '🚀',
        baseDamage: 50,
        fireRate: 0.5,
        magazineSize: 5,
        reloadTime: 90,
        projectileSpeed: 3,
        projectileColor: '#ff0000',
        accuracy: 0.6,
        explosionRadius: 100,
        cost: 3000
    },
    
    flamethrower: {
        name: 'Огнемёт',
        icon: '🔥',
        baseDamage: 25,
        fireRate: 0.05,
        magazineSize: 50,
        reloadTime: 20,
        projectileSpeed: 2,
        projectileColor: '#ff8800',
        accuracy: 0.5,
        cost: 2500
    },
    
    knife: {
        name: 'Боевой нож',
        icon: '🔪',
        baseDamage: 25,
        fireRate: 0.3,
        magazineSize: 1,
        reloadTime: 0.5,
        projectileSpeed: 0, // Ближний бой
        projectileColor: '#c0c0c0',
        accuracy: 1.0,
        meleeRange: 40,
        cost: 500,
        useSprite: true,
        spriteName: 'knife'
    },
    
    energyBlade: {
        name: 'Энергетический меч',
        icon: '⚔️',
        baseDamage: 40,
        fireRate: 0.2,
        magazineSize: 1,
        reloadTime: 1,
        projectileSpeed: 0, // Ближний бой
        projectileColor: '#00ffff',
        accuracy: 1.0,
        meleeRange: 50,
        cost: 4000
    }
};

// ===== КЛАССЫ ПЕРСОНАЖА =====
/**
 * Дерево эволюции персонажа
 */
const CHARACTER_CLASSES = {
    progression: [
        {
            id: 0,
            name: 'Новобранец',
            icon: '🎖️',
            requirements: 0,
            healthMultiplier: 1.0,
            damageMultiplier: 1.0,
            description: 'Обычный боевой пехотинец Империума'
        },
        {
            id: 1,

            name: 'Штурмовик',
            icon: '🎯',
            requirements: 2,
            healthMultiplier: 1.1,
            damageMultiplier: 1.1,
            description: 'Опытный боец, специалист по штурмам'
        },
        {
            id: 2,
            name: 'Ветеран',
            icon: '⚡',
            requirements: 5,
            healthMultiplier: 1.2,
            damageMultiplier: 1.2,
            description: 'Боец, пережил множество сражений'
        },
        {
            id: 3,
            name: 'Элитный гвардеец',
            icon: '👑',
            requirements: 10,
            healthMultiplier: 1.4,
            damageMultiplier: 1.4,
            description: 'Избранный боец высшей квалификации'
        },
        {
            id: 4,
            name: 'Тяжёлый штурмовик',
            icon: '🛡️',
            requirements: 15,
            healthMultiplier: 1.6,
            damageMultiplier: 1.3,
            description: 'В тяжёлой броне, неостановимая машина'
        },
        {
            id: 5,
            name: 'Псайкер',
            icon: '🔮',
            requirements: 20,
            healthMultiplier: 1.3,
            damageMultiplier: 1.6,
            description: 'Опытный боец с паранормальными способностями'
        },
        {
            id: 6,
            name: 'Терминатор',
            icon: '🤖',
            requirements: 25,
            healthMultiplier: 1.8,
            damageMultiplier: 1.7,
            description: 'Киборг-воин, воплощение смерти'
        },
        {
            id: 7,
            name: 'Герой Империума',
            icon: '⚔️',
            requirements: 30,
            healthMultiplier: 2.0,
            damageMultiplier: 2.0,
            description: 'Легендарный боец, воплощение мощи'
        },
        {
            id: 8,
            name: 'Полубожественный воин',
            icon: '✨',
            requirements: 40,
            healthMultiplier: 2.5,
            damageMultiplier: 2.5,
            description: 'Почти божественное существо, боговник'
        }
    ],
    
    // Добавить новый класс:
    // {
    //     id: 9,
    //     name: 'Имя класса',
    //     icon: '🔥',
    //     requirements: 50,
    //     healthMultiplier: 3.0,
    //     damageMultiplier: 3.0,
    //     description: 'Описание класса'
    // }
};

// ===== БИОМЫ КАРТЫ =====
/**
 * Биомы карты с уникальными свойствами
 */
const BIOMES = {
    biomes: [
        {
            x: 0,
            y: 0,
            width: 750,
            height: 750,
            name: 'Руины города',
            color: '#333333',
            enemyMultiplier: 1.0,
            effectColor: '#444444',
            description: 'Разрушенные небоскрёбы и обломки цивилизации'
        },
        {
            x: 750,
            y: 0,
            width: 750,
            height: 750,
            name: 'Пустоши',
            color: '#4a4a2a',
            enemyMultiplier: 1.1,
            effectColor: '#5a5a3a',
            description: 'Мёртвые земли и воронки от взрывов'
        },
        {
            x: 1500,
            y: 0,
            width: 750,
            height: 750,
            name: 'Военная база',
            color: '#2a3a4a',
            enemyMultiplier: 1.2,
            effectColor: '#3a4a5a',
            description: 'Укреплённые позиции с сильными врагами'
        },
        {
            x: 2250,
            y: 0,
            width: 750,
            height: 750,
            name: 'Промышленный район',
            color: '#3a3a3a',
            enemyMultiplier: 1.1,
            effectColor: '#4a4a4a',
            description: 'Заводы и фабрики, полные механизмов'
        },
        {
            x: 0,
            y: 750,
            width: 750,
            height: 750,
            name: 'Заражённые территории',
            color: '#4a2a4a',
            enemyMultiplier: 1.3,
            effectColor: '#5a3a5a',
            description: 'Биологическое заражение, мутировавшие враги'
        },
        {
            x: 750,
            y: 750,
            width: 1500,
            height: 1500,
            name: 'Центральная арена',
            color: '#1a1a1a',
            enemyMultiplier: 1.0,
            effectColor: '#2a2a2a',
            description: 'Главная боевая площадка, где решается судьба войны'
        }
    ]
};

// ===== ПАРАМЕТРЫ ГРАФИКИ =====
const GRAPHICS = {
    // Размеры карты
    mapWidth: 3000,
    mapHeight: 3000,
    
    // Эффекты частиц
    particles: {
        muzzleFlash: {
            count: 5,
            maxLifetime: 30,
            colors: ['#ffaa00', '#ff8800', '#ffcc00']
        },
        
        explosion: {
            count: 20,
            maxLifetime: 40,
            colors: ['#ff4444', '#ff8844', '#ffaa44']
        },
        
        blood: {
            count: 15,
            maxLifetime: 50,
            colors: ['#cc0000', '#aa0000', '#880000']
        },
        
        smoke: {
            count: 10,
            maxLifetime: 60,
            colors: ['#666666', '#888888', '#aaaaaa']
        }
    },
    
    // Визуальные параметры
    ui: {
        healthBarColor: '#00ff00',
        experienceBarColor: '#00ffcc',
        damageColor: '#ff0000',
        healColor: '#00ff00'
    }
};

// ===== ПАРАМЕТРЫ РЕЖИМОВ ИГРЫ =====
const GAME_MODES = {
    arena: {
        name: 'Свободная арена',
        description: 'Бесконечные волны врагов',
        icon: '🌍',
        difficulty: 1,
        waveSystem: true,
        bosses: true
    },
    
    capture: {
        name: 'Захват точек',
        description: 'Контролируйте стратегические позиции',
        icon: '🏴',
        difficulty: 1.2,
        pointsToWin: 3,
        waveSystem: false,
        bosses: false
    },
    
    team: {
        name: 'Командный бой',
        description: 'Сотрудничество с союзниками',
        icon: '👥',
        difficulty: 1.3,
        maxTeamSize: 4,
        waveSystem: false,
        bosses: false
    },
    
    survival: {
        name: 'Выживание',
        description: 'Волны возрастающей сложности',
        icon: '🛡️',
        difficulty: 1.5,
        waveSystem: true,
        bosses: true,
        waveDifficulty: 1.5
    }
};

// ===== НАГРАДЫ И ДОСТИЖЕНИЯ =====
const ACHIEVEMENTS = {
    firstBlood: {
        name: 'Первая кровь',
        description: 'Получить первое убийство',
        icon: '🩸',
        reward: 50
    },
    
    tenKills: {
        name: 'Десять павших',
        description: 'Получить 10 убийств',
        icon: '💀',
        reward: 200
    },
    
    levelTen: {
        name: 'Возросший',
        description: 'Достичь уровня 10',
        icon: '⬆️',
        reward: 300
    },
    
    bossSlayer: {
        name: 'Убийца босса',
        description: 'Уничтожить босса',
        icon: '👑',
        reward: 500
    },
    
    survivor: {
        name: 'Выживший',
        description: 'Пережить 5 волн в режиме выживания',
        icon: '🛡️',
        reward: 400
    }
};

// ===== ЗВУКОВЫЕ ЭФФЕКТЫ (планируется) =====
const SOUNDS = {
    shoot: 'sounds/shoot.mp3',
    hit: 'sounds/hit.mp3',
    explosion: 'sounds/explosion.mp3',
    levelUp: 'sounds/levelup.mp3',
    bossBattle: 'sounds/boss.mp3',
    death: 'sounds/death.mp3'
};

// ===== СЛОЖНОСТЬ И БАЛАНСИРОВКА =====
const DIFFICULTY_SETTINGS = {
    easy: {
        enemyHealthMultiplier: 0.8,
        enemyDamageMultiplier: 0.8,
        playerHealthMultiplier: 1.2,
        xpMultiplier: 1.0
    },
    
    normal: {
        enemyHealthMultiplier: 1.0,
        enemyDamageMultiplier: 1.0,
        playerHealthMultiplier: 1.0,
        xpMultiplier: 1.0
    },
    
    hard: {
        enemyHealthMultiplier: 1.5,
        enemyDamageMultiplier: 1.3,
        playerHealthMultiplier: 0.9,
        xpMultiplier: 1.5
    },
    
    nightmare: {
        enemyHealthMultiplier: 2.0,
        enemyDamageMultiplier: 2.0,
        playerHealthMultiplier: 0.8,
        xpMultiplier: 2.0
    }
};

/**
 * ==========================================
 * ПРИМЕРЫ ИСПОЛЬЗОВАНИЯ:
 * ==========================================
 * 
 * // Добавить новое оружие:
 * WEAPONS.superLaser = {
 *     name: 'Супер-лазер',
 *     icon: '⚡',
 *     baseDamage: 100,
 *     fireRate: 0.2,
 *     magazineSize: 10,
 *     reloadTime: 60,
 *     // ... другие параметры
 * };
 * 
 * // Добавить нового врага:
 * ENEMY_TYPES.alienKnight = {
 *     name: 'Инопланетный рыцарь',
 *     width: 35,
 *     height: 35,
 *     maxHealth: 150,
 *     speed: 3,
 *     color: '#0088ff',
 *     damage: 20,
 *     icon: '👽',
 *     fireRate: 0.12,
 *     accuracy: 0.9,
 *     xpReward: 50
 * };
 * 
 * // Добавить новый биом:
 * BIOMES.biomes.push({
 *     x: 0,
 *     y: 1500,
 *     width: 750,
 *     height: 750,
 *     name: 'Небесная крепость',
 *     color: '#333366',
 *     enemyMultiplier: 1.4,
 *     effectColor: '#4444aa',
 *     description: 'Плавающая в воздухе древняя крепость'
 * });
 * 
 * ==========================================
 */
