 var subMenu=document.querySelector(`.submenu`);
 var openSubMenu= document.querySelector(`.open_submenu`);

openSubMenu.addEventListener(`click`, function(){
    subMenu.classList.toggle(`show`);
})

document.addEventListener(`click`, function(e){
    if(SubMenu.classList.contains(`show`)
    && !SubMenu.contains(e.target)
    && !openSubMenu.contains(e.target)){

        subMenu.classList.remove(`show`);
    }
})