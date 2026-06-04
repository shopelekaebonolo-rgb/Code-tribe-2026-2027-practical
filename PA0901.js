function calculatemark(marks){
    if (marks >= 80 && marks <= 100){
        console.log("level 7")
    } else if (marks >= 70 && marks <= 79){
        console.log("level 6")
    } else if (marks >= 60 && marks <= 69){
        console.log("level 5")
    } else if (marks >= 50 && marks <= 59){
        console.log("level 4")
    } else if (marks >= 40 && marks <= 49){
        console.log("level 3")
    } else if (marks >= 30 && marks <= 39){
        console.log("level 2")
    } else {
        console.log("level 1")
    }
}

calculatemark(90)