let table=document.createElement("table")

console.log(table)

let tr=document.createElement("tr")
let th=document.createElement("th")
let th1=document.createElement("th")
th.textContent="Subject"
th1.textContent=":Code"
tr.append(th,th1)
table.append(tr)
document.body.append(table)

console.log(tr)