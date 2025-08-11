// const matrixA =[
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]

// const matrixB  =[
//     [8,1,7,3],
//     [5,2,500,4],
//     [2,3,12,5]
// ]
// const predictedMatrix = [
//     [24,14],
//     [69,32],
//     [114,50]
// ]

export function getRowsAndCol(array){
    let rows = array.length
    let col = array[0].length
    return [rows,col]
}
export function getSummedRow(row){1
    let sum = 0
    row.forEach((element, i) => {
        sum += element
    });
    return sum
}
export function getMultiplyedRow(rowA,rowB){
    const  multipledRow = new Array(rowA.length)
    rowA.forEach(( _ , i) => {
        multipledRow[i] =  rowA[i] * rowB[i]
    });
    return multipledRow
} 
export function getRotatedArray(array){
    // console.log(array , "this is array")
    let rotatedArray =  new Array(array[0].length)
    array.forEach((currentRow , i)=> {
        let rotatedRow = new Array(array.length)
        array.forEach( (item ,j) => {
            rotatedRow[j] = item[i]
        });
        rotatedArray[i] = (rotatedRow)
    });

    return rotatedArray
}
export function getMultipliedMatrix(matrixA,matrixB){
    if (matrixB.length !== matrixA[0].length){
        console.error("could not multiply due to incosistent width");
        return

    }
    
    const multipledArray = []
    let rotatedB = getRotatedArray(matrixB)
    for(let i = 0; i < matrixA.length; i ++){
        multipledArray.push(new Array(rotatedB.length))
    }
    let [rowsA,colA] = getRowsAndCol(matrixA)
    let [rowsB,colB] = getRowsAndCol(matrixB)
    if (colA !== rowsB){
        console.error("unable to calculate") 
        return
    }
    
    matrixA.forEach((row , r  )=> {
        for(let i = 0; i < matrixB[0].length; i++){
            let mult = getMultiplyedRow(row,rotatedB[i])
            let sum = getSummedRow(mult)
            multipledArray[r][i] = sum
        }
    })
    return multipledArray 
}


