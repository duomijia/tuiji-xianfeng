// 音频系统
class AudioSystem {
    constructor() {
        this.audioContext = null;
        this.bgmOscillators = [];
        this.isPlayingBGM = false;
    }

    init() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    playShootSound() {
        this.init();
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.15);

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.15);
    }

    playHitSound() {
        this.init();
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);

        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.1);
    }

    playExplosionSound() {
        this.init();
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        const bufferSize = ctx.sampleRate * 0.3;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.15));
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1000, now);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start(now);
        noise.stop(now + 0.3);
    }

    playCityBGM() {
        this.stopBGM();
        this.init();
        this.isPlayingBGM = true;
        const ctx = this.audioContext;

        const bass = ctx.createOscillator();
        bass.type = 'sawtooth';
        bass.frequency.setValueAtTime(60, ctx.currentTime);
        const bassGain = ctx.createGain();
        bassGain.gain.setValueAtTime(0.2, ctx.currentTime);
        bass.connect(bassGain);
        bassGain.connect(ctx.destination);

        const lead = ctx.createOscillator();
        lead.type = 'square';
        lead.frequency.setValueAtTime(180, ctx.currentTime);
        const leadGain = ctx.createGain();
        leadGain.gain.setValueAtTime(0.1, ctx.currentTime);
        lead.connect(leadGain);
        leadGain.connect(ctx.destination);

        let time = ctx.currentTime;
        const notes = [180, 240, 200, 270];
        let noteIndex = 0;

        setInterval(() => {
            if (!this.isPlayingBGM) return;
            lead.frequency.setValueAtTime(notes[noteIndex % notes.length], ctx.currentTime);
            noteIndex++;
            if (noteIndex % 4 === 0) {
                bass.frequency.setValueAtTime(bass.frequency.value === 60 ? 80 : 60, ctx.currentTime);
            }
        }, 300);

        bass.start(time);
        lead.start(time);

        this.bgmOscillators = [bass, lead];
    }

    playDesertBGM() {
        this.stopBGM();
        this.init();
        this.isPlayingBGM = true;
        const ctx = this.audioContext;

        const drum = ctx.createOscillator();
        drum.type = 'triangle';
        drum.frequency.setValueAtTime(80, ctx.currentTime);
        const drumGain = ctx.createGain();
        drumGain.gain.setValueAtTime(0.25, ctx.currentTime);
        drum.connect(drumGain);
        drumGain.connect(ctx.destination);

        const melody = ctx.createOscillator();
        melody.type = 'sine';
        melody.frequency.setValueAtTime(220, ctx.currentTime);
        const melodyGain = ctx.createGain();
        melodyGain.gain.setValueAtTime(0.15, ctx.currentTime);
        melody.connect(melodyGain);
        melodyGain.connect(ctx.destination);

        let time = ctx.currentTime;
        const notes = [220, 294, 330, 262];
        let noteIndex = 0;

        setInterval(() => {
            if (!this.isPlayingBGM) return;
            melody.frequency.setValueAtTime(notes[noteIndex % notes.length], ctx.currentTime);
            noteIndex++;
            if (noteIndex % 2 === 0) {
                drumGain.gain.setValueAtTime(0.25, ctx.currentTime);
                drumGain.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 0.2);
            }
        }, 400);

        drum.start(time);
        melody.start(time);

        this.bgmOscillators = [drum, melody];
    }

    playJungleBGM() {
        this.stopBGM();
        this.init();
        this.isPlayingBGM = true;
        const ctx = this.audioContext;

        const low = ctx.createOscillator();
        low.type = 'triangle';
        low.frequency.setValueAtTime(70, ctx.currentTime);
        const lowGain = ctx.createGain();
        lowGain.gain.setValueAtTime(0.18, ctx.currentTime);
        low.connect(lowGain);
        lowGain.connect(ctx.destination);

        const hi = ctx.createOscillator();
        hi.type = 'sine';
        hi.frequency.setValueAtTime(350, ctx.currentTime);
        const hiGain = ctx.createGain();
        hiGain.gain.setValueAtTime(0.12, ctx.currentTime);
        hi.connect(hiGain);
        hiGain.connect(ctx.destination);

        let time = ctx.currentTime;
        const notes = [350, 392, 440, 392];
        let noteIndex = 0;

        setInterval(() => {
            if (!this.isPlayingBGM) return;
            hi.frequency.setValueAtTime(notes[noteIndex % notes.length], ctx.currentTime);
            noteIndex++;
            if (noteIndex % 8 === 0) {
                low.frequency.setValueAtTime(low.frequency.value === 70 ? 93 : 70, ctx.currentTime);
            }
        }, 250);

        low.start(time);
        hi.start(time);

        this.bgmOscillators = [low, hi];
    }

    playWarehouseBGM() {
        this.stopBGM();
        this.init();
        this.isPlayingBGM = true;
        const ctx = this.audioContext;

        const heavy = ctx.createOscillator();
        heavy.type = 'sawtooth';
        heavy.frequency.setValueAtTime(55, ctx.currentTime);
        const heavyGain = ctx.createGain();
        heavyGain.gain.setValueAtTime(0.22, ctx.currentTime);
        heavy.connect(heavyGain);
        heavyGain.connect(ctx.destination);

        const industrial = ctx.createOscillator();
        industrial.type = 'square';
        industrial.frequency.setValueAtTime(165, ctx.currentTime);
        const industrialGain = ctx.createGain();
        industrialGain.gain.setValueAtTime(0.14, ctx.currentTime);
        industrial.connect(industrialGain);
        industrialGain.connect(ctx.destination);

        let time = ctx.currentTime;
        const notes = [165, 220, 196, 247];
        let noteIndex = 0;

        setInterval(() => {
            if (!this.isPlayingBGM) return;
            industrial.frequency.setValueAtTime(notes[noteIndex % notes.length], ctx.currentTime);
            noteIndex++;
            if (noteIndex % 4 === 0) {
                heavy.frequency.setValueAtTime(heavy.frequency.value === 55 ? 73 : 55, ctx.currentTime);
            }
        }, 350);

        heavy.start(time);
        industrial.start(time);

        this.bgmOscillators = [heavy, industrial];
    }

    stopBGM() {
        this.isPlayingBGM = false;
        this.bgmOscillators.forEach(osc => {
            try {
                osc.stop();
            } catch (e) {}
        });
        this.bgmOscillators = [];
    }

    playBGMForLevel(level) {
        switch (level) {
            case 1: this.playCityBGM(); break;
            case 2: this.playDesertBGM(); break;
            case 3: this.playJungleBGM(); break;
            case 4: this.playWarehouseBGM(); break;
        }
    }
}

const audioSystem = new AudioSystem();

// 游戏主逻辑
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const menuScreen = document.getElementById('menuScreen');
const gameOverScreen = document.getElementById('gameOverScreen');
const gameOverTitle = document.getElementById('gameOverTitle');
const levelInfo = document.getElementById('levelInfo');

// 设置画布尺寸
canvas.width = 1200;
canvas.height = 700;

// 游戏常量
const GRAVITY = 0.6;
const GROUND_Y = 700;
const WORLD_WIDTH = 3000;

// 游戏状态
let gameState = 'menu';
let currentLevel = 1;
let cameraX = 0;

// 输入状态
const keys = {};
let mouseX = 0;
let mouseY = 0;
let mouseDown = false;

// 触摸控制
let touchJoystick = { active: false, startX: 0, startY: 0, currentX: 0, currentY: 0 };
let jumpButton = false;
let shootButton = false;

// 游戏对象
let player = null;
let ally = null;
let enemies = [];
let bullets = [];
let particles = [];
let obstacles = [];
let rooms = [];
let helicopters = [];
let weapons = [];

// 关卡配置
const levels = {
    1: {
        name: '破败城市',
        bgColors: ['#2a2a3a', '#1a1a2a'],
        groundColor: '#4a4a5a',
        enemies: 60,
        spawnRate: 1200
    },
    2: {
        name: '埃及沙漠',
        bgColors: ['#f4d03f', '#e67e22'],
        groundColor: '#c4956a',
        enemies: 75,
        spawnRate: 1000
    },
    3: {
        name: '热带雨林',
        bgColors: ['#1b4d3f', '#0d2818'],
        groundColor: '#3d2b1f',
        enemies: 90,
        spawnRate: 900
    },
    4: {
        name: '武器仓库',
        bgColors: ['#3c3c3c', '#1a1a1a'],
        groundColor: '#4a4a4a',
        enemies: 110,
        spawnRate: 800
    }
};

let enemiesSpawned = 0;
let enemiesRemaining = 0;
let helicoptersRemaining = 0;
let lastSpawnTime = 0;
let boss = null;
let bossDefeated = false;

// Boss类
class Boss {
    constructor(x, y, level) {
        this.x = x;
        this.y = y;
        this.level = level;
        this.vx = 0;
        this.vy = 0;
        this.isGrounded = false;
        this.facingRight = true;
        this.animFrame = 0;
        this.animTimer = 0;
        this.lastShot = 0;
        this.shootCooldown = 400;
        this.attackPattern = 0;
        this.phaseTimer = 0;
        this.isDead = false;
        
        // 动画系统
        this.isAttacking = false;
        this.attackTimer = 0;
        this.walkCycle = 0;
        this.walkCycleSpeed = 0.15;
        
        // 躲避系统
        this.isDodging = false;
        this.dodgeTimer = 0;
        this.dodgeCooldown = 0;
        this.lastDamageTime = 0;
        this.dodgeDirection = 1;
        
        // 冲击波系统
        this.shockwaveActive = false;
        this.shockwaveRadius = 0;
        this.shockwaveX = 0;
        this.shockwaveY = 0;
        this.lastShockwave = 0;
        this.shockwaveDamageCooldown = 0;
        
        // 移动系统
        this.patrolTimer = 0;
        this.patrolDirection = 1;
        this.isPatrolling = false;
        
        switch(level) {
            case 1:
                this.width = 160;
                this.height = 180;
                this.color = '#555';
                this.secondaryColor = '#333';
                this.health = 1200;
                this.maxHealth = 1200;
                this.name = '废城机械兽';
                this.shockwaveInterval = 8000;
                this.shockwaveDamage = 35;
                this.dodgeChance = 0.15;
                break;
            case 2:
                this.width = 170;
                this.height = 200;
                this.color = '#d4a76a';
                this.secondaryColor = '#8b6914';
                this.health = 1500;
                this.maxHealth = 1500;
                this.name = '沙漠狮身人面机甲';
                this.shockwaveInterval = 7000;
                this.shockwaveDamage = 40;
                this.dodgeChance = 0.12;
                break;
            case 3:
                this.width = 180;
                this.height = 190;
                this.color = '#1b4d3e';
                this.secondaryColor = '#0d2818';
                this.health = 1800;
                this.maxHealth = 1800;
                this.name = '丛林守护者';
                this.shockwaveInterval = 6000;
                this.shockwaveDamage = 45;
                this.dodgeChance = 0.1;
                break;
            case 4:
                this.width = 200;
                this.height = 220;
                this.color = '#3c3c3c';
                this.secondaryColor = '#666';
                this.health = 2200;
                this.maxHealth = 2200;
                this.name = '终极兵器';
                this.shockwaveInterval = 5000;
                this.shockwaveDamage = 50;
                this.dodgeChance = 0.08;
                break;
        }
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health <= 0) {
            this.health = 0;
            this.isDead = true;
        }
        
        // 记录受伤时间，用于触发躲避
        this.lastDamageTime = Date.now();
    }
    
    triggerDodge() {
        if (this.dodgeCooldown <= 0 && !this.isDodging) {
            this.isDodging = true;
            this.dodgeTimer = 30;
            this.dodgeCooldown = 60;
            // 随机选择躲避方向
            this.dodgeDirection = Math.random() > 0.5 ? 1 : -1;
        }
    }
    
    activateShockwave() {
        this.shockwaveActive = true;
        this.shockwaveRadius = 0;
        this.shockwaveX = this.x + this.width / 2;
        this.shockwaveY = this.y + this.height / 2;
        audioSystem.playExplosionSound();
    }
    
    updateShockwave() {
        if (!this.shockwaveActive) return;
        
        this.shockwaveRadius += 15;
        
        // 对玩家和AI造成伤害
        const targets = [player, ally].filter(t => t && t.health > 0);
        targets.forEach(target => {
            const targetX = target.x + target.width / 2;
            const targetY = target.y + target.height / 2;
            const dist = Math.hypot(targetX - this.shockwaveX, targetY - this.shockwaveY);
            
            if (dist < this.shockwaveRadius && dist > this.shockwaveRadius - 20) {
                if (this.shockwaveDamageCooldown <= 0) {
                    target.takeDamage(this.shockwaveDamage);
                    this.shockwaveDamageCooldown = 10;
                }
            }
        });
        
        // 地面震动效果
        if (this.shockwaveRadius < 50) {
            this.x += (Math.random() - 0.5) * 10;
        }
        
        if (this.shockwaveRadius > 300) {
            this.shockwaveActive = false;
        }
        
        if (this.shockwaveDamageCooldown > 0) {
            this.shockwaveDamageCooldown--;
        }
    }
    
    drawShockwave() {
        if (!this.shockwaveActive) return;
        
        const x = this.shockwaveX - cameraX;
        const y = this.shockwaveY;
        
        ctx.save();
        
        // 冲击波外圈
        ctx.strokeStyle = this.level === 1 ? '#ff4400' : 
                         this.level === 2 ? '#ffd700' :
                         this.level === 3 ? '#00ff00' : '#ff0000';
        ctx.lineWidth = 8;
        ctx.globalAlpha = 1 - (this.shockwaveRadius / 300);
        ctx.beginPath();
        ctx.arc(x, y, this.shockwaveRadius, 0, Math.PI * 2);
        ctx.stroke();
        
        // 冲击波内圈
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.globalAlpha = 0.8 - (this.shockwaveRadius / 300);
        ctx.beginPath();
        ctx.arc(x, y, this.shockwaveRadius - 10, 0, Math.PI * 2);
        ctx.stroke();
        
        // 火焰/能量效果
        ctx.globalAlpha = 0.5;
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2 + Date.now() * 0.005;
            const px = x + Math.cos(angle) * this.shockwaveRadius;
            const py = y + Math.sin(angle) * this.shockwaveRadius;
            
            ctx.fillStyle = this.level === 1 ? '#ff8800' : 
                           this.level === 2 ? '#ffaa00' :
                           this.level === 3 ? '#88ff88' : '#ff4444';
            ctx.beginPath();
            ctx.arc(px, py, 10, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
    
    update() {
        if (this.isDead) return;
        
        this.animTimer++;
        if (this.animTimer > 10) {
            this.animTimer = 0;
            this.animFrame = (this.animFrame + 1) % 4;
        }
        
        // 更新冷却时间
        if (this.dodgeCooldown > 0) this.dodgeCooldown--;
        if (this.lastShockwave > 0) this.lastShockwave--;
        
        // 处理躲避
        if (this.isDodging) {
            this.vx = this.dodgeDirection * 12;
            this.dodgeTimer--;
            if (this.dodgeTimer <= 0) {
                this.isDodging = false;
            }
        } else {
            // 检测是否需要躲避（被攻击后有几率躲避）
            const timeSinceDamage = Date.now() - this.lastDamageTime;
            if (timeSinceDamage < 500 && Math.random() < this.dodgeChance) {
                this.triggerDodge();
            }
            
            // 找出最近的目标（玩家或AI）
            let closestTarget = player;
            let closestDist = Infinity;
            
            const targets = [player, ally].filter(t => t && t.health > 0);
            targets.forEach(target => {
                const targetX = target.x + target.width / 2;
                const targetY = target.y + target.height / 2;
                const dist = Math.hypot(
                    targetX - (this.x + this.width / 2),
                    targetY - (this.y + this.height / 2)
                );
                if (dist < closestDist) {
                    closestDist = dist;
                    closestTarget = target;
                }
            });
            
            // 保存最近的目标用于射击
            this.currentTarget = closestTarget;
            
            const targetX = closestTarget.x + closestTarget.width / 2;
            const targetY = closestTarget.y + closestTarget.height / 2;
            const distX = targetX - (this.x + this.width / 2);
            const distY = targetY - (this.y + this.height / 2);
            const dist = Math.hypot(distX, distY);
            
            // 检查玩家是否在Boss下面或非常近
            const isUnderBoss = closestTarget.y + closestTarget.height > this.y + this.height - 50 && 
                              closestTarget.x + closestTarget.width > this.x && 
                              closestTarget.x < this.x + this.width;
            const isVeryClose = dist < 80;
            
            // 如果玩家在下面或非常近，迅速移开
            if (isUnderBoss || isVeryClose) {
                const moveAwayDir = targetX > this.x + this.width / 2 ? -1 : 1;
                this.vx = moveAwayDir * 6 + (Math.random() - 0.5) * 2;
            } else {
                // 主动巡逻移动
                this.patrolTimer++;
                if (this.patrolTimer > 60) {
                    this.patrolTimer = 0;
                    if (Math.random() < 0.4) {
                        this.patrolDirection *= -1;
                        this.isPatrolling = true;
                    }
                }
                
                // 根据距离和巡逻状态移动
                if (dist > 200) {
                    // 远离目标时主动接近
                    this.vx = distX > 0 ? 4 : -4;
                } else if (dist < 100) {
                    // 太近时后退
                    this.vx = distX > 0 ? -3.5 : 3.5;
                } else if (this.isPatrolling) {
                    // 巡逻时随机移动
                    this.vx = this.patrolDirection * 3;
                } else {
                    // 正常时保持距离并稍微移动
                    this.vx = distX > 0 ? 2 : -2;
                    if (Math.random() < 0.02) {
                        this.vx = (Math.random() - 0.5) * 4;
                    }
                }
            }
        }
        
        this.facingRight = this.vx > 0;
        
        this.vy += GRAVITY * 0.7;
        this.x += this.vx;
        this.y += this.vy;
        
        // 地面碰撞
        if (this.y + this.height > GROUND_Y) {
            this.y = GROUND_Y - this.height;
            this.vy = 0;
            this.isGrounded = true;
        }
        
        // 边界限制
        this.x = Math.max(50, Math.min(WORLD_WIDTH - this.width - 50, this.x));
        
        // 渐速
        if (!this.isDodging) {
            this.vx *= 0.95;
        }
        
        // 更新走路动画 - 根据速度调整动画速度
        const moveSpeed = Math.abs(this.vx);
        if (moveSpeed > 0.5) {
            this.walkCycleSpeed = 0.1 + moveSpeed * 0.03;
            this.walkCycle += this.walkCycleSpeed;
            if (this.walkCycle > 1) this.walkCycle = 0;
        } else {
            this.walkCycle = 0;
        }
        
        // 更新攻击动画
        if (this.isAttacking) {
            this.attackTimer++;
            if (this.attackTimer > 15) {
                this.isAttacking = false;
                this.attackTimer = 0;
            }
        }
        
        const now = Date.now();
        this.phaseTimer++;
        
        // 计算与最近目标的距离，决定射击速度
        let dynamicShootCooldown = this.shootCooldown;
        if (this.currentTarget) {
            const distToTarget = Math.hypot(
                (this.x + this.width / 2) - (this.currentTarget.x + this.currentTarget.width / 2),
                (this.y + this.height / 2) - (this.currentTarget.y + this.currentTarget.height / 2)
            );
            if (distToTarget < 250) {
                dynamicShootCooldown = this.shootCooldown * 0.4;
            } else if (distToTarget < 400) {
                dynamicShootCooldown = this.shootCooldown * 0.6;
            }
        }
        
        // 射击
        if (now - this.lastShot > dynamicShootCooldown) {
            this.shoot();
            this.lastShot = now;
        }
        
        // 冲击波攻击
        if (this.lastShockwave <= 0 && this.phaseTimer > 120) {
            this.activateShockwave();
            this.lastShockwave = this.shockwaveInterval / 16;
        }
        
        // 更新冲击波
        this.updateShockwave();
    }

    shoot() {
        // 触发攻击动画
        this.isAttacking = true;
        this.attackTimer = 0;
        
        // 子弹从手里出现的位置
        const handX = this.x + this.width / 2 + (this.facingRight ? 60 : -60);
        const handY = this.y + this.height / 2 - 40;
        const startX = handX;
        const startY = handY;
        
        // 找出最近的目标
        let closestTarget = player;
        if (this.currentTarget) {
            closestTarget = this.currentTarget;
        } else {
            let closestDist = Infinity;
            const targets = [player, ally].filter(t => t && t.health > 0);
            targets.forEach(target => {
                const dist = Math.hypot(
                    (target.x + target.width / 2) - (this.x + this.width / 2),
                    (target.y + target.height / 2) - (this.y + this.height / 2)
                );
                if (dist < closestDist) {
                    closestDist = dist;
                    closestTarget = target;
                }
            });
        }
        
        const targetX = closestTarget.x + closestTarget.width / 2;
        const targetY = closestTarget.y + closestTarget.height / 2;
        const targetAngle = Math.atan2(targetY - startY, targetX - startX);
        
        this.attackPattern = (this.attackPattern + 1) % 5;
        
        if (this.attackPattern === 0) {
            // 扇形射击 - 瞄准最近目标
            for (let i = -3; i <= 3; i++) {
                const angle = targetAngle + i * 0.2;
                bullets.push(new Bullet(startX, startY, angle, true));
            }
        } else if (this.attackPattern === 2) {
            // 追踪射击 - 瞄准最近目标
            bullets.push(new Bullet(startX, startY, targetAngle, true));
            bullets.push(new Bullet(startX + 20, startY - 10, targetAngle - 0.1, true));
            bullets.push(new Bullet(startX - 20, startY + 10, targetAngle + 0.1, true));
        } else if (this.attackPattern === 4) {
            // 快速直线射击 - 瞄准最近目标
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    if (this && !this.isDead) {
                        const targets = [player, ally].filter(t => t && t.health > 0);
                        let finalTarget = player;
                        let finalDist = Infinity;
                        targets.forEach(target => {
                            const dist = Math.hypot(
                                (target.x + target.width / 2) - (this.x + this.width / 2),
                                (target.y + target.height / 2) - (this.y + this.height / 2)
                            );
                            if (dist < finalDist) {
                                finalDist = dist;
                                finalTarget = target;
                            }
                        });
                        const finalAngle = Math.atan2(
                            (finalTarget.y + finalTarget.height / 2) - startY,
                            (finalTarget.x + finalTarget.width / 2) - startX
                        );
                        bullets.push(new Bullet(startX, startY, finalAngle, true));
                    }
                }, i * 100);
            }
        } else {
            // 普通射击 - 瞄准最近目标
            bullets.push(new Bullet(startX, startY, targetAngle, true));
            bullets.push(new Bullet(startX, startY + 30, targetAngle, true));
        }
    }

    draw() {
        if (this.isDead) return;
        
        const x = this.x - cameraX;
        const bounce = Math.sin(this.animFrame * 0.8) * 3;
        
        ctx.save();
        
        // 计算走路动画偏移
        const leftLegOffset = Math.sin(this.walkCycle * Math.PI * 2) * 20;
        const rightLegOffset = -leftLegOffset;
        
        // 计算攻击动画 - 手臂抬起
        let armAngle = 0;
        if (this.isAttacking) {
            const attackProgress = this.attackTimer / 15;
            armAngle = Math.sin(attackProgress * Math.PI) * 0.5;
        }
        
        if (this.level === 1) {
            // 废城机械兽 - 巨大的机械战车风格
            
            // 履带（会移动）
            ctx.fillStyle = '#222';
            ctx.fillRect(x + 10, this.y + 140 + bounce, 40, 40);
            ctx.fillRect(x + 110, this.y + 140 + bounce, 40, 40);
            
            // 履带细节（旋转动画）
            ctx.fillStyle = '#333';
            const trackOffset = (this.walkCycle * 40) % 10;
            for(let i = 0; i < 5; i++) {
                const ty = this.y + 145 + bounce + ((i * 10 + trackOffset) % 40);
                ctx.fillRect(x + 12, ty, 6, 8);
                ctx.fillRect(x + 112, ty, 6, 8);
            }
            
            // 主体
            ctx.fillStyle = '#444';
            ctx.fillRect(x + 20, this.y + 50 + bounce, 120, 100);
            
            // 炮塔底座
            ctx.fillStyle = '#555';
            ctx.beginPath();
            ctx.arc(x + 80, this.y + 60 + bounce, 40, 0, Math.PI * 2);
            ctx.fill();
            
            // 主炮（攻击时抬起）
            const gunAngle = this.isAttacking ? -armAngle * 0.3 : 0;
            ctx.save();
            ctx.translate(x + 80, this.y + 45 + bounce);
            ctx.rotate(gunAngle);
            ctx.fillStyle = '#666';
            ctx.fillRect(-20, -10, 100, 25);
            ctx.fillStyle = '#333';
            ctx.fillRect(70, -8, 35, 20);
            ctx.restore();
            
            // 眼睛（红色发光）
            ctx.fillStyle = '#ff0000';
            ctx.shadowColor = '#ff0000';
            ctx.shadowBlur = 20;
            ctx.beginPath();
            ctx.arc(x + 65, this.y + 55 + bounce, 12, 0, Math.PI * 2);
            ctx.arc(x + 95, this.y + 55 + bounce, 12, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // 装甲板
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(x + 25, this.y + 55 + bounce, 15, 40);
            ctx.fillRect(x + 120, this.y + 55 + bounce, 15, 40);
            
            // 排气管
            ctx.fillStyle = '#555';
            ctx.fillRect(x + 50, this.y + 135 + bounce, 20, 10);
            ctx.fillRect(x + 90, this.y + 135 + bounce, 20, 10);
            
            // 天线
            ctx.strokeStyle = '#666';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x + 80, this.y + 20 + bounce);
            ctx.lineTo(x + 80, this.y - 10 + bounce);
            ctx.stroke();
            ctx.fillStyle = '#ff0000';
            ctx.beginPath();
            ctx.arc(x + 80, this.y - 10 + bounce, 5, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (this.level === 2) {
            // 沙漠狮身人面机甲 - 神秘的埃及风格
            
            // 腿（走路动画）
            ctx.fillStyle = '#8b6914';
            // 左腿
            ctx.fillRect(x + 40 + leftLegOffset, this.y + 150 + bounce, 30, 40);
            ctx.fillRect(x + 35 + leftLegOffset, this.y + 185 + bounce, 40, 15);
            // 右腿
            ctx.fillRect(x + 95 + rightLegOffset, this.y + 150 + bounce, 30, 40);
            ctx.fillRect(x + 90 + rightLegOffset, this.y + 185 + bounce, 40, 15);
            
            // 身体
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.ellipse(x + 85, this.y + 120 + bounce, 60, 50, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // 身体纹理
            ctx.fillStyle = '#b8856a';
            ctx.fillRect(x + 55, this.y + 100 + bounce, 60, 10);
            ctx.fillRect(x + 60, this.y + 120 + bounce, 50, 10);
            ctx.fillRect(x + 65, this.y + 140 + bounce, 40, 10);
            
            // 头部（狮身人面像）
            ctx.fillStyle = this.secondaryColor;
            ctx.beginPath();
            ctx.moveTo(x + 85, this.y + 20 + bounce);
            ctx.lineTo(x + 155, this.y + 70 + bounce);
            ctx.lineTo(x + 15, this.y + 70 + bounce);
            ctx.closePath();
            ctx.fill();
            
            // 头饰
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.moveTo(x + 85, this.y - 10 + bounce);
            ctx.lineTo(x + 130, this.y + 30 + bounce);
            ctx.lineTo(x + 40, this.y + 30 + bounce);
            ctx.closePath();
            ctx.fill();
            
            // 眼睛（太阳神风格）
            ctx.fillStyle = '#ffd700';
            ctx.shadowColor = '#ffd700';
            ctx.shadowBlur = 15;
            ctx.beginPath();
            ctx.arc(x + 70, this.y + 45 + bounce, 10, 0, Math.PI * 2);
            ctx.arc(x + 100, this.y + 45 + bounce, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // 瞳孔
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(x + 70, this.y + 45 + bounce, 5, 0, Math.PI * 2);
            ctx.arc(x + 100, this.y + 45 + bounce, 5, 0, Math.PI * 2);
            ctx.fill();
            
            // 翅膀
            ctx.fillStyle = '#d4a76a';
            ctx.beginPath();
            ctx.moveTo(x + 30, this.y + 80 + bounce);
            ctx.lineTo(x - 30, this.y + 100 + bounce);
            ctx.lineTo(x - 20, this.y + 140 + bounce);
            ctx.lineTo(x + 30, this.y + 120 + bounce);
            ctx.closePath();
            ctx.fill();
            
            ctx.beginPath();
            ctx.moveTo(x + 140, this.y + 80 + bounce);
            ctx.lineTo(x + 200, this.y + 100 + bounce);
            ctx.lineTo(x + 190, this.y + 140 + bounce);
            ctx.lineTo(x + 140, this.y + 120 + bounce);
            ctx.closePath();
            ctx.fill();
            
            // 翅膀装饰
            ctx.fillStyle = '#8b6914';
            ctx.fillRect(x - 25, this.y + 105 + bounce, 40, 5);
            ctx.fillRect(x - 20, this.y + 120 + bounce, 35, 5);
            ctx.fillRect(x + 135, this.y + 105 + bounce, 40, 5);
            ctx.fillRect(x + 130, this.y + 120 + bounce, 35, 5);
            
            // 手臂（攻击时抬起）
            const armRaise = this.isAttacking ? -15 : 0;
            ctx.save();
            ctx.translate(x + 155, this.y + 100 + bounce);
            ctx.rotate(armAngle * (this.facingRight ? 1 : -1));
            ctx.fillStyle = this.color;
            ctx.fillRect(-5, -10 + armRaise, 20, 60);
            ctx.fillStyle = '#ffd700';
            ctx.fillRect(-3, -5 + armRaise, 16, 8);
            ctx.restore();
            
            ctx.save();
            ctx.translate(x + 15, this.y + 100 + bounce);
            ctx.rotate(-armAngle * (this.facingRight ? 1 : -1));
            ctx.fillStyle = this.color;
            ctx.fillRect(-15, -10 + armRaise, 20, 60);
            ctx.fillStyle = '#ffd700';
            ctx.fillRect(-13, -5 + armRaise, 16, 8);
            ctx.restore();
            
        } else if (this.level === 3) {
            // 丛林守护者 - 巨大的树人风格
            
            // 树根（走路动画）
            ctx.fillStyle = '#3d2b1f';
            ctx.fillRect(x + 40 + leftLegOffset * 0.5, this.y + 160 + bounce, 25, 30);
            ctx.fillRect(x + 70, this.y + 165 + bounce, 35, 25);
            ctx.fillRect(x + 100 + rightLegOffset * 0.5, this.y + 160 + bounce, 25, 30);
            
            // 腿部（走路动画）
            ctx.fillStyle = '#2d5016';
            ctx.fillRect(x + 45 + leftLegOffset, this.y + 130 + bounce, 35, 40);
            ctx.fillRect(x + 100 + rightLegOffset, this.y + 130 + bounce, 35, 40);
            
            // 身体
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.ellipse(x + 90, this.y + 100 + bounce, 55, 45, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // 树皮纹理
            ctx.strokeStyle = '#0d2818';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(x + 70, this.y + 90 + bounce, 20, 0, Math.PI);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x + 110, this.y + 110 + bounce, 15, 0, Math.PI);
            ctx.stroke();
            
            // 头部
            ctx.fillStyle = '#2e7d32';
            ctx.beginPath();
            ctx.arc(x + 90, this.y + 45 + bounce, 40, 0, Math.PI * 2);
            ctx.fill();
            
            // 藤蔓（攻击时会动）
            const vineWave = this.isAttacking ? Math.sin(this.attackTimer * 0.8) * 10 : 0;
            ctx.strokeStyle = '#43a047';
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.moveTo(x + 50, this.y + 50 + bounce);
            ctx.quadraticCurveTo(x + 30 + vineWave, this.y + 80 + bounce, x + 20, this.y + 120 + bounce);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + 130, this.y + 50 + bounce);
            ctx.quadraticCurveTo(x + 150 - vineWave, this.y + 80 + bounce, x + 160, this.y + 120 + bounce);
            ctx.stroke();
            
            // 叶子
            ctx.fillStyle = '#27ae60';
            ctx.beginPath();
            ctx.ellipse(x + 20, this.y + 110 + bounce, 15, 25, -0.3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x + 160, this.y + 110 + bounce, 15, 25, 0.3, 0, Math.PI * 2);
            ctx.fill();
            
            // 眼睛（发光）
            ctx.fillStyle = '#00ff00';
            ctx.shadowColor = '#00ff00';
            ctx.shadowBlur = 25;
            ctx.beginPath();
            ctx.arc(x + 75, this.y + 40 + bounce, 12, 0, Math.PI * 2);
            ctx.arc(x + 105, this.y + 40 + bounce, 12, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // 瞳孔
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(x + 75, this.y + 40 + bounce, 6, 0, Math.PI * 2);
            ctx.arc(x + 105, this.y + 40 + bounce, 6, 0, Math.PI * 2);
            ctx.fill();
            
            // 发光孢子
            ctx.fillStyle = '#88ff88';
            for(let i = 0; i < 5; i++) {
                ctx.globalAlpha = 0.6;
                ctx.beginPath();
                ctx.arc(
                    x + 60 + i * 15,
                    this.y + 70 + bounce + Math.sin(i * 2) * 10,
                    5,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            
            // 头顶的蘑菇
            ctx.fillStyle = '#8b4513';
            ctx.fillRect(x + 130, this.y + 5 + bounce, 8, 15);
            ctx.fillStyle = '#ff6b6b';
            ctx.beginPath();
            ctx.arc(x + 134, this.y + 5 + bounce, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(x + 131, this.y + 2 + bounce, 3, 0, Math.PI * 2);
            ctx.arc(x + 137, this.y + 6 + bounce, 2, 0, Math.PI * 2);
            ctx.fill();
            
        } else {
            // 终极兵器 - 未来机甲风格
            
            // 腿部（走路动画）
            ctx.fillStyle = '#2a2a2a';
            ctx.fillRect(x + 30 + leftLegOffset, this.y + 150 + bounce, 40, 70);
            ctx.fillRect(x + 130 + rightLegOffset, this.y + 150 + bounce, 40, 70);
            
            // 腿部细节
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(x + 35 + leftLegOffset, this.y + 160 + bounce, 30, 10);
            ctx.fillRect(x + 35 + leftLegOffset, this.y + 180 + bounce, 30, 10);
            ctx.fillRect(x + 135 + rightLegOffset, this.y + 160 + bounce, 30, 10);
            ctx.fillRect(x + 135 + rightLegOffset, this.y + 180 + bounce, 30, 10);
            
            // 脚部（走路动画）
            ctx.fillStyle = '#4a4a4a';
            ctx.fillRect(x + 25 + leftLegOffset * 0.8, this.y + 210 + bounce, 50, 15);
            ctx.fillRect(x + 125 + rightLegOffset * 0.8, this.y + 210 + bounce, 50, 15);
            
            // 身体主体
            ctx.fillStyle = this.color;
            ctx.fillRect(x + 25, this.y + 60 + bounce, 150, 100);
            
            // 胸部能量核心（攻击时闪烁）
            const corePulse = this.isAttacking ? 1 + Math.sin(this.attackTimer * 0.5) * 0.2 : 1;
            ctx.fillStyle = '#ff4444';
            ctx.shadowColor = '#ff4444';
            ctx.shadowBlur = 30 * corePulse;
            ctx.beginPath();
            ctx.arc(x + 100, this.y + 100 + bounce, 25 * corePulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // 能量核心内环
            ctx.fillStyle = '#ff8888';
            ctx.beginPath();
            ctx.arc(x + 100, this.y + 100 + bounce, 15 * corePulse, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(x + 100, this.y + 100 + bounce, 8 * corePulse, 0, Math.PI * 2);
            ctx.fill();
            
            // 肩甲
            ctx.fillStyle = '#4a4a4a';
            ctx.fillRect(x - 15, this.y + 50 + bounce, 50, 60);
            ctx.fillRect(x + 165, this.y + 50 + bounce, 50, 60);
            
            // 肩甲细节
            ctx.fillStyle = '#5a5a5a';
            ctx.fillRect(x - 10, this.y + 55 + bounce, 40, 10);
            ctx.fillRect(x - 10, this.y + 75 + bounce, 40, 10);
            ctx.fillRect(x + 170, this.y + 55 + bounce, 40, 10);
            ctx.fillRect(x + 170, this.y + 75 + bounce, 40, 10);
            
            // 手臂（攻击时抬起）
            const armRaiseMech = this.isAttacking ? -20 : 0;
            ctx.save();
            ctx.translate(x + 200, this.y + 100 + bounce);
            ctx.rotate(armAngle * (this.facingRight ? 1 : -1));
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(-10, -10 + armRaiseMech, 30, 65);
            ctx.fillStyle = '#4a4a4a';
            ctx.fillRect(-15, 45 + armRaiseMech, 40, 30);
            ctx.restore();
            
            ctx.save();
            ctx.translate(x + 0, this.y + 100 + bounce);
            ctx.rotate(-armAngle * (this.facingRight ? 1 : -1));
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(-20, -10 + armRaiseMech, 30, 65);
            ctx.fillStyle = '#4a4a4a';
            ctx.fillRect(-25, 45 + armRaiseMech, 40, 30);
            ctx.restore();
            
            // 头部
            ctx.fillStyle = '#5a5a5a';
            ctx.fillRect(x + 55, this.y + 10 + bounce, 90, 55);
            
            // 头部细节
            ctx.fillStyle = '#4a4a4a';
            ctx.fillRect(x + 60, this.y + 15 + bounce, 80, 5);
            
            // 眼睛（红色激光，攻击时更亮）
            const eyeBright = this.isAttacking ? 1.5 : 1;
            ctx.fillStyle = '#ff0000';
            ctx.shadowColor = '#ff0000';
            ctx.shadowBlur = 20 * eyeBright;
            ctx.fillRect(x + 65, this.y + 30 + bounce, 25, 15);
            ctx.fillRect(x + 110, this.y + 30 + bounce, 25, 15);
            ctx.shadowBlur = 0;
            
            // 眼睛光效
            ctx.fillStyle = '#ff6666';
            ctx.fillRect(x + 70, this.y + 33 + bounce, 15, 8);
            ctx.fillRect(x + 115, this.y + 33 + bounce, 15, 8);
            
            // 天线
            ctx.strokeStyle = '#666';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(x + 75, this.y + 10 + bounce);
            ctx.lineTo(x + 65, this.y - 20 + bounce);
            ctx.moveTo(x + 125, this.y + 10 + bounce);
            ctx.lineTo(x + 135, this.y - 20 + bounce);
            ctx.stroke();
            
            // 天线尖端
            ctx.fillStyle = '#ff0000';
            ctx.beginPath();
            ctx.arc(x + 65, this.y - 20 + bounce, 6, 0, Math.PI * 2);
            ctx.arc(x + 135, this.y - 20 + bounce, 6, 0, Math.PI * 2);
            ctx.fill();
            
            // 背部推进器
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(x + 35, this.y + 65 + bounce, 25, 35);
            ctx.fillRect(x + 140, this.y + 65 + bounce, 25, 35);
            
            // 推进器火焰（移动时更大）
            const flameSize = moveSpeed > 0.5 ? 1.5 : 1;
            ctx.fillStyle = '#ff6600';
            ctx.shadowColor = '#ff6600';
            ctx.shadowBlur = 15;
            ctx.beginPath();
            ctx.moveTo(x + 40, this.y + 100 + bounce);
            ctx.lineTo(x + 47, this.y + 120 + Math.sin(Date.now() * 0.01) * 10 * flameSize + bounce);
            ctx.lineTo(x + 55, this.y + 100 + bounce);
            ctx.closePath();
            ctx.fill();
            
            ctx.beginPath();
            ctx.moveTo(x + 145, this.y + 100 + bounce);
            ctx.lineTo(x + 152, this.y + 120 + Math.sin(Date.now() * 0.01 + 1) * 10 + bounce);
            ctx.lineTo(x + 160, this.y + 100 + bounce);
            ctx.closePath();
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // 武器挂架
            ctx.fillStyle = '#555';
            ctx.fillRect(x + 15, this.y + 90 + bounce, 15, 40);
            ctx.fillRect(x + 170, this.y + 90 + bounce, 15, 40);
            
            // 腿部装甲
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(x + 33, this.y + 155 + bounce, 34, 50);
            ctx.fillRect(x + 133, this.y + 155 + bounce, 34, 50);
        }
        
        // 血条
        ctx.fillStyle = '#333';
        ctx.fillRect(x, this.y - 30, this.width, 20);
        ctx.fillStyle = '#ff0000';
        const healthWidth = (this.health / this.maxHealth) * this.width;
        ctx.fillRect(x, this.y - 30, healthWidth, 20);
        
        // Boss名称
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(this.name, x + this.width / 2, this.y - 35);
        
        ctx.restore();
    }
}

// 武器类
class Weapon {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 30;
        this.type = type;
        this.picked = false;
    }

    draw() {
        if (this.picked) return;
        const x = this.x - cameraX;
        
        ctx.save();
        
        if (this.type === 'sniper') {
            ctx.fillStyle = '#666';
            ctx.fillRect(x, this.y, this.width, 8);
            ctx.fillRect(x + this.width - 25, this.y - 10, 25, 28);
            ctx.fillStyle = '#888';
            ctx.fillRect(x + this.width - 20, this.y - 8, 15, 4);
        } else if (this.type === 'rocket') {
            ctx.fillStyle = '#555';
            ctx.fillRect(x, this.y, 8, this.height);
            ctx.fillRect(x + 8, this.y + 5, 25, 20);
            ctx.fillStyle = '#ff6600';
            ctx.beginPath();
            ctx.arc(x + 8, this.y + this.height / 2, 12, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }

    checkCollision(obj) {
        if (this.picked) return false;
        return obj.x < this.x + this.width &&
               obj.x + obj.width > this.x &&
               obj.y + obj.height > this.y &&
               obj.y < this.y + this.height;
    }
}

// 角色基类
class Character {
    constructor(x, y, color, isAI = false) {
        this.x = x;
        this.y = y;
        this.width = 35;
        this.height = 70;
        this.color = color;
        this.health = 250;
        this.maxHealth = 250;
        this.speed = 4.5;
        this.isAI = isAI;
        this.lastShot = 0;
        this.shootCooldown = 220;
        this.angle = 0;
        this.vx = 0;
        this.vy = 0;
        this.isGrounded = true;
        this.jumpForce = -14;
        this.facingRight = true;
        this.animFrame = 0;
        this.animTimer = 0;
        this.isWalking = false;
        this.weapon = null;
        this.weaponTimer = 0;
    }

    update() {
        this.vy += GRAVITY;
        
        const nextX = this.x + this.vx;
        const nextY = this.y + this.vy;
        
        let onGround = false;
        let onPlatform = false;
        
        for (const obs of obstacles) {
            if (nextX + this.width > obs.x && nextX < obs.x + obs.width) {
                if (nextY + this.height > obs.y && nextY < obs.y + obs.height) {
                    if (this.vy > 0 && this.y + this.height <= obs.y + 10) {
                        this.y = obs.y - this.height;
                        this.vy = 0;
                        onGround = true;
                        onPlatform = true;
                    } else if (this.vy < 0 && this.y >= obs.y + obs.height - 10) {
                        this.y = obs.y + obs.height;
                        this.vy = 0;
                    } else if (this.vx > 0) {
                        this.x = obs.x - this.width;
                    } else if (this.vx < 0) {
                        this.x = obs.x + obs.width;
                    }
                }
            }
        }
        
        if (!onPlatform) {
            if (nextY + this.height > GROUND_Y) {
                this.y = GROUND_Y - this.height;
                this.vy = 0;
                onGround = true;
            } else {
                this.y = nextY;
            }
        }
        
        this.isGrounded = onGround;
        this.x += this.vx;
        this.x = Math.max(0, Math.min(WORLD_WIDTH - this.width, this.x));
        
        this.animTimer++;
        if (this.animTimer > 8) {
            this.animTimer = 0;
            if (this.isWalking) {
                this.animFrame = (this.animFrame + 1) % 4;
            } else {
                this.animFrame = 0;
            }
        }
        
        if (this.weapon && this.weaponTimer > 0) {
            this.weaponTimer--;
            if (this.weaponTimer <= 0) {
                this.weapon = null;
            }
        }
        
        if (this.isAI) {
            this.aiUpdate();
        }
    }

    jump() {
        if (this.isGrounded) {
            this.vy = this.jumpForce;
            this.isGrounded = false;
        }
    }

    aiUpdate() {
        let target = null;
        let targetDist = Infinity;
        let targetIsBoss = false;
        
        if (boss && !boss.isDead) {
            target = boss;
            targetIsBoss = true;
            targetDist = Math.hypot(
                boss.x + boss.width / 2 - this.x,
                boss.y + boss.height / 2 - this.y
            );
        } else if (enemies.length > 0) {
            for (const enemy of enemies) {
                const dist = Math.hypot(enemy.x - this.x, enemy.y - this.y);
                if (dist < targetDist) {
                    targetDist = dist;
                    target = enemy;
                    targetIsBoss = false;
                }
            }
        }
        
        if (target) {
            const targetX = target.x + target.width / 2;
            const targetY = target.y + target.height / 2 - 10;
            this.angle = Math.atan2(
                targetY - (this.y + this.height / 2 - 15),
                targetX - (this.x + this.width / 2)
            );
            
            this.facingRight = targetX > this.x + this.width / 2;

            const optimalDist = targetIsBoss ? 350 : 250;
            this.isWalking = false;
            if (targetDist > optimalDist + 100) {
                this.vx = Math.sign(targetX - this.x) * this.speed * 0.7;
                this.isWalking = true;
            } else if (targetDist < optimalDist - 100) {
                this.vx = -Math.sign(targetX - this.x) * this.speed * 0.5;
                this.isWalking = true;
            } else {
                this.vx = 0;
            }
            
            if (Math.random() < 0.005 && this.isGrounded) {
                this.jump();
            }

            const now = Date.now();
            const shootCooldown = targetIsBoss ? this.shootCooldown * 0.5 : this.shootCooldown + Math.random() * 150;
            if (now - this.lastShot > shootCooldown) {
                this.shoot();
                this.lastShot = now;
            }
        } else {
            if (player && player.health > 0) {
                const targetX = player.x + player.width / 2;
                this.angle = Math.atan2(
                    player.y + player.height / 2 - (this.y + this.height / 2),
                    targetX - (this.x + this.width / 2)
                );
                this.facingRight = targetX > this.x + this.width / 2;
                
                const dist = Math.hypot(player.x - this.x, player.y - this.y);
                this.isWalking = false;
                if (dist > 130) {
                    this.vx = Math.sign(player.x - this.x) * this.speed * 0.5;
                    this.isWalking = true;
                } else if (dist < 80) {
                    this.vx = -Math.sign(player.x - this.x) * this.speed * 0.3;
                    this.isWalking = true;
                } else {
                    this.vx = 0;
                }
            }
        }
    }

    shoot() {
        const bulletX = this.x + this.width / 2 + Math.cos(this.angle) * 35;
        const bulletY = this.y + this.height / 2 - 15 + Math.sin(this.angle) * 35;
        
        if (this.weapon === 'sniper') {
            bullets.push(new Bullet(bulletX, bulletY, this.angle, false, 'sniper'));
            createParticles(bulletX, bulletY, '#00ffff', 6);
        } else if (this.weapon === 'rocket') {
            bullets.push(new Bullet(bulletX, bulletY, this.angle, false, 'rocket'));
            createParticles(bulletX, bulletY, '#ff6600', 8);
        } else {
            bullets.push(new Bullet(bulletX, bulletY, this.angle, false));
            createParticles(bulletX, bulletY, '#ffaa00', 4);
        }
        audioSystem.playShootSound();
    }

    takeDamage(damage) {
        this.health -= damage;
        if (this.health < 0) this.health = 0;
        createParticles(this.x + this.width / 2, this.y + this.height / 2, '#ff4444', 8);
    }

    drawHuman() {
        ctx.save();
        const centerX = this.x + this.width / 2 - cameraX;
        
        this.facingRight = Math.cos(this.angle) >= 0;
        
        const legOffset = this.isWalking ? Math.sin(this.animFrame * Math.PI / 2) * 6 : 0;
        
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x + 6 - cameraX, this.y + 45, 9, 25 + legOffset);
        ctx.fillRect(this.x + 20 - cameraX, this.y + 45, 9, 25 - legOffset);
        
        ctx.fillStyle = '#2c2c2c';
        ctx.fillRect(this.x + 4 - cameraX, this.y + 65 + legOffset, 13, 5);
        ctx.fillRect(this.x + 18 - cameraX, this.y + 65 - legOffset, 13, 5);
        
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x + 5 - cameraX, this.y + 20, 25, 30);
        
        ctx.beginPath();
        ctx.arc(centerX, this.y + 12, 12, 0, Math.PI * 2);
        ctx.fillStyle = '#ffd5b8';
        ctx.fill();
        ctx.strokeStyle = '#d4a574';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.fillStyle = this.isAI ? '#2d5016' : '#1a1a2e';
        ctx.beginPath();
        ctx.arc(centerX, this.y + 8, 11, Math.PI, 0);
        ctx.fill();
        
        ctx.fillStyle = '#2c2c2c';
        const eyeOffset = this.facingRight ? 3 : -3;
        ctx.beginPath();
        ctx.arc(centerX - 4 + eyeOffset, this.y + 12, 2, 0, Math.PI * 2);
        ctx.arc(centerX + 4 + eyeOffset, this.y + 12, 2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.save();
        ctx.translate(centerX, this.y + 30);
        ctx.rotate(this.angle);
        
        ctx.fillStyle = '#ffd5b8';
        ctx.fillRect(0, -4, 30, 8);
        
        ctx.fillStyle = '#333333';
        ctx.fillRect(25, -7, 30, 5);
        ctx.fillRect(25, 2, 30, 5);
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(20, -5, 10, 10);
        
        ctx.restore();
        ctx.restore();
    }

    draw() {
        this.drawHuman();
    }
}

// 敌人类
class Enemy {
    constructor(x, y, type = 'normal', hidden = false, onHelicopter = false) {
        this.x = x;
        this.y = y;
        this.width = 35;
        this.height = 70;
        this.type = type;
        this.hidden = hidden;
        this.onHelicopter = onHelicopter;
        this.health = type === 'tank' ? 60 : (type === 'fast' ? 25 : 35);
        this.maxHealth = this.health;
        this.speed = type === 'fast' ? 3.8 : (type === 'tank' ? 1.6 : 2.3);
        this.color = type === 'tank' ? '#6b1010' : (type === 'fast' ? '#c73e1d' : '#8b0000');
        this.lastShot = 0;
        this.shootCooldown = type === 'tank' ? 2200 : 1100;
        this.angle = 0;
        this.vx = 0;
        this.vy = 0;
        this.isGrounded = true;
        this.jumpForce = -13;
        this.facingRight = true;
        this.animFrame = 0;
        this.animTimer = 0;
        this.isWalking = false;
        this.activated = false;
        this.helicopter = null;
        this.deployProgress = 0;
        this.isDeploying = false;
        this.startDeployY = 0;
        this.weapon = null;
        this.weaponTimer = 0;
    }

    update() {
        if (this.hidden && !this.activated) {
            if (player) {
                const dist = Math.hypot(player.x - this.x, player.y - this.y);
                if (dist < 150) {
                    this.activated = true;
                    enemiesSpawned++;
                }
            }
            return;
        }
        
        if (this.onHelicopter && this.helicopter && this.helicopter.health > 0) {
            return;
        }
        
        if (this.isDeploying) {
            this.deployProgress += 0.05;
            this.y = this.startDeployY + Math.sin(this.deployProgress * Math.PI) * 30;
            if (this.deployProgress >= 1) {
                this.isDeploying = false;
            }
            return;
        }
        
        this.vy += GRAVITY;
        
        const nextY = this.y + this.vy;
        
        let onGround = false;
        let onPlatform = false;
        
        for (const obs of obstacles) {
            if (this.x + this.width > obs.x && this.x < obs.x + obs.width) {
                if (nextY + this.height > obs.y && nextY < obs.y + obs.height) {
                    if (this.vy > 0 && this.y + this.height <= obs.y + 10) {
                        this.y = obs.y - this.height;
                        this.vy = 0;
                        onGround = true;
                        onPlatform = true;
                    } else if (this.vy < 0 && this.y >= obs.y + obs.height - 10) {
                        this.y = obs.y + obs.height;
                        this.vy = 0;
                    } else if (this.vx > 0) {
                        this.x = obs.x - this.width;
                    } else if (this.vx < 0) {
                        this.x = obs.x + obs.width;
                    }
                }
            }
        }
        
        if (!onPlatform) {
            if (nextY + this.height > GROUND_Y) {
                this.y = GROUND_Y - this.height;
                this.vy = 0;
                onGround = true;
            } else {
                this.y = nextY;
            }
        }
        
        this.isGrounded = onGround;
        this.x += this.vx;
        this.x = Math.max(0, Math.min(WORLD_WIDTH - this.width, this.x));
        
        this.animTimer++;
        if (this.animTimer > 8) {
            this.animTimer = 0;
            if (this.isWalking) {
                this.animFrame = (this.animFrame + 1) % 4;
            } else {
                this.animFrame = 0;
            }
        }

        let target = null;
        let targetDist = Infinity;
        
        const targets = [player, ally].filter(t => t && t.health > 0);
        for (const t of targets) {
            const dist = Math.hypot(t.x - this.x, t.y - this.y);
            if (dist < targetDist) {
                targetDist = dist;
                target = t;
            }
        }

        if (target) {
            const targetX = target.x + target.width / 2;
            const targetY = target.y + target.height / 2 - 10;
            this.angle = Math.atan2(
                targetY - (this.y + this.height / 2 - 15),
                targetX - (this.x + this.width / 2)
            );
            this.facingRight = targetX > this.x + this.width / 2;

            this.isWalking = false;
            if (targetDist > 180) {
                this.vx = Math.sign(target.x - this.x) * this.speed;
                this.isWalking = true;
            } else if (targetDist < 120) {
                this.vx = -Math.sign(target.x - this.x) * this.speed * 0.5;
                this.isWalking = true;
            } else {
                this.vx = 0;
            }
            
            if (Math.random() < 0.003 && this.isGrounded) {
                this.vy = this.jumpForce;
                this.isGrounded = false;
            }

            const now = Date.now();
            if (now - this.lastShot > this.shootCooldown && targetDist < 500) {
                this.shoot();
                this.lastShot = now;
            }
        } else {
            this.vx = 0;
        }
        
        if (this.weapon && this.weaponTimer > 0) {
            this.weaponTimer--;
            if (this.weaponTimer <= 0) {
                this.weapon = null;
            }
        }
    }

    shoot() {
        const bulletX = this.x + this.width / 2 + Math.cos(this.angle) * 35;
        const bulletY = this.y + this.height / 2 - 15 + Math.sin(this.angle) * 35;
        
        if (this.weapon === 'sniper') {
            bullets.push(new Bullet(bulletX, bulletY, this.angle, true, 'sniper'));
            createParticles(bulletX, bulletY, '#ff00ff', 6);
        } else if (this.weapon === 'rocket') {
            bullets.push(new Bullet(bulletX, bulletY, this.angle, true, 'rocket'));
            createParticles(bulletX, bulletY, '#ff3300', 8);
        } else {
            bullets.push(new Bullet(bulletX, bulletY, this.angle, true));
        }
        audioSystem.playShootSound();
    }

    takeDamage(damage) {
        this.health -= damage;
        this.activated = true;
        createParticles(this.x + this.width / 2, this.y + this.height / 2, this.color, 10);
        audioSystem.playHitSound();
    }

    drawHuman() {
        if (this.hidden && !this.activated) return;
        if (this.onHelicopter && this.helicopter && this.helicopter.health > 0) return;
        
        ctx.save();
        const centerX = this.x + this.width / 2 - cameraX;
        
        this.facingRight = Math.cos(this.angle) >= 0;
        
        const legOffset = this.isWalking ? Math.sin(this.animFrame * Math.PI / 2) * 5 : 0;
        
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x + 6 - cameraX, this.y + 45, 9, 25 + legOffset);
        ctx.fillRect(this.x + 20 - cameraX, this.y + 45, 9, 25 - legOffset);
        
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(this.x + 4 - cameraX, this.y + 65 + legOffset, 13, 5);
        ctx.fillRect(this.x + 18 - cameraX, this.y + 65 - legOffset, 13, 5);
        
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x + 5 - cameraX, this.y + 20, 25, 30);
        
        if (this.type === 'tank') {
            ctx.fillStyle = '#444';
            ctx.fillRect(this.x + 3 - cameraX, this.y + 18, 29, 34);
        }
        
        ctx.beginPath();
        ctx.arc(centerX, this.y + 12, 12, 0, Math.PI * 2);
        ctx.fillStyle = '#e8b89a';
        ctx.fill();
        ctx.strokeStyle = '#b8785a';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        if (this.type === 'tank') {
            ctx.fillStyle = '#333';
            ctx.beginPath();
            ctx.arc(centerX, this.y + 10, 13, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(centerX, this.y + 8, 12, Math.PI, 0);
            ctx.fill();
        }
        
        ctx.fillStyle = '#ff0000';
        const eyeOffset = this.facingRight ? 3 : -3;
        ctx.beginPath();
        ctx.arc(centerX - 4 + eyeOffset, this.y + 12, 2.5, 0, Math.PI * 2);
        ctx.arc(centerX + 4 + eyeOffset, this.y + 12, 2.5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.save();
        ctx.translate(centerX, this.y + 30);
        ctx.rotate(this.angle);
        
        ctx.fillStyle = '#e8b89a';
        ctx.fillRect(0, -4, 28, 8);
        
        ctx.fillStyle = '#222';
        ctx.fillRect(23, -6, 28, 4);
        ctx.fillRect(23, 2, 28, 4);
        ctx.fillStyle = '#000';
        ctx.fillRect(18, -4, 10, 8);
        
        ctx.restore();
        ctx.restore();
    }

    draw() {
        this.drawHuman();
        
        if (this.hidden && !this.activated) return;
        if (this.onHelicopter && this.helicopter && this.helicopter.health > 0) return;
        
        ctx.fillStyle = '#333';
        ctx.fillRect(this.x - cameraX, this.y - 12, this.width, 6);
        ctx.fillStyle = '#ff0000';
        ctx.fillRect(this.x - cameraX, this.y - 12, this.width * (this.health / this.maxHealth), 6);
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 1;
        ctx.strokeRect(this.x - cameraX, this.y - 12, this.width, 6);
    }
}

// 直升机类
class Helicopter {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 120;
        this.height = 60;
        this.health = 80;
        this.maxHealth = 80;
        this.vx = 1;
        this.vy = 0;
        this.rotorAngle = 0;
        this.crashing = false;
        this.crashed = false;
        this.enemies = [];
        this.patrolMinX = x - 200;
        this.patrolMaxX = x + 200;
        this.doorOpen = false;
        this.doorProgress = 0;
        this.deployTimer = 0;
        this.deployIndex = 0;
    }

    spawnEnemy() {
        const types = ['normal', 'fast', 'tank'];
        const type = types[Math.floor(Math.random() * types.length)];
        const enemy = new Enemy(this.x + 25, this.y + 20, type, false, true);
        enemy.helicopter = this;
        enemy.activated = true;
        this.enemies.push(enemy);
        enemies.push(enemy);
        enemiesSpawned++;
    }

    update() {
        if (this.crashed) return;
        
        if (this.crashing) {
            this.vy += 0.3;
            this.y += this.vy;
            this.x += this.vx;
            
            if (this.y + this.height > GROUND_Y) {
                this.crashed = true;
                helicoptersRemaining--;
                createParticles(this.x + this.width / 2, this.y + this.height / 2, '#ff6600', 30);
                audioSystem.playExplosionSound();
            }
            return;
        }
        
        this.x += this.vx;
        this.rotorAngle += 0.3;
        
        if (this.x <= this.patrolMinX) {
            this.vx = 1.5;
        } else if (this.x >= this.patrolMaxX) {
            this.vx = -1.5;
        }
        
        this.vy = Math.sin(Date.now() * 0.003) * 0.5;
        this.y += this.vy;
        
        this.enemies.forEach((enemy, i) => {
            if (enemy.health > 0 && enemy.onHelicopter) {
                enemy.x = this.x + 25 + i * 20;
                enemy.y = this.y + 20;
            }
        });
        
        if (player) {
            const dist = Math.hypot(
                player.x + player.width / 2 - (this.x + this.width / 2),
                player.y + player.height / 2 - (this.y + this.height / 2)
            );
            
            if (dist < 400 && !this.doorOpen && this.deployIndex < this.enemies.length) {
                this.doorOpen = true;
            }
        }
        
        if (this.doorOpen && this.deployIndex < this.enemies.length) {
            if (this.doorProgress < 1) {
                this.doorProgress += 0.05;
            } else {
                this.deployTimer++;
                if (this.deployTimer > 60) {
                    const enemy = this.enemies[this.deployIndex];
                    if (enemy && enemy.health > 0) {
                        enemy.onHelicopter = false;
                        enemy.helicopter = null;
                        enemy.isDeploying = true;
                        enemy.startDeployY = enemy.y;
                        enemy.vy = 2;
                    }
                    this.deployIndex++;
                    this.deployTimer = 0;
                    this.doorOpen = false;
                }
            }
        } else if (!this.doorOpen && this.doorProgress > 0) {
            this.doorProgress -= 0.05;
            if (this.doorProgress < 0) this.doorProgress = 0;
        }
        
        this.enemies.forEach((enemy) => {
            if (enemy.health > 0 && enemy.onHelicopter && player) {
                enemy.angle = Math.atan2(
                    (player.y + player.height / 2 - 15) - (enemy.y + enemy.height / 2 - 15),
                    (player.x + player.width / 2) - (enemy.x + enemy.width / 2)
                );
                
                const now = Date.now();
                if (now - enemy.lastShot > enemy.shootCooldown) {
                    enemy.shoot();
                    enemy.lastShot = now;
                }
            }
        });
    }

    takeDamage(damage) {
        this.health -= damage;
        createParticles(this.x + this.width / 2, this.y + this.height / 2, '#888', 8);
        audioSystem.playHitSound();
        
        if (this.health <= 0 && !this.crashing) {
            this.crashing = true;
            this.vx = Math.random() - 0.5;
            
            this.enemies.forEach((enemy) => {
                if (enemy && enemy.health > 0 && enemy.onHelicopter) {
                    enemy.onHelicopter = false;
                    enemy.helicopter = null;
                    enemy.vy = 2;
                }
            });
        }
    }

    draw() {
        if (this.crashed) return;
        
        const x = this.x - cameraX;
        
        ctx.fillStyle = '#444';
        ctx.fillRect(x + 20, this.y + 20, 80, 30);
        
        ctx.fillStyle = '#333';
        ctx.beginPath();
        ctx.moveTo(x + 20, this.y + 20);
        ctx.lineTo(x, this.y + 50);
        ctx.lineTo(x + 20, this.y + 50);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(x + 100, this.y + 20);
        ctx.lineTo(x + 120, this.y + 50);
        ctx.lineTo(x + 100, this.y + 50);
        ctx.closePath();
        ctx.fill();
        
        ctx.fillStyle = '#666';
        ctx.fillRect(x + 30, this.y + 15, 35, 25);
        ctx.fillStyle = '#aaddff';
        ctx.fillRect(x + 33, this.y + 18, 29, 19);
        
        ctx.fillStyle = '#222';
        ctx.fillRect(x + 55, this.y + 48, 10, 20);
        
        ctx.save();
        ctx.translate(x + 60, this.y + 15);
        ctx.rotate(this.rotorAngle);
        ctx.fillStyle = '#111';
        ctx.fillRect(-50, -3, 100, 6);
        ctx.restore();
        
        const doorX = x + 70;
        const doorOffset = this.doorProgress * 30;
        ctx.fillStyle = '#222';
        ctx.fillRect(doorX + doorOffset, this.y + 18, 20, 34);
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 2;
        ctx.strokeRect(doorX + doorOffset, this.y + 18, 20, 34);
        
        for (let i = 0; i < this.enemies.length; i++) {
            const enemy = this.enemies[i];
            if (enemy && enemy.health > 0 && enemy.onHelicopter) {
                ctx.save();
                const ex = enemy.x - cameraX;
                const ey = this.y + 10;
                
                ctx.fillStyle = enemy.color;
                ctx.fillRect(ex + 3, ey + 15, 14, 22);
                
                ctx.beginPath();
                ctx.arc(ex + 10, ey + 10, 9, 0, Math.PI * 2);
                ctx.fillStyle = '#e8b89a';
                ctx.fill();
                
                if (enemy.type === 'tank') {
                    ctx.fillStyle = '#333';
                    ctx.beginPath();
                    ctx.arc(ex + 10, ey + 8, 10, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.fillStyle = '#000';
                    ctx.beginPath();
                    ctx.arc(ex + 10, ey + 7, 9, Math.PI, 0);
                    ctx.fill();
                }
                
                ctx.save();
                ctx.translate(ex + 10, ey + 25);
                ctx.rotate(enemy.angle);
                ctx.fillStyle = '#222';
                ctx.fillRect(0, -2, 18, 4);
                ctx.restore();
                ctx.restore();
            }
        }
        
        ctx.fillStyle = '#333';
        ctx.fillRect(x, this.y - 15, this.width, 8);
        ctx.fillStyle = '#ff8800';
        ctx.fillRect(x, this.y - 15, this.width * (this.health / this.maxHealth), 8);
    }
}

// 障碍物类
class Obstacle {
    constructor(x, y, width, height, type) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.type = type;
    }

    draw() {
        const x = this.x - cameraX;
        
        if (this.type === 'car') {
            this.drawCar(x);
        } else if (this.type === 'crate') {
            this.drawCrate(x);
        } else if (this.type === 'barrel') {
            this.drawBarrel(x);
        } else if (this.type === 'metalcrate') {
            this.drawMetalCrate(x);
        }
    }

    drawCar(x) {
        ctx.fillStyle = '#4a4a5a';
        ctx.fillRect(x, this.y + 15, this.width, 30);
        
        ctx.fillStyle = '#5a5a6a';
        ctx.fillRect(x + 20, this.y, this.width - 40, 18);
        
        ctx.fillStyle = '#223344';
        ctx.fillRect(x + 25, this.y + 3, 25, 12);
        ctx.fillRect(x + this.width - 50, this.y + 3, 25, 12);
        
        ctx.fillStyle = '#1a1a1a';
        ctx.beginPath();
        ctx.arc(x + 25, this.y + 45, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + this.width - 25, this.y + 45, 12, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 10, this.y + 20);
        ctx.lineTo(x + 30, this.y + 35);
        ctx.moveTo(x + this.width - 15, this.y + 25);
        ctx.lineTo(x + this.width - 35, this.y + 40);
        ctx.stroke();
    }

    drawCrate(x) {
        ctx.fillStyle = '#8b7355';
        ctx.fillRect(x, this.y, this.width, this.height);
        
        ctx.strokeStyle = '#5c4a32';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, this.y, this.width, this.height);
        
        ctx.beginPath();
        ctx.moveTo(x, this.y + this.height / 3);
        ctx.lineTo(x + this.width, this.y + this.height / 3);
        ctx.moveTo(x, this.y + this.height * 2 / 3);
        ctx.lineTo(x + this.width, this.y + this.height * 2 / 3);
        ctx.stroke();
    }

    drawBarrel(x) {
        ctx.fillStyle = '#654321';
        ctx.beginPath();
        ctx.ellipse(x + this.width / 2, this.y, this.width / 2, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#8b6914';
        ctx.fillRect(x, this.y, this.width, this.height - 10);
        
        ctx.fillStyle = '#654321';
        ctx.beginPath();
        ctx.ellipse(x + this.width / 2, this.y + this.height - 10, this.width / 2, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(x + this.width / 2, this.y + 15, this.width / 2 - 3, 5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(x + this.width / 2, this.y + this.height - 20, this.width / 2 - 3, 5, 0, 0, Math.PI * 2);
        ctx.stroke();
    }

    drawMetalCrate(x) {
        ctx.fillStyle = '#5a5a6a';
        ctx.fillRect(x, this.y, this.width, this.height);
        
        ctx.strokeStyle = '#3a3a4a';
        ctx.lineWidth = 4;
        ctx.strokeRect(x, this.y, this.width, this.height);
        
        ctx.strokeStyle = '#6a6a7a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 5, this.y + 5);
        ctx.lineTo(x + this.width - 5, this.y + this.height - 5);
        ctx.moveTo(x + this.width - 5, this.y + 5);
        ctx.lineTo(x + 5, this.y + this.height - 5);
        ctx.stroke();
    }
}

// 房间类
class Room {
    constructor(x, y, width, height, hasHiddenEnemy) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.hasHiddenEnemy = hasHiddenEnemy;
        this.doorX = x + width / 2 - 25;
        this.doorY = y + height - 50;
        this.doorWidth = 50;
        this.doorHeight = 50;
    }

    draw() {
        const x = this.x - cameraX;
        
        ctx.fillStyle = '#3a3a4a';
        ctx.fillRect(x, this.y, this.width, this.height);
        
        ctx.fillStyle = '#2a2a3a';
        ctx.fillRect(x + this.width / 2 - 25, this.y + this.height - 50, 50, 50);
        
        ctx.strokeStyle = '#1a1a2a';
        ctx.lineWidth = 4;
        ctx.strokeRect(x + this.width / 2 - 25, this.y + this.height - 50, 50, 50);
        
        ctx.fillStyle = '#252535';
        ctx.fillRect(x + 10, this.y + 10, this.width - 20, 20);
        ctx.fillRect(x + 10, this.y + this.height - 60, this.width - 20, 20);
    }

    contains(px, py, pw, ph) {
        return px + pw > this.doorX && px < this.doorX + this.doorWidth &&
               py + ph > this.doorY && py < this.doorY + this.doorHeight;
    }
}

// 子弹类
class Bullet {
    constructor(x, y, angle, isEnemy, weaponType = null) {
        this.x = x;
        this.y = y;
        this.radius = weaponType === 'rocket' ? 8 : (weaponType === 'sniper' ? 3 : 4.5);
        this.speed = weaponType === 'sniper' ? 25 : (weaponType === 'rocket' ? 10 : 14);
        this.angle = angle;
        this.isEnemy = isEnemy;
        this.weaponType = weaponType;
        this.damage = weaponType === 'sniper' ? 30 : (weaponType === 'rocket' ? 50 : 10);
        
        if (weaponType === 'sniper') {
            this.color = isEnemy ? '#ff00ff' : '#00ffff';
        } else if (weaponType === 'rocket') {
            this.color = isEnemy ? '#ff3300' : '#ff6600';
        } else {
            this.color = isEnemy ? '#ff4444' : '#ffff00';
        }
        
        this.trail = [];
    }

    update() {
        this.trail.push({ x: this.x, y: this.y });
        const maxTrail = this.weaponType === 'rocket' ? 10 : 6;
        if (this.trail.length > maxTrail) {
            this.trail.shift();
        }
        
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
    }

    isOffScreen() {
        return this.x < -50 || this.x > WORLD_WIDTH + 50 || 
               this.y < -50 || this.y > GROUND_Y + 50;
    }

    draw() {
        for (let i = 0; i < this.trail.length; i++) {
            const alpha = i / this.trail.length * 0.5;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(this.trail[i].x - cameraX, this.trail[i].y, this.radius * (i / this.trail.length), 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        
        ctx.beginPath();
        ctx.arc(this.x - cameraX, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        
        if (this.weaponType === 'rocket') {
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(this.x - cameraX - this.radius * 0.4, this.y, this.radius * 0.3, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.strokeStyle = this.isEnemy ? '#aa0000' : '#aaaa00';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(this.x - cameraX, this.y, this.radius, 0, Math.PI * 2);
        ctx.stroke();
    }
}

// 粒子类
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 10;
        this.vy = (Math.random() - 0.5) * 10 - 2;
        this.life = 1;
        this.color = color;
        this.size = Math.random() * 5 + 2;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.2;
        this.life -= 0.025;
        this.vx *= 0.98;
        this.vy *= 0.98;
    }

    draw() {
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x - cameraX, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

// 创建粒子效果
function createParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y, color));
    }
}

// 碰撞检测
function checkBulletCollision(bullet, obj) {
    const dist = Math.hypot(
        bullet.x - (obj.x + obj.width / 2),
        bullet.y - (obj.y + obj.height / 2 - 10)
    );
    return dist < obj.width / 2 + bullet.radius;
}

// 绘制背景
function drawBackground() {
    const level = levels[currentLevel];
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, level.bgColors[0]);
    gradient.addColorStop(1, level.bgColors[1]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (currentLevel === 1) {
        drawCityDecorations();
    } else if (currentLevel === 2) {
        drawDesertDecorations();
    } else if (currentLevel === 3) {
        drawJungleDecorations();
    } else if (currentLevel === 4) {
        drawWarehouseDecorations();
    }

    rooms.forEach(room => room.draw());
    obstacles.forEach(obs => obs.draw());

    ctx.fillStyle = level.groundColor;
    ctx.fillRect(0, GROUND_Y, canvas.width, canvas.height - GROUND_Y);
    
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.lineWidth = 2;
    for (let i = Math.floor(cameraX / 40) * 40; i < cameraX + canvas.width + 40; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i - cameraX, GROUND_Y);
        ctx.lineTo(i - cameraX + 20, GROUND_Y + 10);
        ctx.stroke();
    }
}

function drawCityDecorations() {
    ctx.fillStyle = '#252535';
    for (let i = 0; i < 15; i++) {
        const x = i * 220 - 100;
        const h = 120 + Math.sin(i * 1.5) * 70;
        ctx.fillRect(x - cameraX, GROUND_Y - h, 90, h);
    }
    
    ctx.fillStyle = '#303045';
    for (let i = 0; i < 12; i++) {
        const x = i * 260 + 50;
        const h = 100 + Math.sin(i * 2) * 60;
        ctx.fillRect(x - cameraX, GROUND_Y - h, 80, h);
        
        ctx.fillStyle = Math.random() > 0.5 ? '#ffff88' : '#444466';
        for (let wy = 0; wy < h - 30; wy += 28) {
            for (let wx = 0; wx < 60; wx += 24) {
                if (Math.random() > 0.4) {
                    ctx.fillRect(x - cameraX + 10 + wx, GROUND_Y - h + 15 + wy, 12, 18);
                }
            }
        }
        ctx.fillStyle = '#303045';
    }
}

function drawDesertDecorations() {
    ctx.fillStyle = '#c4956a';
    ctx.beginPath();
    ctx.moveTo(80 - cameraX, GROUND_Y);
    ctx.lineTo(180 - cameraX, GROUND_Y - 180);
    ctx.lineTo(280 - cameraX, GROUND_Y);
    ctx.closePath();
    ctx.fill();
    
    ctx.fillStyle = '#b8856a';
    ctx.beginPath();
    ctx.moveTo(650 - cameraX, GROUND_Y);
    ctx.lineTo(820 - cameraX, GROUND_Y - 230);
    ctx.lineTo(990 - cameraX, GROUND_Y);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(canvas.width - 120, 100, 50, 0, Math.PI * 2);
    ctx.fillStyle = '#fff5a0';
    ctx.fill();
    
    ctx.fillStyle = '#e8c87b';
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    for (let i = Math.floor(cameraX / 40) * 40; i < cameraX + canvas.width + 40; i += 40) {
        ctx.lineTo(i - cameraX, GROUND_Y - Math.sin(i * 0.008) * 25 - Math.cos(i * 0.015) * 20);
    }
    ctx.lineTo(canvas.width, GROUND_Y);
    ctx.lineTo(0, GROUND_Y);
    ctx.closePath();
    ctx.fill();
    
    ctx.fillStyle = '#228b22';
    for (let i = 0; i < 10; i++) {
        const cx = 150 + i * 300;
        ctx.fillRect(cx - cameraX, GROUND_Y - 60, 15, 60);
        ctx.fillRect(cx - 20 - cameraX, GROUND_Y - 45, 20, 12);
        ctx.fillRect(cx + 15 - cameraX, GROUND_Y - 50, 20, 12);
    }
}

function drawJungleDecorations() {
    ctx.fillStyle = '#0a2f1f';
    for (let i = 0; i < 20; i++) {
        const x = i * 180 - 50;
        const h = 150 + Math.sin(i * 1.3) * 80;
        ctx.fillRect(x - cameraX, GROUND_Y - h, 50, h);
    }
    
    ctx.fillStyle = '#145a32';
    for (let i = 0; i < 18; i++) {
        const x = i * 190 + 80;
        const h = 120 + Math.sin(i * 1.7) * 60;
        ctx.fillRect(x - cameraX, GROUND_Y - h, 40, h);
    }
    
    ctx.fillStyle = '#196f3d';
    for (let i = 0; i < 15; i++) {
        const cx = 100 + i * 220;
        const cy = GROUND_Y - 80;
        ctx.beginPath();
        ctx.arc(cx - cameraX, cy, 40 + Math.sin(i) * 15, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(cx - cameraX, cy);
        ctx.lineTo(cx - 30 - cameraX, cy + 50);
        ctx.lineTo(cx + 30 - cameraX, cy + 50);
        ctx.closePath();
        ctx.fill();
    }
    
    ctx.fillStyle = '#27ae60';
    for (let i = 0; i < 12; i++) {
        const cx = 200 + i * 280;
        ctx.beginPath();
        ctx.arc(cx - cameraX, GROUND_Y - 120, 35 + Math.cos(i) * 10, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(cx - cameraX, GROUND_Y - 100);
        ctx.lineTo(cx - 25 - cameraX, GROUND_Y - 50);
        ctx.lineTo(cx + 25 - cameraX, GROUND_Y - 50);
        ctx.closePath();
        ctx.fill();
    }
    
    ctx.strokeStyle = '#1e8449';
    ctx.lineWidth = 8;
    for (let i = 0; i < 8; i++) {
        const x = 150 + i * 400;
        ctx.beginPath();
        ctx.moveTo(x - cameraX, GROUND_Y - 30);
        ctx.quadraticCurveTo(x + 100 - cameraX, GROUND_Y - 150, x + 200 - cameraX, GROUND_Y - 80);
        ctx.stroke();
    }
}

function drawWarehouseDecorations() {
    ctx.fillStyle = '#2c2c2c';
    for (let i = 0; i < 15; i++) {
        const x = i * 230 - 80;
        const h = 140 + Math.sin(i * 1.4) * 60;
        ctx.fillRect(x - cameraX, GROUND_Y - h, 100, h);
        
        ctx.fillStyle = '#3a3a3a';
        ctx.fillRect(x + 15 - cameraX, GROUND_Y - h + 20, 30, 40);
        ctx.fillRect(x + 55 - cameraX, GROUND_Y - h + 30, 30, 30);
        ctx.fillStyle = '#2c2c2c';
    }
    
    ctx.fillStyle = '#3c3c3c';
    for (let i = 0; i < 12; i++) {
        const x = i * 270 + 100;
        const h = 110 + Math.sin(i * 1.8) * 50;
        ctx.fillRect(x - cameraX, GROUND_Y - h, 90, h);
        
        ctx.fillStyle = '#4a4a4a';
        for (let wy = 0; wy < h - 20; wy += 25) {
            for (let wx = 0; wx < 70; wx += 22) {
                if (Math.random() > 0.3) {
                    ctx.fillStyle = Math.random() > 0.5 ? '#ffcc00' : '#ff6600';
                    ctx.fillRect(x + 10 + wx - cameraX, GROUND_Y - h + 10 + wy, 12, 16);
                    ctx.fillStyle = '#4a4a4a';
                }
            }
        }
        ctx.fillStyle = '#3c3c3c';
    }
    
    ctx.fillStyle = '#5a5a5a';
    for (let i = 0; i < 6; i++) {
        const x = 300 + i * 500;
        ctx.fillRect(x - cameraX, GROUND_Y - 200, 180, 200);
        
        ctx.fillStyle = '#4a4a4a';
        ctx.fillRect(x + 30 - cameraX, GROUND_Y - 180, 50, 60);
        ctx.fillRect(x + 100 - cameraX, GROUND_Y - 170, 60, 70);
        ctx.fillStyle = '#5a5a5a';
    }
    
    ctx.strokeStyle = '#ff6600';
    ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
        const x = 200 + i * 600;
        ctx.beginPath();
        ctx.moveTo(x - cameraX, GROUND_Y - 280);
        ctx.lineTo(x - 40 - cameraX, GROUND_Y - 240);
        ctx.lineTo(x - cameraX, GROUND_Y - 200);
        ctx.lineTo(x + 40 - cameraX, GROUND_Y - 240);
        ctx.closePath();
        ctx.stroke();
    }
}

// 绘制触摸控制
function drawTouchControls() {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.beginPath();
    ctx.arc(120, canvas.height - 150, 80, 0, Math.PI * 2);
    ctx.fill();
    
    if (touchJoystick.active) {
        const dx = touchJoystick.currentX - touchJoystick.startX;
        const dy = touchJoystick.currentY - touchJoystick.startY;
        const dist = Math.min(Math.hypot(dx, dy), 50);
        const angle = Math.atan2(dy, dx);
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(
            touchJoystick.startX + Math.cos(angle) * dist,
            touchJoystick.startY + Math.sin(angle) * dist,
            30, 0, Math.PI * 2
        );
        ctx.fill();
    }
    
    ctx.fillStyle = 'rgba(100, 149, 237, 0.7)';
    ctx.beginPath();
    ctx.arc(250, canvas.height - 150, 50, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('跳', 250, canvas.height - 142);
    
    ctx.fillStyle = shootButton ? 'rgba(255, 69, 0, 0.9)' : 'rgba(255, 69, 0, 0.7)';
    ctx.beginPath();
    ctx.arc(canvas.width - 100, canvas.height - 150, 60, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 28px Arial';
    ctx.fillText('射击', canvas.width - 100, canvas.height - 140);
    
    ctx.textAlign = 'left';
}

// 更新UI
function updateUI() {
    const playerHealthBar = document.querySelector('#playerHealth .healthFill');
    playerHealthBar.style.width = `${(player.health / player.maxHealth) * 100}%`;
    if (player.health < 60) {
        playerHealthBar.style.background = 'linear-gradient(90deg, #ff0000, #ff6666)';
    } else if (player.health < 120) {
        playerHealthBar.style.background = 'linear-gradient(90deg, #ffaa00, #ffcc66)';
    } else {
        playerHealthBar.style.background = 'linear-gradient(90deg, #00ff00, #88ff88)';
    }

    const allyHealthBar = document.querySelector('#allyHealth .healthFill');
    allyHealthBar.style.width = `${(ally.health / ally.maxHealth) * 100}%`;
    if (ally.health < 60) {
        allyHealthBar.style.background = 'linear-gradient(90deg, #ff0000, #ff6666)';
    } else if (ally.health < 120) {
        allyHealthBar.style.background = 'linear-gradient(90deg, #ffaa00, #ffcc66)';
    } else {
        allyHealthBar.style.background = 'linear-gradient(90deg, #00ff00, #88ff88)';
    }

    const weaponStatus = document.getElementById('weaponStatus');
    if (player.weapon) {
        const weaponName = player.weapon === 'sniper' ? '狙击枪' : '火箭筒';
        const timeLeft = Math.ceil(player.weaponTimer / 60);
        weaponStatus.textContent = `武器: ${weaponName} (${timeLeft}s)`;
        weaponStatus.style.display = 'block';
    } else {
        weaponStatus.style.display = 'none';
    }

    if (boss && !boss.isDead) {
        levelInfo.textContent = `BOSS战: ${boss.name} - 血量: ${Math.ceil(boss.health)}`;
    } else {
        levelInfo.textContent = `${levels[currentLevel].name} - 敌人: ${enemiesRemaining} | 直升机: ${helicoptersRemaining}`;
    }
}

// 生成关卡障碍物
function generateObstacles() {
    obstacles = [];
    rooms = [];
    helicopters = [];
    
    if (currentLevel === 1) {
        obstacles.push(new Obstacle(300, GROUND_Y - 45, 120, 45, 'car'));
        obstacles.push(new Obstacle(700, GROUND_Y - 45, 120, 45, 'car'));
        obstacles.push(new Obstacle(1200, GROUND_Y - 45, 120, 45, 'car'));
        obstacles.push(new Obstacle(1800, GROUND_Y - 45, 120, 45, 'car'));
        obstacles.push(new Obstacle(2400, GROUND_Y - 45, 120, 45, 'car'));
        
        obstacles.push(new Obstacle(500, GROUND_Y - 40, 50, 40, 'crate'));
        obstacles.push(new Obstacle(100, GROUND_Y - 40, 50, 40, 'crate'));
        obstacles.push(new Obstacle(1050, GROUND_Y - 40, 50, 40, 'crate'));
        obstacles.push(new Obstacle(1500, GROUND_Y - 40, 50, 40, 'crate'));
        obstacles.push(new Obstacle(2000, GROUND_Y - 40, 50, 40, 'crate'));
        obstacles.push(new Obstacle(2600, GROUND_Y - 40, 50, 40, 'crate'));
        
        obstacles.push(new Obstacle(200, GROUND_Y - 35, 35, 35, 'barrel'));
        obstacles.push(new Obstacle(900, GROUND_Y - 35, 35, 35, 'barrel'));
        obstacles.push(new Obstacle(1600, GROUND_Y - 35, 35, 35, 'barrel'));
        obstacles.push(new Obstacle(2200, GROUND_Y - 35, 35, 35, 'barrel'));
        
        rooms.push(new Room(50, GROUND_Y - 150, 150, 150, true));
        rooms.push(new Room(800, GROUND_Y - 150, 150, 150, false));
        rooms.push(new Room(1500, GROUND_Y - 150, 150, 150, true));
        rooms.push(new Room(2200, GROUND_Y - 150, 150, 150, false));
        rooms.push(new Room(2700, GROUND_Y - 150, 150, 150, true));
        
        const heli1 = new Helicopter(800, 200);
        heli1.spawnEnemy();
        heli1.spawnEnemy();
        helicopters.push(heli1);
        
        const heli2 = new Helicopter(1800, 180);
        heli2.spawnEnemy();
        heli2.spawnEnemy();
        helicopters.push(heli2);
        
        helicoptersRemaining = 2;
    } else if (currentLevel === 2) {
        obstacles.push(new Obstacle(400, GROUND_Y - 50, 80, 50, 'crate'));
        obstacles.push(new Obstacle(800, GROUND_Y - 50, 80, 50, 'crate'));
        obstacles.push(new Obstacle(1300, GROUND_Y - 50, 80, 50, 'crate'));
        obstacles.push(new Obstacle(1800, GROUND_Y - 50, 80, 50, 'crate'));
        obstacles.push(new Obstacle(2400, GROUND_Y - 50, 80, 50, 'crate'));
        
        rooms.push(new Room(50, GROUND_Y - 150, 150, 150, true));
        rooms.push(new Room(1000, GROUND_Y - 150, 150, 150, true));
        rooms.push(new Room(1800, GROUND_Y - 150, 150, 150, true));
        rooms.push(new Room(2500, GROUND_Y - 150, 150, 150, false));
        
        const heli1 = new Helicopter(900, 200);
        heli1.spawnEnemy();
        heli1.spawnEnemy();
        helicopters.push(heli1);
        
        const heli2 = new Helicopter(2000, 180);
        heli2.spawnEnemy();
        heli2.spawnEnemy();
        helicopters.push(heli2);
        
        helicoptersRemaining = 2;
    } else if (currentLevel === 3) {
        obstacles.push(new Obstacle(300, GROUND_Y - 45, 120, 45, 'car'));
        obstacles.push(new Obstacle(900, GROUND_Y - 45, 120, 45, 'car'));
        obstacles.push(new Obstacle(1600, GROUND_Y - 45, 120, 45, 'car'));
        obstacles.push(new Obstacle(2300, GROUND_Y - 45, 120, 45, 'car'));
        
        obstacles.push(new Obstacle(550, GROUND_Y - 40, 50, 40, 'crate'));
        obstacles.push(new Obstacle(1150, GROUND_Y - 40, 50, 40, 'crate'));
        obstacles.push(new Obstacle(1850, GROUND_Y - 40, 50, 40, 'crate'));
        obstacles.push(new Obstacle(2550, GROUND_Y - 40, 50, 40, 'crate'));
        
        rooms.push(new Room(50, GROUND_Y - 150, 150, 150, true));
        rooms.push(new Room(700, GROUND_Y - 150, 150, 150, false));
        rooms.push(new Room(1400, GROUND_Y - 150, 150, 150, true));
        rooms.push(new Room(2100, GROUND_Y - 150, 150, 150, false));
        rooms.push(new Room(2700, GROUND_Y - 150, 150, 150, true));
        
        const heli1 = new Helicopter(1000, 180);
        heli1.spawnEnemy();
        heli1.spawnEnemy();
        helicopters.push(heli1);
        
        const heli2 = new Helicopter(2000, 160);
        heli2.spawnEnemy();
        heli2.spawnEnemy();
        helicopters.push(heli2);
        
        helicoptersRemaining = 2;
    } else if (currentLevel === 4) {
        obstacles.push(new Obstacle(300, GROUND_Y - 50, 100, 50, 'metalcrate'));
        obstacles.push(new Obstacle(700, GROUND_Y - 50, 100, 50, 'metalcrate'));
        obstacles.push(new Obstacle(1200, GROUND_Y - 50, 100, 50, 'metalcrate'));
        obstacles.push(new Obstacle(1700, GROUND_Y - 50, 100, 50, 'metalcrate'));
        obstacles.push(new Obstacle(2200, GROUND_Y - 50, 100, 50, 'metalcrate'));
        
        obstacles.push(new Obstacle(500, GROUND_Y - 40, 60, 40, 'metalcrate'));
        obstacles.push(new Obstacle(1000, GROUND_Y - 40, 60, 40, 'metalcrate'));
        obstacles.push(new Obstacle(1500, GROUND_Y - 40, 60, 40, 'metalcrate'));
        obstacles.push(new Obstacle(2000, GROUND_Y - 40, 60, 40, 'metalcrate'));
        obstacles.push(new Obstacle(2500, GROUND_Y - 40, 60, 40, 'metalcrate'));
        
        obstacles.push(new Obstacle(400, GROUND_Y - 35, 40, 35, 'barrel'));
        obstacles.push(new Obstacle(850, GROUND_Y - 35, 40, 35, 'barrel'));
        obstacles.push(new Obstacle(1350, GROUND_Y - 35, 40, 35, 'barrel'));
        obstacles.push(new Obstacle(1850, GROUND_Y - 35, 40, 35, 'barrel'));
        obstacles.push(new Obstacle(2350, GROUND_Y - 35, 40, 35, 'barrel'));
        
        rooms.push(new Room(50, GROUND_Y - 150, 150, 150, true));
        rooms.push(new Room(800, GROUND_Y - 150, 150, 150, false));
        rooms.push(new Room(1600, GROUND_Y - 150, 150, 150, true));
        rooms.push(new Room(2400, GROUND_Y - 150, 150, 150, false));
        rooms.push(new Room(2800, GROUND_Y - 150, 150, 150, true));
        
        weapons.push(new Weapon(600, GROUND_Y - 30, 'sniper'));
        weapons.push(new Weapon(1800, GROUND_Y - 30, 'sniper'));
        
        weapons.push(new Weapon(1000, GROUND_Y - 30, 'rocket'));
        weapons.push(new Weapon(1400, GROUND_Y - 30, 'rocket'));
        weapons.push(new Weapon(2500, GROUND_Y - 30, 'rocket'));
        
        const heli1 = new Helicopter(900, 180);
        heli1.spawnEnemy();
        heli1.spawnEnemy();
        helicopters.push(heli1);
        
        const heli2 = new Helicopter(2100, 160);
        heli2.spawnEnemy();
        heli2.spawnEnemy();
        helicopters.push(heli2);
        
        helicoptersRemaining = 2;
    }
}

// 生成敌人
function spawnEnemy() {
    const types = ['normal', 'normal', 'normal', 'fast', 'tank'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    let x;
    const side = Math.random() > 0.5 ? cameraX - 100 : cameraX + canvas.width + 100;
    x = Math.max(0, Math.min(WORLD_WIDTH - 50, side));
    
    enemies.push(new Enemy(x, GROUND_Y - 70, type));
    enemiesSpawned++;
}

// 初始化游戏
function initGame(level) {
    currentLevel = level;
    gameState = 'playing';
    enemiesSpawned = 0;
    enemiesRemaining = levels[level].enemies;
    helicoptersRemaining = 0;
    lastSpawnTime = 0;
    cameraX = 0;
    boss = null;
    bossDefeated = false;
    
    player = new Character(200, GROUND_Y - 70, '#4169e1');
    ally = new Character(350, GROUND_Y - 70, '#32cd32', true);
    enemies = [];
    bullets = [];
    particles = [];
    weapons = [];
    
    generateObstacles();
    
    let roomEnemyCount = 0;
    rooms.forEach(room => {
        if (room.hasHiddenEnemy && roomEnemyCount < 1) {
            const enemyType = Math.random() > 0.5 ? 'normal' : 'fast';
            enemies.push(new Enemy(
                room.x + room.width / 2 - 17,
                room.y + room.height - 120,
                enemyType,
                true
            ));
            roomEnemyCount++;
        }
    });
    
    menuScreen.style.display = 'none';
    gameOverScreen.classList.add('hidden');
    
    audioSystem.playBGMForLevel(level);
    
    levelInfo.textContent = `${levels[currentLevel].name} - 敌人: ${enemiesRemaining} | 直升机: ${helicoptersRemaining}`;
}

// 游戏结束
function endGame(victory) {
    gameState = 'gameover';
    gameOverScreen.classList.remove('hidden');
    audioSystem.stopBGM();
    
    if (victory) {
        gameOverTitle.textContent = '关卡完成！';
        gameOverTitle.classList.add('victory');
    } else {
        gameOverTitle.textContent = '游戏结束';
        gameOverTitle.classList.remove('victory');
    }
}

// 处理触摸输入
function handleTouchInput() {
    if (!player) return;
    
    player.vx = 0;
    player.isWalking = false;
    
    if (touchJoystick.active) {
        const dx = touchJoystick.currentX - touchJoystick.startX;
        const dy = touchJoystick.currentY - touchJoystick.startY;
        const dist = Math.hypot(dx, dy);
        
        if (dist > 20) {
            const speed = Math.min(dist / 50, 1) * player.speed;
            player.vx = Math.cos(Math.atan2(dy, dx)) * speed;
            player.isWalking = true;
        }
    }
    
    if (jumpButton) {
        player.jump();
    }
    
    if (shootButton) {
        const now = Date.now();
        if (now - player.lastShot > player.shootCooldown) {
            player.shoot();
            player.lastShot = now;
        }
    }
    
    if (keys['a'] || keys['arrowleft']) {
        player.vx = -player.speed;
        player.isWalking = true;
    }
    if (keys['d'] || keys['arrowright']) {
        player.vx = player.speed;
        player.isWalking = true;
    }
    if (keys['w'] || keys['arrowup'] || keys[' ']) {
        player.jump();
    }
}

// 更新摄像机
function updateCamera() {
    if (player) {
        const targetX = player.x - canvas.width / 2 + player.width / 2;
        cameraX += (targetX - cameraX) * 0.3;
        cameraX = Math.max(0, Math.min(WORLD_WIDTH - canvas.width, cameraX));
    }
}

// 主游戏循环
function gameLoop(timestamp) {
    if (gameState === 'playing') {
        handleTouchInput();
        
        let closestEnemy = null;
        let closestDistance = Infinity;
        
        for (const enemy of enemies) {
            if ((!enemy.hidden || enemy.activated) && !(enemy.onHelicopter && enemy.helicopter && enemy.helicopter.health > 0)) {
                const dist = Math.hypot(
                    enemy.x + enemy.width / 2 - (player.x + player.width / 2),
                    enemy.y + enemy.height / 2 - (player.y + player.height / 2 - 15)
                );
                if (dist < closestDistance) {
                    closestDistance = dist;
                    closestEnemy = enemy;
                }
            }
        }
        
        if (closestEnemy) {
            player.angle = Math.atan2(
                (closestEnemy.y + closestEnemy.height / 2) - (player.y + player.height / 2 - 15),
                (closestEnemy.x + closestEnemy.width / 2) - (player.x + player.width / 2)
            );
        } else if (boss && !boss.isDead) {
            player.angle = Math.atan2(
                (boss.y + boss.height / 2) - (player.y + player.height / 2 - 15),
                (boss.x + boss.width / 2) - (player.x + player.width / 2)
            );
        } else {
            let closestHelicopter = null;
            let closestHeliDist = Infinity;
            
            for (const heli of helicopters) {
                if (!heli.crashed && !heli.crashing) {
                    const dist = Math.hypot(
                        heli.x + heli.width / 2 - (player.x + player.width / 2),
                        heli.y + heli.height / 2 - (player.y + player.height / 2)
                    );
                    if (dist < closestHeliDist) {
                        closestHeliDist = dist;
                        closestHelicopter = heli;
                    }
                }
            }
            
            if (closestHelicopter) {
                player.angle = Math.atan2(
                    (closestHelicopter.y + closestHelicopter.height / 2) - (player.y + player.height / 2 - 15),
                    (closestHelicopter.x + closestHelicopter.width / 2) - (player.x + player.width / 2)
                );
            } else {
                player.angle = 0;
            }
        }

        if (enemiesSpawned < levels[currentLevel].enemies) {
            if (timestamp - lastSpawnTime > levels[currentLevel].spawnRate) {
                spawnEnemy();
                lastSpawnTime = timestamp;
            }
        }

        player.update();
        ally.update();
        enemies.forEach(enemy => enemy.update());
        helicopters.forEach(heli => heli.update());
        bullets.forEach(bullet => bullet.update());
        particles.forEach(particle => particle.update());
        
        updateCamera();

        bullets = bullets.filter(bullet => {
            if (bullet.isEnemy) {
                if (player.health > 0 && checkBulletCollision(bullet, player)) {
                    player.takeDamage(bullet.damage || 5);
                    return false;
                }
                if (ally.health > 0 && checkBulletCollision(bullet, ally)) {
                    ally.takeDamage(bullet.damage || 5);
                    return false;
                }
            } else {
                for (let i = enemies.length - 1; i >= 0; i--) {
                    if (checkBulletCollision(bullet, enemies[i])) {
                        enemies[i].takeDamage(bullet.damage || 15);
                        if (enemies[i].health <= 0) {
                            if (!enemies[i].hidden || enemies[i].activated) {
                                enemiesRemaining--;
                            }
                            enemies.splice(i, 1);
                        }
                        return false;
                    }
                }
                
                for (let i = helicopters.length - 1; i >= 0; i--) {
                    const heli = helicopters[i];
                    if (!heli.crashed && !heli.crashing) {
                        const dist = Math.hypot(
                            bullet.x - (heli.x + heli.width / 2),
                            bullet.y - (heli.y + heli.height / 2)
                        );
                        if (dist < 60) {
                            heli.takeDamage(20);
                            return false;
                        }
                    }
                }
                
                if (boss && !boss.isDead) {
                    if (bullet.x > boss.x && bullet.x < boss.x + boss.width &&
                        bullet.y > boss.y && bullet.y < boss.y + boss.height) {
                        boss.takeDamage(bullet.damage || 15);
                        audioSystem.playHitSound();
                        return false;
                    }
                }
            }
            return !bullet.isOffScreen();
        });

        particles = particles.filter(p => p.life > 0);

        if (!boss && !bossDefeated && enemiesRemaining <= 0 && enemies.length === 0 && helicoptersRemaining <= 0) {
            player.health = player.maxHealth;
            ally.health = ally.maxHealth;
            boss = new Boss(WORLD_WIDTH / 2, GROUND_Y - 200, currentLevel);
            for (let i = 0; i < 30; i++) {
                particles.push(new Particle(
                    player.x + player.width / 2,
                    player.y + player.height / 2,
                    '#00ff00'
                ));
                particles.push(new Particle(
                    ally.x + ally.width / 2,
                    ally.y + ally.height / 2,
                    '#00ff00'
                ));
            }
        }

        if (boss && !boss.isDead) {
            boss.update();
        }

        weapons.forEach(weapon => {
            if (player.health > 0 && weapon.checkCollision(player)) {
                player.weapon = weapon.type;
                player.weaponTimer = 20 * 60;
                weapon.picked = true;
            }
            
            enemies.forEach(enemy => {
                if (enemy.health > 0 && weapon.checkCollision(enemy)) {
                    enemy.weapon = weapon.type;
                    enemy.weaponTimer = 20 * 60;
                    weapon.picked = true;
                }
            });
        });

        if (player.health <= 0 && ally.health <= 0) {
            endGame(false);
        } else if (boss && boss.isDead) {
            bossDefeated = true;
            endGame(true);
        }

        updateUI();
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (gameState === 'playing' || gameState === 'gameover') {
        drawBackground();
        
        helicopters.forEach(heli => heli.draw());
        
        particles.forEach(p => p.draw());
        bullets.forEach(bullet => bullet.draw());
        enemies.forEach(enemy => enemy.draw());
        if (player.health > 0) player.draw();
        if (ally.health > 0) ally.draw();
        
        if (boss) {
            boss.draw();
            boss.drawShockwave();
        }
        
        weapons.forEach(weapon => weapon.draw());
        
        drawTouchControls();
    }

    requestAnimationFrame(gameLoop);
}

// 事件监听
canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    for (let touch of e.touches) {
        const rect = canvas.getBoundingClientRect();
        const x = (touch.clientX - rect.left) * (canvas.width / rect.width);
        const y = (touch.clientY - rect.top) * (canvas.height / rect.height);
        
        if (Math.hypot(x - 250, y - (canvas.height - 150)) < 50) {
            jumpButton = true;
        } else if (Math.hypot(x - (canvas.width - 100), y - (canvas.height - 150)) < 60) {
            shootButton = true;
        } else if (Math.hypot(x - 120, y - (canvas.height - 150)) < 80) {
            if (!touchJoystick.active) {
                touchJoystick.active = true;
                touchJoystick.startX = 120;
                touchJoystick.startY = canvas.height - 150;
                touchJoystick.currentX = x;
                touchJoystick.currentY = y;
            }
        }
    }
}, { passive: false });

canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (let touch of e.touches) {
        const rect = canvas.getBoundingClientRect();
        const x = (touch.clientX - rect.left) * (canvas.width / rect.width);
        const y = (touch.clientY - rect.top) * (canvas.height / rect.height);
        
        if (touchJoystick.active) {
            touchJoystick.currentX = x;
            touchJoystick.currentY = y;
        }
    }
}, { passive: false });

canvas.addEventListener('touchend', (e) => {
    e.preventDefault();
    if (e.touches.length === 0) {
        jumpButton = false;
        shootButton = false;
        touchJoystick.active = false;
    }
}, { passive: false });

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = (e.clientX - rect.left) * (canvas.width / rect.width);
    mouseY = (e.clientY - rect.top) * (canvas.height / rect.height);
});

canvas.addEventListener('mousedown', (e) => {
    mouseDown = true;
    shootButton = true;
});

canvas.addEventListener('mouseup', () => {
    mouseDown = false;
    shootButton = false;
});

document.addEventListener('keydown', (e) => {
    keys[e.key.toLowerCase()] = true;
    if (e.key === ' ') {
        e.preventDefault();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
});

document.querySelectorAll('.levelBtn').forEach(btn => {
    btn.addEventListener('click', () => {
        const level = parseInt(btn.dataset.level);
        initGame(level);
    });
});

document.getElementById('restartBtn').addEventListener('click', () => {
    initGame(currentLevel);
});

document.getElementById('menuBtn').addEventListener('click', () => {
    gameState = 'menu';
    menuScreen.style.display = 'flex';
    gameOverScreen.classList.add('hidden');
});

requestAnimationFrame(gameLoop);
