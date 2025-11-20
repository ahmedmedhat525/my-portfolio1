let stars = document.getElementById('stars');
let stars1 = document.getElementById('stars1');
let moon = document.getElementById('moon');
let mountains = document.getElementById('mountains4');
let river = document.getElementById('river5');
let boat = document.getElementById('boat6');
let cen = document.querySelector('#cen');

 
window.onscroll= function() {
    let value = scrollY;
    stars.style.left = value  + 'px';
    stars1.style.left = value  + 'px';
    moon.style.top = value * 2 + 'px';
    mountains.style.top = value * 1.5 + 'px';
    river.style.transform = 'translateY(' + value * 2+ 'px)';
    boat.style.top = value  + 'px';
    boat.style.left = value * 1.5 + 'px';
    cen.style.fontSize = value *0.25 + 'px';
    if(scrollY>=110){
        cen.style.fontSize =0.25* (110 + 'px');
        cen.style.position = "fixed";}

        if(scrollY>=550){
            cen.classList.add('hidden');        }
        else {
            cen.classList.remove('hidden');

        }
    if(scrollY >= 271){
        document.body.style.background = "linear-gradient(rgba(23, 13, 78, 0.89), rgba(62, 59, 168, 1))";
    } else {
        document.body.style.background = "linear-gradient(rgb(86, 3, 88), rgb(220, 6, 128))";
    }
if(scrollY >= 750){
    document.querySelector('.header1').style.display = "block";
    document.querySelector('.header1').style.position = "fixed";
document.querySelector('.header1').style.top = "0";
}
else {
    document.querySelector('.header1').style.display = "none";
  
}
};
