const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
let animationId;
let gameMode = 'bot'; // 'bot' or 'pvp'

// Game Objects
const player = { x: 100, y: 150, vx: 0, vy: 0, radius: 15, speed: 4, color: '#00ff88' };
const player2 = { x: 500, y: 150, vx: 0, vy: 0, radius: 15, speed: 4, color: '#ff3232' };
const ball = { x: 300, y: 150, vx: 0, vy: 0, radius: 10, friction: 0.98, bounce: 0.8, color: '#ffffff' };
const goal = { width: 10, height: 100, color: '#ffce00' };

let score = { left: 0, right: 0 };
let width, height;

// Input
const keys = { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false, w: false, a: false, s: false, d: false };
let joystickLeft = { dx: 0, dy: 0, active: false };
let joystickRight = { dx: 0, dy: 0, active: false };

function resizeCanvas() {
    const screenWidth = window.innerWidth;
    const isMobile = screenWidth <= 950 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        // Calculate max allowed height and width
        const availableHeight = window.innerHeight * 0.75;
        const availableWidth = window.innerWidth * 0.95;
        
        // We want a perfect compact aspect ratio of 1.6 for the football pitch
        let desiredWidth = availableHeight * 1.6;
        let desiredHeight = availableHeight;
        
        if (desiredWidth > availableWidth) {
            // Limited by width, scale height down
            desiredWidth = availableWidth;
            desiredHeight = desiredWidth / 1.6;
        }
        
        width = canvas.width = desiredWidth;
        height = canvas.height = desiredHeight;
        
        document.getElementById('joystick-container-right').style.display = (gameMode === 'pvp') ? 'block' : 'none';
    } else {
        width = canvas.width = 800;
        height = canvas.height = 450;
        document.getElementById('joystick-container-right').style.display = 'none';
    }
    resetPositions();
}

// Joystick Handlers
function setupJoystick(baseId, stickId, joyData) {
    const base = document.getElementById(baseId);
    const stick = document.getElementById(stickId);

    base.addEventListener('touchstart', handleStart, {passive: false});
    document.addEventListener('touchmove', handleMove, {passive: false});
    document.addEventListener('touchend', handleEnd);
    document.addEventListener('touchcancel', handleEnd);

    function handleStart(e) {
        e.preventDefault();
        const rect = base.getBoundingClientRect();
        
        for (let i = 0; i < e.changedTouches.length; i++) {
            const t = e.changedTouches[i];
            if (t.clientX >= rect.left && t.clientX <= rect.right && t.clientY >= rect.top && t.clientY <= rect.bottom) {
                joyData.active = true;
                joyData.touchId = t.identifier;
                updateStick(t);
                break;
            }
        }
    }

    function handleMove(e) {
        if (!joyData.active) return;
        
        let touch;
        for (let i = 0; i < e.changedTouches.length; i++) {
            if (e.changedTouches[i].identifier === joyData.touchId) {
                touch = e.changedTouches[i];
                break;
            }
        }
        
        if (touch) {
            e.preventDefault();
            updateStick(touch);
        }
    }

    function updateStick(touch) {
        const rect = base.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        let dx = touch.clientX - centerX;
        let dy = touch.clientY - centerY;
        
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxRadius = rect.width / 2 - 25; 
        
        if (distance > maxRadius) {
            dx = (dx / distance) * maxRadius;
            dy = (dy / distance) * maxRadius;
        }
        
        stick.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
        joyData.dx = dx / maxRadius;
        joyData.dy = dy / maxRadius;
    }

    function handleEnd(e) {
        if (!joyData.active) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
            if (e.changedTouches[i].identifier === joyData.touchId) {
                joyData.active = false;
                joyData.touchId = null;
                joyData.dx = 0;
                joyData.dy = 0;
                stick.style.transform = `translate(-50%, -50%)`;
                break;
            }
        }
    }
}

setupJoystick('joystick-base-left', 'joystick-stick-left', joystickLeft);
setupJoystick('joystick-base-right', 'joystick-stick-right', joystickRight);

// Keyboard Listeners
window.addEventListener('keydown', e => { if(keys.hasOwnProperty(e.key)) keys[e.key] = true; });
window.addEventListener('keyup', e => { if(keys.hasOwnProperty(e.key)) keys[e.key] = false; });
window.addEventListener('resize', resizeCanvas);

function handleCollision(p, moveX, moveY) {
    const dx = ball.x - p.x;
    const dy = ball.y - p.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < p.radius + ball.radius) {
        const overlap = p.radius + ball.radius - distance;
        const nx = dx / distance;
        const ny = dy / distance;
        
        ball.x += nx * overlap;
        ball.y += ny * overlap;
        
        const kickStrength = 5;
        ball.vx = nx * kickStrength + (moveX * p.speed * 0.5);
        ball.vy = ny * kickStrength + (moveY * p.speed * 0.5);
    }
}

function update() {
    // ---- Player 1 Movement ----
    let p1MoveX = 0, p1MoveY = 0;
    if (keys.w) p1MoveY = -1;
    if (keys.s) p1MoveY = 1;
    if (keys.a) p1MoveX = -1;
    if (keys.d) p1MoveX = 1;

    if (joystickLeft.active) { p1MoveX = joystickLeft.dx; p1MoveY = joystickLeft.dy; }
    
    // Normalize keyboard
    if (p1MoveX !== 0 && p1MoveY !== 0 && !joystickLeft.active) {
        const length = Math.sqrt(p1MoveX*p1MoveX + p1MoveY*p1MoveY);
        p1MoveX /= length; p1MoveY /= length;
    }

    player.x += p1MoveX * player.speed;
    player.y += p1MoveY * player.speed;

    // ---- Player 2 Movement ----
    let p2MoveX = 0, p2MoveY = 0;
    
    if (gameMode === 'pvp') {
        if (keys.ArrowUp) p2MoveY = -1;
        if (keys.ArrowDown) p2MoveY = 1;
        if (keys.ArrowLeft) p2MoveX = -1;
        if (keys.ArrowRight) p2MoveX = 1;

        if (joystickRight.active) { p2MoveX = joystickRight.dx; p2MoveY = joystickRight.dy; }
        
        if (p2MoveX !== 0 && p2MoveY !== 0 && !joystickRight.active) {
            const length = Math.sqrt(p2MoveX*p2MoveX + p2MoveY*p2MoveY);
            p2MoveX /= length; p2MoveY /= length;
        }
    } else {
        // AI Bot Logic
        const dx = ball.x - player2.x;
        const dy = ball.y - player2.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        
        if (dist > 0) {
            // Move towards ball, but slightly slower
            p2MoveX = dx / dist;
            p2MoveY = dy / dist;
            
            // If ball is between bot and its own goal, try to run around it
            if (ball.x > width * 0.7 && player2.x > ball.x) {
                p2MoveY = (player2.y > height/2) ? -1 : 1;
            }
        }
    }

    // Bot speed handicap
    const p2Speed = (gameMode === 'bot') ? player2.speed * 0.8 : player2.speed;
    player2.x += p2MoveX * p2Speed;
    player2.y += p2MoveY * p2Speed;

    // Boundaries
    player.x = Math.max(player.radius, Math.min(width - player.radius, player.x));
    player.y = Math.max(player.radius, Math.min(height - player.radius, player.y));
    player2.x = Math.max(player2.radius, Math.min(width - player2.radius, player2.x));
    player2.y = Math.max(player2.radius, Math.min(height - player2.radius, player2.y));

    // Player vs Player collision
    const pDx = player2.x - player.x;
    const pDy = player2.y - player.y;
    const pDist = Math.sqrt(pDx*pDx + pDy*pDy);
    if(pDist < player.radius + player2.radius) {
        const overlap = (player.radius + player2.radius - pDist) / 2;
        const nx = pDx / pDist;
        const ny = pDy / pDist;
        player.x -= nx * overlap; player.y -= ny * overlap;
        player2.x += nx * overlap; player2.y += ny * overlap;
    }

    // Ball Physics
    ball.vx *= ball.friction;
    ball.vy *= ball.friction;
    ball.x += ball.vx;
    ball.y += ball.vy;

    if (ball.y < ball.radius) { ball.y = ball.radius; ball.vy *= -ball.bounce; }
    if (ball.y > height - ball.radius) { ball.y = height - ball.radius; ball.vy *= -ball.bounce; }

    const goalTop = height / 2 - goal.height / 2;
    const goalBottom = height / 2 + goal.height / 2;

    if (ball.x < ball.radius) {
        if (ball.y > goalTop && ball.y < goalBottom) {
            score.right++;
            updateScore();
            resetPositions();
        } else {
            ball.x = ball.radius;
            ball.vx *= -ball.bounce;
        }
    }
    if (ball.x > width - ball.radius) {
        if (ball.y > goalTop && ball.y < goalBottom) {
            score.left++;
            updateScore();
            resetPositions();
        } else {
            ball.x = width - ball.radius;
            ball.vx *= -ball.bounce;
        }
    }

    handleCollision(player, p1MoveX, p1MoveY);
    handleCollision(player2, p2MoveX, p2MoveY);
}

function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw Striped Grass
    const stripeWidth = width / 10;
    for (let i = 0; i < 10; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#2e7d32' : '#276b2a'; // light green, dark green
        ctx.fillRect(i * stripeWidth, 0, stripeWidth, height);
    }

    // Draw Pitch lines
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 3;
    
    // Outer border
    ctx.strokeRect(0, 0, width, height);

    // Center line
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();
    
    // Center circle
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.15, 0, Math.PI * 2);
    ctx.stroke();
    
    // Center dot
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fill();

    // Penalty Boxes
    const penWidth = width * 0.15;
    const penHeight = height * 0.5;
    const penY = height / 2 - penHeight / 2;
    ctx.strokeRect(0, penY, penWidth, penHeight); // Left box
    ctx.strokeRect(width - penWidth, penY, penWidth, penHeight); // Right box

    // Draw Goals (nets)
    const goalY = height / 2 - goal.height / 2;
    
    // Left net pattern
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fillRect(0, goalY, goal.width, goal.height);
    
    // Right net pattern
    ctx.fillRect(width - goal.width, goalY, goal.width, goal.height);

    // Draw Ball
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = ball.color;
    ctx.fill();
    ctx.closePath();

    function drawPlayer(p) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#fff';
        ctx.stroke();
        ctx.closePath();
    }

    drawPlayer(player);
    drawPlayer(player2);
}

function resetPositions() {
    player.x = width / 4;
    player.y = height / 2;
    player2.x = width * 0.75;
    player2.y = height / 2;
    ball.x = width / 2;
    ball.y = height / 2;
    ball.vx = 0;
    ball.vy = 0;
}

function updateScore() {
    document.getElementById('game-score').innerText = `${score.left} - ${score.right}`;
}

function gameLoop() {
    update();
    draw();
    animationId = requestAnimationFrame(gameLoop);
}

window.initGame = function(mode) {
    gameMode = mode;
    resizeCanvas();
    score.left = 0;
    score.right = 0;
    updateScore();
    resetPositions();
    if (animationId) cancelAnimationFrame(animationId);
    gameLoop();
};
