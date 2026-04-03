
//q1
function power(a, b) {
    let result = 1;
    for (let i = 0; i < b; i++) {
        result *= a;
    }
    return result;
}

console.log(power(2, 3)); 

//q2
function leap(year) {
    if (year % 4 === 0)
        console.log("leap year")
    else
        console.log("not a leap year")
}
//q3
function S(a, b, c) {
    return (a + b + c) / 2;
}

function area(a, b, c) {
    let s = S(a, b, c);
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}

//q4
function avg(a, b, c) {
    return (a + b + c) / 3;
}

function per(a, b, c) {
    return (a + b + c) / 3;
}

function mainFunction(a, b, c) {
    console.log(avg(a, b, c));
    console.log(per(a, b, c) + "%");
}

//q5
function myIndex(str, ch) {
    for (let i = 0; i < str.length; i++)
        if (str[i] === ch) return i;
    return -1;
}

//6
function countPairs(str) {
    let count = 0;
    for (let i = 0; i < str.length - 1; i++) {
        let p = str[i] + str[i+1];
        switch(p){
            case "ea": case "ui": case "aa":
                count++;
        }
    }
    return count;
}


//q7
function countPairs(str) {
    let count = 0;
    for (let i = 0; i < str.length - 1; i++) {
        let p = str[i] + str[i+1];
        switch(p){
            case "ea": case "ui": case "aa":
                count++;
        }
    }
    return count;
}

//8
function meter(km){ return km * 1000; }
function feet(km){ return km * 3281; }
function inch(km){ return km * 39370; }
function cm(km){ return km * 100000; }

//9
function overtime(h) {
    return (h > 40) ? (h - 40) * 12 : 0;
}

//10
function notes(a) {
    console.log("100:", Math.floor(a/100));
    console.log("50:", Math.floor((a%100)/50));
    console.log("10:", Math.floor((a%50)/10));
}