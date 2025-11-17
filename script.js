var card = document.querySelectorAll('.card')

card.forEach(function (cardElement) {

    var like = cardElement.querySelector('i')

    cardElement.addEventListener('dblclick', function () {
        like.style.transform = 'scale(1)'
        setTimeout(function(){
            like.style.transform = 'scale(0)'
        },500)
        console.log('clicked')
    })
})