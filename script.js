let witches;
let witchCount = 1;
let witchImageNames = ["sea-witch-left.png", "sea-witch-right.png"];
let witchHeight = 270;
let witchWidth = 330;
let witchVelocityX = 5;
let witchVelocityY = 5;

let gameWidth = window.screen.width;
let gameHeight = window.screen.height * 3/4;

let score = 0;

window.onload = function() {
    setTimeout(addWitches, 2000); //wait 2 seconds before adding witches
    setInterval(moveWitches, 1000/60); //60 frames per second

    setInterval(spawnBubble, 1500);
}

function spawnBubble(){
    let bubble = document.createElement("div");
    let size = Math.random() * 15 + 5; // random small size
    bubble.classList.add("bubble");
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";
    bubble.style.left = Math.random() * gameWidth + "px";
    bubble.style.bottom = "0px";
    bubble.style.animationDuration = (Math.random() * 3 + 3) + "s";
    document.body.appendChild(bubble);
    setTimeout(() => {
        document.body.removeChild(bubble);
    }, 5000);
}

function addWitches() {
    witches = [];
    witchCount = Math.floor(Math.random() * 2) + 2; //2 to 3 witches
    for (let i = 0; i < witchCount; i++) {
        let witchImageName = witchImageNames[Math.floor(Math.random() * 2)];

        let witchImage = document.createElement("img");
        witchImage.src = witchImageName;
        witchImage.width = witchWidth;
        witchImage.height = witchHeight;
        witchImage.draggable = false;
        witchImage.style.position = "absolute";

        //shoot witch on click
        witchImage.onclick = function() {
            let witchShotSound = new Audio("witch-hit.mp3")
            witchShotSound.play();
            score += 1;
            document.getElementById("score").innerHTML= score;
            document.body.removeChild(this);
            let remainingWitches = [];
            for (let i = 0; i < witches.length; i++) {
                if (witches[i].image != this) {
                    remainingWitches.push(witches[i]);
                }
            }
            witches = remainingWitches;
            if (witches.length == 0) {
                addMermaid();
            }
        }
    
        document.body.appendChild(witchImage);

        let witch = {
            image: witchImage,
            x : randomPosition(gameWidth - witchWidth),
            y : randomPosition(gameHeight - witchHeight),
            velocityX : witchVelocityX,
            velocityY : witchVelocityY,
        };

        witch.image.style.left = String(witch.x) + "px";   //x position
        witch.image.style.top = String(witch.y) + "px";    //y position

        if (witch.image.src.includes(witchImageNames[0])){
            witch.velocityX = -witchVelocityX;
        }
        witches.push(witch);

    }
}

function moveWitches() {
    for (let i = 0; i < witches.length; i++) {
        let witch = witches[i];
        witch.x += witch.velocityX;
        if (witch.x < 0 || witch.x + witchWidth > gameWidth) {
            witch.x -= witch.velocityX;
            witch.velocityX *= -1;
            if (witchVelocityX < 0){
                witch.image.src = witchImageNames[0]; //face left
            }
            else{
                witch.image.src = witchImageNames[1]; //face right
            }
        }

        witch.y += witch.velocityY;
        if (witch.y < 0 || witch.y + witchHeight > gameHeight) {
            witch.y -= witch.velocityY;
            witch.velocityY *= -1;
        }

        witch.image.style.left = String(witch.x) + "px";   //x position
        witch.image.style.top = String(witch.y) + "px";    //y position
    }
}

function addMermaid() {
    let mermaidImage = document.createElement("img");
    mermaidImage.src = "mermaid_witch.png";
    mermaidImage.width = 500;
    mermaidImage.height = 310;
    mermaidImage.draggable = false;

    mermaidImage.style.position = "fixed";
    mermaidImage.style.bottom = "0px";
    mermaidImage.style.left = "50%";
    document.body.appendChild(mermaidImage);

    let MermaidScoreSound = new Audio("victory.mp3");
    MermaidScoreSound.play();

    setTimeout(function() {
        document.body.removeChild(mermaidImage);
        addWitches();
    }, 3000); //mermaid stays for 3 seconds
}

function randomPosition(limit) {
    return Math.floor(Math.random() * limit);
}
