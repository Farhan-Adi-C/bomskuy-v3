let welcomeSection = document.getElementById("welcome");
let inputUsername = document.getElementById("username");
let inputLevel = document.getElementById("level");
let buttonPlay = document.getElementById("buttonPlay");
let buttonIntruction = document.getElementById("buttonIntruction");
let closeButton = document.getElementById("closeButton");
let modalIntruction = document.getElementById("modalIntruction");
modalIntruction.style.display = "none";

buttonIntruction.addEventListener("click", () => {
    modalIntruction.style.display = "block"
});

closeButton.addEventListener("click", () => {
    modalIntruction.style.display = "none";
});




//game over section 
let gameoverSection = document.getElementById("gameoverSection");
gameoverSection.style.display = "none";
let buttonSaveScore = document.getElementById("saveScoreButton");
let buttonLeaderboard = document.getElementById("leaderboardButton");
let usernameSpan = document.getElementById("usernameSpan");
let timeSpan = document.getElementById("timeSpan");
let wallCrackSpan = document.getElementById("wallCrackSpan");
let tntSpan = document.getElementById("tntSpan");
let iceSpan = document.getElementById("iceSpan");


// leaderboard Section 
let leaderboardSection = document.getElementById("leaderboardSection");
let buttonPlayAgain = document.getElementById("playagainButton");
let buttonReset = document.getElementById("resetButton");
let table = document.getElementById("table");

leaderboardSection.style.display = "none";



// canvas setup
let canvas = document.getElementById("canvas");
let canvasWidth = 1000;
let canvasHeight = 600;
canvas.width = canvasWidth;
canvas.height = canvasHeight;
let ctx = canvas.getContext("2d");
canvas.style.backgroundColor = "rgb(66, 66, 66)";
canvas.style.display = "none";

// game state
let isStart = false;
let isGameOver = false;
let isLeaderboard = false;

// game 
let blockSize = canvasHeight / 9;
let col = 11;
let row = 9;
let animationId;
let maps = [
    "XXXXXXXXXXX",
    "Xc        X",
    "X X X X X X",
    "X         X",
    "X X X X X X",
    "X         X",
    "X X X X X X",
    "X         X",
    "XXXXXXXXXXX",
]

//data user
let username;
let level;
let totalWallGet = 0;
let totalTntGet = 0;
let totalIceGet = 0;
let detik = 0;
let time = "00:00:00";
let interval;



// char 
let char;
let charHeart = 3;
let charWidth = blockSize - 10;
let charHeight = blockSize - 10;
let keys = {
    right: false,
    left: false,
    up: false,
    down: false
};
let charSpeed = 3;
let charIsDamage = false;
let alpha = 0;


// block definition
let stones = [];
let walls = [];
let roads = [];
let explosions = [];
let tntItems = [];
let iceItems = [];
let heartItems = [];
let wallCrackItems = [];
let dogs = [];
let bombs = [];
let dogCount;
let dogIsMove = false;

// image definition
let backgroundImage;
let bombImage;
let charDownImage;
let charUpImage;
let charLeftImage;
let charRightImage;
let dogDownImage;
let dogUpImage;
let dogRightImage;
let dogLeftImage;
let explosionImage;
let heartImage;
let heartItemImage;
let iceItemImage;
let logoWhiteImage;
let logoImage;
let tntItemImage;
let wallCrackImage;
let wallImage;



buttonPlay.addEventListener("click", () => {
    if (!inputUsername.value || inputLevel.value == " ") {
        alert("isi nama dan level terlebih dahulu!")
    } else {
        isStart = true;
        isGameOver = false;
        username = inputUsername.value;
        level = inputLevel.value;
       
        game();
    }
})

window.onload = () => {
    loadImages();
    game()
}



function loadImages() {
    backgroundImage = new Image();
    backgroundImage.src = "./images/background.jpg";
    bombImage = new Image();
    bombImage.src = "./images/bomb.png";
    charDownImage = new Image();
    charDownImage.src = "./images/char_down.png";
    charLeftImage = new Image();
    charLeftImage.src = "./images/char_left.png";
    charRightImage = new Image();
    charRightImage.src = "./images/char_right.png";
    charUpImage = new Image();
    charUpImage.src = "./images/char_up.png";
    dogDownImage = new Image();
    dogDownImage.src = "./images/dog_down.png";
    dogLeftImage = new Image();
    dogLeftImage.src = "./images/dog_left.png";
    dogRightImage = new Image();
    dogRightImage.src = "./images/dog_right.png";
    dogUpImage = new Image();
    dogUpImage.src = "./images/dog_up.png";
    explosionImage = new Image();
    explosionImage.src = "./images/duar.jpg";
    heartImage = new Image();
    heartImage.src = "./images/heart_indicator.png";
    heartItemImage = new Image();
    heartItemImage.src = "./images/heart.png";
    iceItemImage = new Image();
    iceItemImage.src = "./images/ice.png";
    logoWhiteImage = new Image();
    logoWhiteImage.src = "./images/logo_white.png";
    logoImage = new Image();
    logoImage.src = "./images/logo.png";
    tntItemImage = new Image();
    tntItemImage.src = "./images/tnt.png";
    wallCrackImage = new Image();
    wallCrackImage.src = "./images/wall_crack.png";
    wallImage = new Image();
    wallImage.src = "./images/wall.png";
}

function game() {
    if (isStart) {
        welcomeSection.style.display = "none"
        canvas.style.display = "inline-block";
        startGame();
    }
    if(isGameOver) {
        gameoverSection.style.display = "block";
        canvas.style.display = "none";
        gameOver()
    }
    if(isLeaderboard) {

    }
}

function startGame() {
    stones = [];
    walls = [];
    roads = [];
    explosions = [];
    tntItems = [];
    iceItems = [];
    heartItems = [];
    wallCrackItems = [];
    dogs = [];
    bombs = [];
    dogIsMove = false;
    charHeart = 3;
    totalWallGet = 0;
    totalTntGet = 0;
    totalIceGet = 0;
    detik = 0;
    time = "00:00:00";
    clearInterval(interval)


    if (level == "easy") dogCount = 1;
    if (level == "medium") dogCount = 2;
    if (level == "hard") dogCount = 3;
    getTime();
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);
    loadGame();
    update();
}

function gameOver() {
    usernameSpan.innerHTML = username;
    timeSpan.innerHTML = time;
    wallCrackSpan.innerHTML = totalWallGet;
    tntSpan.innerHTML = totalTntGet;
    iceSpan.innerHTML = totalIceGet;

    buttonSaveScore.addEventListener("click", saveScore);
    buttonLeaderboard.addEventListener("click", leaderboard)
}

function leaderboard() {
    isLeaderboard = true;
    isGameOver = false;
    
    leaderboardSection.style.display = "block";
    table.innerHTML = ` <tr>
            <td >Player Name</td>
            <td>Time</td>
            <td><img src="./images/wall_crack.png" alt=""></td>
            <td><img src="./images/tnt.png" alt=""></td>
            <td><img src="./images/ice.png" alt=""></td>
        </tr>`;

    let data = JSON.parse(localStorage.getItem("leaderboard"))  ?? [];
    data.forEach(item => {
        
        table.innerHTML += `<tr>
                <td >${item.username}</td>
                <td>${item.time}</td>
                <td>${item.wallGet}</td>
                <td>${item.tntGet}</td>
                <td>${item.iceGet}</td>
            </tr>`;
    });

    buttonReset.addEventListener("click", resetLeaderboard);
    buttonPlayAgain.addEventListener("click", playagain);
}

function loadGame() {
    for (let i = 0; i < row; i++) {
        for (let j = 0; j < col; j++) {
            let rowMap = maps[i];
            let map = rowMap[j];

            if (map == "X") {
                stones.push(new Block("null", blockSize * j, blockSize * i, blockSize, blockSize));
            }
            if (map == "c") {
                char = new Block(charDownImage, blockSize * j + 5, blockSize * i + 5, charWidth, charHeight);
            }
            if (map == " ") {
                roads.push(new Block("null", blockSize * j, blockSize * i, blockSize, blockSize));
            }
        }

    }

    for (let i = 0; i < 100; i++) {
        for (let road of roads) {
            let random = Math.floor(Math.random() * (roads.length - 5)) + 5;
            let wallPotential = roads[random];

            let checkWall = walls.includes(wallPotential);
            if (!checkWall) {
                walls.push(wallPotential);

            }

            if (walls.length >= 10) {
                break;
            }
        }
        if (walls.length >= 10) {
            break;
        }
    }

    for (let i = 0; i < 100; i++) {
        for (let road of roads) {
            let random = Math.floor(Math.random() * (roads.length - 5) + 5);
            let dogPotential = roads[random];
            let checkWall = walls.includes(dogPotential);
            let checkDog = dogs.includes(dogPotential);
            if (!checkDog && !checkWall && dogs.length < dogCount) {
                let dog = new Block(dogDownImage, dogPotential.x + 3, dogPotential.y + 3, dogPotential.width - 6, dogPotential.height - 6);
                dogs.push(dog);
            }
        }
    }

    setTimeout(() => {
        dogIsMove = true;
        for (let dog of dogs) {
            dog.directionDog();
        }
    }, 3000);
}


function update() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    drawMap();
    move();
    draw();

    animationId = requestAnimationFrame(update);

    if (charHeart <= 0 || totalIceGet == 3 && totalTntGet == 3 && totalWallGet == 10) {
        isStart = false;
        isGameOver = true;
        cancelAnimationFrame(animationId);
        clearInterval(interval)
        game();
        return;
    }

}

function drawMap() {
    ctx.drawImage(backgroundImage, 0, 0, blockSize * 11, blockSize * 9);
    ctx.drawImage(logoWhiteImage, blockSize * 11 + 40, 20, 168, 22);
    ctx.font = "25px arial";
    ctx.fillStyle = "white";
    ctx.fillText(`Player : ${username}`, blockSize * 11 + 30, blockSize * 1 + 20);
    ctx.fillText(`Time : ${time}`, blockSize * 11 + 30, blockSize * 2);

    for (let i = 0; i < 3; i++) {
        if (i < charHeart) {
            ctx.drawImage(heartImage, 0, 0, 36, 30, blockSize * 11 + 30 + (40 * i), blockSize * 2 + 30, 36, 30)
        } else {
            ctx.drawImage(heartImage, 72, 0, 36, 30, blockSize * 11 + 30 + (40 * i), blockSize * 2 + 30, 36, 30)


        }
    }

    ctx.font = "30px arial";

    ctx.drawImage(wallCrackImage, blockSize * 11 + 30, blockSize * 3 + 30, 50, 50);
    ctx.fillText(` = ${totalWallGet}`, blockSize * 12 + 30, blockSize * 4);
    ctx.drawImage(tntItemImage, blockSize * 11 + 30, blockSize * 4 + 50, 50, 50);
    ctx.fillText(` = ${totalTntGet}`, blockSize * 12 + 30, blockSize * 5 + 20);
    ctx.drawImage(iceItemImage, blockSize * 11 + 30, blockSize * 6, 50, 50);
    ctx.fillText(` = ${totalIceGet}`, blockSize * 12 + 30, blockSize * 6 + 30);

}

function draw() {
    alpha++;
    let charHitBox = {
        x: char.x + 3,
        y: char.y + 3,
        width: char.width - 6,
        height: char.height - 6
    };

    for (let i = walls.length - 1; i >= 0; i--) {
        let wall = walls[i];
        ctx.drawImage(wallImage, wall.x, wall.y, wall.width, wall.height);

        for (let explosion of explosions) {
            let expHitBox = {
                x: explosion.x + 3,
                y: explosion.y + 3,
                width: explosion.width - 6,
                height: explosion.height - 6
            }

            if (collision(expHitBox, wall)) {

                for (let j = 0; j < 100; j++) {
                    let random = Math.floor(Math.random() * 3);
                    if (random == 0 && heartItems.length < 1) {
                        heartItems.push(new Block(heartItemImage, wall.x, wall.y, blockSize, blockSize));
                        break;
                    }
                    if (random == 1 && iceItems.length + totalIceGet < 3) {
                        iceItems.push(new Block(iceItemImage, wall.x, wall.y, blockSize, blockSize));
                        break;
                    } else if (random == 2 && tntItems.length + totalTntGet < 3) {
                        tntItems.push(new Block(tntItemImage, wall.x, wall.y, blockSize, blockSize));
                        break;
                    }
                }
                totalWallGet++;
                walls.splice(i, 1);

            }
        }
    }






    for (let i = iceItems.length - 1; i >= 0; i--) {
        let ice = iceItems[i];
        ctx.drawImage(ice.image, ice.x, ice.y, ice.width, ice.height);

        if (collision(charHitBox, ice)) {
            totalIceGet++;
            iceItems.splice(i, 1);
        }
    }

    for (let i = tntItems.length - 1; i >= 0; i--) {
        let tnt = tntItems[i];
        ctx.drawImage(tnt.image, tnt.x, tnt.y, tnt.width, tnt.height);

        if (collision(charHitBox, tnt)) {
            totalTntGet++;
            tntItems.splice(i, 1);
        }
    }

    for (let i = heartItems.length - 1; i >= 0; i--) {
        let heartItem = heartItems[i];
        ctx.drawImage(heartItem.image, heartItem.x, heartItem.y, heartItem.width, heartItem.height);
        if (collision(charHitBox, heartItem)) {
            charHeart--;
            heartItems = [];
        }
    }

    for (let dog of dogs) {
        ctx.drawImage(dog.image, dog.x, dog.y, dog.width, dog.height)
    }

    for (let explosion of explosions) {
        ctx.drawImage(explosion.image, explosion.x, explosion.y, explosion.width, explosion.height)
        if (collision(explosion, charHitBox) && !charIsDamage) {
            charIsDamage = true;
            charHeart--;
            setTimeout(() => {
                charIsDamage = false;
            }, 3000);
        }
    }


    if (alpha % 6 == 0 && charIsDamage) {
        ctx.globalAlpha = .3;
    }

    ctx.drawImage(char.image, char.x, char.y, char.width, char.height);

    ctx.globalAlpha = 1;



    for (let bomb of bombs) {
        ctx.drawImage(bomb.image, bomb.x, bomb.y, bomb.width, bomb.height);
    }

}

function move() {
    char.x += char.velocityX;
    char.y += char.velocityY;

    let charHitBox = {
        x: char.x + 3,
        y: char.y + 3,
        width: char.width - 6,
        height: char.height - 6
    };

    for (let dog of dogs) {
        if (dogIsMove) {
            dog.x += dog.velocityX;
            dog.y += dog.velocityY;
        }

        if (collision(dog, charHitBox) && !charIsDamage) {
            charIsDamage = true;
            charHeart--;
            setTimeout(() => {
                charIsDamage = false;
            }, 3000);
        }
    }



    for (let stone of stones) {
        if (collision(charHitBox, stone)) {

            char.stop();
        }

        for (let dog of dogs) {
            let dogHitBox = {
                x: dog.x + 3,
                y: dog.y + 3,
                width: dog.width - 6,
                height: dog.height - 6
            }
            if (collision(dog, stone)) {
                dog.x -= dog.velocityX;
                dog.y -= dog.velocityY;
                dog.velocityX = 0;
                dog.velocityY = 0;
                setTimeout(() => {
                    dog.directionDog();

                }, 1000);
            }
        }
    }

    for (let wall of walls) {
        if (collision(charHitBox, wall)) {
            char.stop();
        }

        for (let dog of dogs) {
            if (collision(dog, wall)) {
                dog.x -= dog.velocityX;
                dog.y -= dog.velocityY;
                dog.velocityX = 0;
                dog.velocityY = 0;
                setTimeout(() => {
                    dog.directionDog();

                }, 1000);
            }
        }
    }


    if (keys.down) {
        char.velocityX = 0;
        char.velocityY = charSpeed;
        char.image = charDownImage;
    }
    if (keys.up) {
        char.velocityX = 0;
        char.velocityY = -charSpeed;
        char.image = charUpImage;
    }
    if (keys.right) {
        char.velocityX = charSpeed;
        char.velocityY = 0;
        char.image = charRightImage;
    }
    if (keys.left) {
        char.velocityX = -charSpeed;
        char.velocityY = 0;
        char.image = charLeftImage;
    }



}

function handleKeyDown(e) {
    if (e.code == "KeyW" || e.code == "ArrowUp") {
        keys.up = true;
        keys.right = false;
        keys.left = false;
        keys.down = false;
    }
    if (e.code == "KeyS" || e.code == "ArrowDown") {
        keys.down = true;
        keys.up = false;
        keys.right = false;
        keys.left = false;
    }
    if (e.code == "KeyD" || e.code == "ArrowRight") {
        keys.right = true;
        keys.up = false;
        keys.left = false;
        keys.down = false;
    }
    if (e.code == "KeyA" || e.code == "ArrowLeft") {
        keys.left = true;
        keys.up = false;
        keys.right = false;
        keys.down = false;
    }

    if (e.code == "Space") {
        let xBomb = Math.round(char.x / blockSize) * blockSize;
        let yBomb = Math.round(char.y / blockSize) * blockSize;

        if (bombs.length < 1) {

            bombs.push(new Block(bombImage, xBomb, yBomb, blockSize, blockSize))
            setTimeout(() => {
                bombs = [];

                let explosionLeft = new Block(explosionImage, xBomb - blockSize, yBomb, blockSize, blockSize);
                let explosionRight = new Block(explosionImage, xBomb + blockSize, yBomb, blockSize, blockSize);
                let explosionUp = new Block(explosionImage, xBomb, yBomb - blockSize, blockSize, blockSize);
                let explosionDown = new Block(explosionImage, xBomb, yBomb + blockSize, blockSize, blockSize);
                let explosionCenter = new Block(explosionImage, xBomb, yBomb, blockSize, blockSize);
                let potentialExplosion = [explosionCenter, explosionLeft, explosionRight, explosionUp, explosionDown];

                for (let exp of potentialExplosion) {
                    let expHitBox = {
                        x: exp.x + 3,
                        y: exp.y + 3,
                        width: exp.width - 6,
                        height: exp.height - 6
                    }
                    checkExplosion = stones.some((stone) => collision(stone, expHitBox));
                    if (!checkExplosion) {
                        explosions.push(exp);
                    }
                }

                setTimeout(() => {
                    explosions = [];
                }, 500);



            }, 1000);
        }

    }

}

function handleKeyUp(e) {
    if (e.code == "KeyW" || e.code == "ArrowUp") {
        keys.up = false;
        char.velocityX = 0;
        char.velocityY = 0;

    }
    if (e.code == "KeyS" || e.code == "ArrowDown") {
        keys.down = false;
        char.velocityX = 0;
        char.velocityY = 0;
    }
    if (e.code == "KeyD" || e.code == "ArrowRight") {
        keys.right = false;
        char.velocityX = 0;
        char.velocityY = 0;

    }
    if (e.code == "KeyA" || e.code == "ArrowLeft") {
        keys.left = false;
        char.velocityX = 0;
        char.velocityY = 0;

    }
}


function collision(a, b) {
    return a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y;
}

function getTime() {
    interval = setInterval(() => {
        detik++;
        let h = Math.floor(detik / 3600);
        let m = Math.floor((detik % 3600) / 60);
        let s = detik % 60;

        time = String(h).padStart(2, "0") + ":" +
            String(m).padStart(2, "0") + ":" +
            String(s).padStart(2, "0");
    }, 1000);
}

function saveScore() {
    let prevData = JSON.parse(localStorage.getItem("leaderboard")) ?? [];
    let data = {
        username: username,
        time: time,
        wallGet: totalWallGet,
        tntGet: totalTntGet,
        iceGet: totalIceGet
    }

    prevData.push(data);
    localStorage.setItem("leaderboard", JSON.stringify(prevData));

    alert("berhasil menyimpan data");
}

function resetLeaderboard() {
    localStorage.removeItem("leaderboard");
    alert("berhasil reset leaderboard");
    
 table.innerHTML = ` <tr>
            <td >Player Name</td>
            <td>Time</td>
            <td><img src="./images/wall_crack.png" alt=""></td>
            <td><img src="./images/tnt.png" alt=""></td>
            <td><img src="./images/ice.png" alt=""></td>
        </tr>`;
    
}

function playagain() {
    isStart = true;
    isGameOver = false;
    isLeaderboard = false;
    leaderboardSection.style.display = "none";
    gameoverSection.style.display = "none";
    game();
}
class Block {
    constructor(image, x, y, width, height) {
        this.image = image;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.velocityX = 0;
        this.velocityY = 0;
        this.direction = "R";

    }


    stop() {
        this.x -= this.velocityX;
        this.y -= this.velocityY;
        this.velocityX = 0;
        this.velocityY = 0;
    }

    directionDog() {
        let random = Math.floor(Math.random() * 4);
        if (random == 0) {
            this.direction = "R";
            this.velocityX = 2;
            this.velocityY = 0;
            this.image = dogRightImage;
        }
        if (random == 1) {
            this.direction = "L";
            this.velocityX = -2;
            this.velocityY = 0;
            this.image = dogLeftImage;
        }
        if (random == 2) {
            this.direction = "U";
            this.velocityX = 0;
            this.velocityY = -2;
            this.image = dogUpImage;
        }
        if (random == 3) {
            this.direction = "D";
            this.velocityX = 0;
            this.velocityY = 2;
            this.image = dogDownImage;
        }
    }


}