var btnPlus= document.querySelectorAll(".fa-plus-circle");
var btnmois= document.querySelectorAll(".fa-minus-circle");
var trash= document.querySelectorAll(" .fa-trash-alt");
var heart= document.querySelectorAll(".fa-heart");





for (let i=0; i<btnPlus.length; i++){
    btnPlus[i].addEventListener('click', function(){
        btnPlus[i].nextElementSibling.innerText++
        SommeTotale()
    }
    )
}
for (let j=0; j<btnmois.length; j++){
    btnmois[j].addEventListener('click', function(){
        if (btnmois[j].previousElementSibling.innerText>0){
            btnmois[j].previousElementSibling.innerText--
        }
        SommeTotale()
    }
    )
}
for (let k=0; k<heart.length; k++){
    heart[k].addEventListener('click', function(){
        if (heart[k].style.color==="black"){
            heart[k].style.color="red"
        } else {
            heart[k].style.color="black"
        }
    }
    
    )
}
for (let l=0; l<trash.length; l++){
    trash[l].addEventListener('click', function(){
        trash[l].parentElement.parentElement.parentElement.remove()
        SommeTotale()
    }
    )
}

function SommeTotale(){
    var prices = document.querySelectorAll('.unit-price')
    var qte = document.querySelectorAll('.quantity')
    var total = document.querySelector('.total')
    var sum = 0

    for(let i = 0; i < qte.length; i++){
        sum = sum + prices[i].innerText * qte[i].innerText
    }

    total.innerText = sum
}