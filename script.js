a=document.getElementById("main")
r=Math.floor(Math.random()*10)
arr=["https://plus.unsplash.com/premium_vector-1721077382049-f4deff3c4cf7?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
"https://plus.unsplash.com/premium_vector-1721077382091-f4f98604c096?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3wxfHx8ZW58MHx8fHx8",
"https://plus.unsplash.com/premium_vector-1728745645978-c211c00af7b8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
"https://plus.unsplash.com/premium_vector-1753363866429-fd48b04728d1?q=80&w=1026&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
"https://plus.unsplash.com/premium_vector-1722874378149-3539d8a34a50?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
"https://plus.unsplash.com/premium_vector-1729083467325-2eea09a4679e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D"]
div=""
for(let i=1;i<=60;i++){
    r=Math.floor(Math.random()*arr.length)
    div +=`<div class="card"><img src= ${arr[r]}></div>`
    
}
a.innerHTML=div