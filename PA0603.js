let marks = [80, 90, 75, 85, 95, 70, 55]

function calculateMark(){
    let totalmarks = 0;
    for(let i = 0; i < 3; i++){
        totalmarks += marks[i]
    }
    return totalmarks ;
}
 calculateMark();
 console.log(calculateMark())