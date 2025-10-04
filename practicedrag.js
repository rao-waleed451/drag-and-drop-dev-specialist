
let container=document.querySelector(".container");
let btns=document.querySelectorAll(".container button");


btns.forEach((btn)=>{
    btn.addEventListener("dragstart",()=>{
         btn.classList.add("dragging")
    })
    btn.addEventListener("dragend",()=>{
        btn.classList.remove("dragging")
    })
})

container.addEventListener("dragover",(e)=>{
     e.preventDefault();
     
     let afterElement= getAfterElement(container,e.clientX,e.clientY)
     console.log(afterElement)
     let selected=document.querySelector(".dragging")
     if(selected && afterElement){
        afterElement.before(selected)
     }else{
        container.appendChild(selected)
     }
})

function getAfterElement(container,x,y){
let containerChild=document.querySelectorAll("button:not(.dragging)");
let containerChilds=[...containerChild]
 let samerow=containerChilds.filter((el)=>{
           let area=el.getBoundingClientRect()
           if(area.top<y && area.bottom> y){
            return el
           }
           
 })
   return samerow.reduce((closest,el)=>{
        let elarea=el.getBoundingClientRect();
        let offset=x-elarea.left-elarea.width/2
        if(offset<0 && offset>closest.offset){
            return {offset:offset,element:el}
        }else{
            return closest
        }
    },{offset:Number.NEGATIVE_INFINITY}).element
}