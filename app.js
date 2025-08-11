import * as MatrixMultiply from "./multiplyMatrix.js"
import * as render from "./visualizer.js"
// const pointOG =[
//     [13],
//     [31],
//     [7]
// ]
let listOfPoints = [
    [0,0,0],
    [0,0,5],
    [0,5,0],
    [0,5,5],
    [5,0,0],
    [5,0,5],
    [5,5,0],
    [5,5,5],


]
// console.log(MatrixMultiply.getMultipliedMatrix(listOfPoints,yrotationMatrix))
// console.log(listOfPoints)
const projectionMatrix = [
    [1,0,0],
    [0,1,0],
    [0,0,1]
]


//Frames generation  ↓ 

function getRotationMatrixX(angle){
    let matrix = [
        [1,0,0],
        [0,Math.cos(angle),-Math.sin(angle)],
        [0,Math.sin(angle),Math.cos(angle)]
    ]
    return matrix
} 
function getRotationMatrixY(angle){
    let matrix = [
        [Math.cos(angle),0,Math.sin(angle)],
        [0,1,0],
        [-Math.sin(angle),0,Math.cos(angle)]
    ]
    return matrix
} 
let angleY = 1
let angleX = 1
function generateFrame(){
    clearScreen()
    let yrotationMatrix = getRotationMatrixY(angleY)
    let xrotationMatrix = getRotationMatrixX(angleX)
        
    listOfPoints = [
    [0,0,0],
    [0,0,5],
    [0,5,0],
    [0,5,5],
    [5,0,0],
    [5,0,5],
    [5,5,0],
    [5,5,5],
    ]
    listOfPoints = MatrixMultiply.getMultipliedMatrix(listOfPoints,yrotationMatrix)
    listOfPoints = MatrixMultiply.getMultipliedMatrix(listOfPoints,xrotationMatrix)


    let newPixel = MatrixMultiply.getMultipliedMatrix(listOfPoints,projectionMatrix)
    newPixel.forEach(element => {
        render.colourpixel(element[0]*800/32 +400,element[1]*800/32+400,"rgb(255,255,255)")
    });
    
    
    angleY = document.getElementById("sliderY").value
    angleX = document.getElementById("sliderX").value
    // angleY = angleY>Math.PI *2 ?0 :angleY
    // angleY = angleY<0   ?Math.PI*2 :angleY
    // angleX = angleX>Math.PI *2  ?0 :angleX
    // angleX = angleX<0   ?Math.PI*2 :angleX
}
function clearScreen(){
    for(let x = 0 ; x < 32 ; x++){
        for(let y = 0 ; y < 32 ; y++){

            render.colourpixel(x*800/32,y*800/32,"rgba(0, 0, 0, 1)")
        }
    }
        
}

setInterval(generateFrame,100)