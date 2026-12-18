const bolso = document.querySelector('.bolso')
const lula = document.querySelector('.lula')
const point = document.querySelector('.point')
const clouds = document.querySelector('.clouds')

var ponto = 0
var numero = 0
lula.style.right = '-140px';
lula.style.display = 'block';

const points = setInterval(() => {
    ponto = ponto + 1
    point.innerHTML = ponto
}, 2000);

const jump = () => {
    bolso.classList.add('jump')
    setTimeout(() => {
        bolso.classList.remove('jump')
    }, 900);
}

const loop = setInterval(() => {
    const lulaPosition = lula.offsetLeft
    const cloudsPosition = clouds.offsetLeft
    const bolsoPosition = +window.getComputedStyle(bolso).bottom.replace('px','')

    if (lulaPosition <= 90 && lulaPosition > 0  && bolsoPosition < 60) {
        lula.style.animation = 'none'
        lula.style.left = `${lulaPosition}px`

        bolso.style.animation = 'none'
        bolso.style.bottom = `${bolsoPosition}px`

        bolso.src = './images/bolso_perdeu.gif'

        clouds.style.animation = 'none'
        clouds.style.left = `${cloudsPosition}px`
        
        clearInterval(loop)
        clearInterval(points)

        if (confirm("Você perdeu! Jogar de Novo?") == true) {
            window.location.reload();
        }
        
    } 
},10)

document.addEventListener("click", jump)
document.addEventListener("keydown", jump)


lula.addEventListener('animationiteration', () => {
    numero = numero + 1;
    if( numero > 4) { numero = 1 }
    
    lula.src = `./images/boneco${numero}.gif`
    
    if (numero===1) {
        lula.style.height = '150px';
        lula.style.bottom = '-10px';
    } else if (numero===2) {
        lula.style.height = '140px';
        lula.style.bottom = '0px';
    } else {
        lula.style.height = '150px';
        lula.style.bottom = '-2px';
    }
});