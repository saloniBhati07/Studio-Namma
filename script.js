let menus= document.querySelector(".menu-p");
let overlay= document.querySelector(".overlay");
let flag=1
menus.addEventListener("click",() => {
    if (flag) {
          overlay.style.top="0%"
          menus.textContent="close"
    overlay.style.transform="rotate(5deg)"
    flag=0
    }
    else{
        overlay.style.top="-120%"
        overlay.style.transform="rotate(-5deg)"
        menus.textContent="menu"
        flag=1
    }
  

})