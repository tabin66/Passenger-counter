let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
//console.log(countEl)
let count = 0
console.log(saveEl)
let savCounts = []

function increment() {
    count += 1
    countEl.innerText = count
}

function save() {
    savCounts.push(count)
    saveEl.innerText = savCounts.join("-")
    count = 0
    countEl.innerText = count
    //console.log(count)
}
