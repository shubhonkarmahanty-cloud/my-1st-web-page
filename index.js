const nextEle = document.querySelector(".next")
const prevEle = document.querySelector(".prev")
const imgcontainer = document.querySelector(".img-container")
const allImg = document.querySelectorAll(".img")

let count = 1;
let timeout;

nextEle.addEventListener("click",()=>{
    count ++
    clearTimeout(timeout)
    updateimg();
})
prevEle.addEventListener("click",()=>{
    count --
    clearTimeout(timeout)
    updateimg();
})
updateimg()

// update img

function updateimg(){
    if(count > allImg.length){
        count = 1;
    }else if(count< 1){
        count= allImg.length;
    }
    imgcontainer.style.transform= `translateX(${-(count -1)*100}%)`

    timeout = setTimeout(()=>{
        count++
        updateimg()
    },2000)
}
