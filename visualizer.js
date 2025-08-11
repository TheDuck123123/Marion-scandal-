
const screen = document.getElementById("screen")
const ctx = screen.getContext("2d")
export function colourpixel(x,y,colour){
    ctx.fillStyle = colour
    ctx.fillRect(x,y,800/32,800/32)
}

