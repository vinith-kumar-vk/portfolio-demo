/*==================== MENU SHOW Y HIDDEN ====================*/

const navMenu = document.getElementById('nav-menu'),
navToggle = document.getElementById('nav-toggle'),
navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
    navMenu.classList.add('show-menu')
    })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */

if(navClose){
navClose.addEventListener('click', () =>{
    navMenu.classList.remove('show-menu')
})
}
/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav_link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')

    navMenu.classList.remove('show-menu')
}

navLink.foreach(n => n.addEventListener('click', linkAction))

//change background header//
/*function scrollHeader(){
    const nav = document.getElementById('header')

    if(this.scrolly >= 80) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header')

    }
    
 window.addEventListener('scroll', scrollHeader)*/










    