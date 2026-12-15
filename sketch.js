let images = []
let currentImage = 0

async function setup(){
createCanvas(320, 180)

images.push(await loadImage("assets/1christmascardscene.png"))
images.push(await loadImage("assets/2christmascardscene.png"))
images.push(await loadImage("assets/3christmascardscene.png"))
console.log(images)

}

function draw(){

    if(images.length > currentImage){
        image(images[currentImage], 0, 0)
    }
}

function mouseClicked(){
currentImage = currentImage + 1
if(currentImage >= images.length){
    currentImage = 0
}
}