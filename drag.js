let btns=document.querySelectorAll("button");
let leftContainer=document.querySelector(".left")
let rightContainer=document.querySelector(".right")
let cons=document.querySelectorAll(".con")

btns.forEach((btn)=>{
    btn.addEventListener("dragstart",()=>{
        btn.classList.add("dragging")
    })
    btn.addEventListener("dragend",()=>{
        btn.classList.remove("dragging") // jasa he ma btn ko drag karna bnd kron ga ya b ya class remove ho jye gi
    })
})

cons.forEach((con)=>{
    con.addEventListener("dragover",(e)=>{
        e.preventDefault()
       let element= dragAfterElement(con,e.clientY)
       console.log(element)
        let selected=document.querySelector(".dragging");
        if(element){
            element.before(selected)
        }else{
            con.appendChild(selected)
        }
    })
})

// here we will make the function jo dragging element ka necha wala element ka btae ga ka konsa ha

let dragAfterElement=(container,y)=>{
    let dragables=container.querySelectorAll("button:not(.dragging)")  // ya hamara container  ka ander sa sara element dega except the element which has the dragging class
    let dragableElements=[...dragables] // ma directly nodelist per array ka operations nhi kar sakta is liya mana spread operator use kiya iska liya
   return dragableElements.reduce((closet,el)=>{
        let box=el.getBoundingClientRect()
      let offset=y-box.top-box.height/2;
      if(offset<0 && offset>closet.offset){
        return {offset:offset, element:el}
      }else{
       return closet
      }
    },{offset:Number.NEGATIVE_INFINITY}).element  // hamara closet sabsa small hona chahiya jis sa chota koi number na ho
}


///// here i will start the styling of the second container

let containerr=document.querySelector(".container2");
let buttons=document.querySelectorAll(".container button");
let selected;
buttons.forEach((btn)=>{
    btn.addEventListener("dragstart",(e)=>{
        btn.classList.add("dragging")
        selected=document.querySelector(".dragging")
        console.log(selected)
       
    })
    
})

containerr.addEventListener("dragover",(e)=>{
    e.preventDefault()
     let afterElement=getAfterElement(containerr,e.clientX,e.clientY)
      if (afterElement == null) {
  containerr.appendChild(selected);
} else {
  containerr.insertBefore(selected, afterElement);
}

})

function getAfterElement(container,x,y){
      let children=container.querySelectorAll("button:not(.dragging)")
      let containerChilds=[...children];

     let samerow = containerChilds.filter(el => {
  const area = el.getBoundingClientRect();
  const centerY = area.top + area.height / 2;
  return Math.abs(y - centerY) < 30; // 20px vertical tolerance
});

     return samerow.reduce((closest,el)=>{
           let area=el.getBoundingClientRect();
           let offset=x-area.left-area.width/2
           console.log(offset)
           if(offset<0 && offset>closest.offset){
            return {offset:offset,element:el}
           }else{
           return closest
           }
      },{offset:Number.NEGATIVE_INFINITY}).element
}