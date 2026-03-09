var swiper = new Swiper(".testimonialSlider", {

slidesPerView:5,
centeredSlides:true,
loop:true,
spaceBetween:20,

navigation:{
nextEl:".swiper-button-next",
prevEl:".swiper-button-prev"
},

breakpoints:{

0:{
slidesPerView:3
},

768:{
slidesPerView:5
}

}

});