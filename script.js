var btn = document.querySelector('button')
var h2 = document.querySelector('h2');
var inner = document.querySelector('.inner');
var p = document.querySelector('p')


grow = 0;

btn.addEventListener('click', function () {
    btn.innerHTML = 'Downloading.....'
    btn.style.pointerEvents = 'none'

    var num = 50 + Math.floor(Math.random() * 50)
    p.innerHTML = 'Downloaded in ' + num / 10 + ' seconds';

    var inter = setInterval(() => {
        grow++
        h2.innerHTML = grow + '%'
        inner.style.width = grow + '%'
    }, num);

    setTimeout(() => {
        clearInterval(inter);
        btn.innerHTML = 'Downloded';
    }, num * 100);

    console.log('Downloaded in ', num / 10, 'seconds')
})