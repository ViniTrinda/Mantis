var contadorProd = [0,0]

const over = document.querySelector('.c-over');
const comp =  document.querySelector('.c-comp');

var prods = [
    { 
        id: 0,
        nome:"teste 1",
        src: "src/c1.png",
        desc: "teste sei la oq num sei oq num sei oq la",
        val: "R$2",
        tipo: "oversized"
    },{    
        id: 1,
        nome:"teste 2",
        src: "src/c2.png",
        desc: "teste sei la oq num sei oq num sei oq la",
        val: "R$2",
        tipo: "oversized"
    },{
        id: 2,
        nome:"teste 3",
        src: "src/c3.png",
        desc: "teste sei la oq num sei oq num sei oq la",
        val: "R$2",
        tipo: "oversized"
    },{
        id: 3,
        nome:"teste 4",
        src: "src/c4.png",
        desc: "teste sei la oq num sei oq num sei oq la",
        val: "R$2",
        tipo: "oversized"
    }
];


function addProds(type, index){
    if (contadorProd[index] >= prods.length) return;

    let last = contadorProd[index];
    console.log(last)

    const container = document.createElement("div");
    container.setAttribute("class", "container-prod");

    const lote = prods.slice(last, last + 3);

    const html = lote.map((prod) => `
        <div class="card-prod">
            <div class="prod-dimg">
                <img src="${prod.src}" id="Pimg" alt="">
            </div>
            <div class="prod-info">
                <div>
                    <div class="p-nome">
                        <p id="pp-nome">${prod.nome}</p>
                    </div>
                    <div class="p-val">
                        <p id="pp-val">${prod.val}</p>
                    </div>
                </div>
                <div class="p-btn">
                    <button id="p-btn">Ver Mais</button>
                </div>
            </div>
        </div>`).join("");

        contadorProd[index] += 3;
        container.insertAdjacentHTML("beforeend", html);


        type.append(container);

}

addProds(over, 0);
addProds(comp, 1);

const arrowO = document.querySelector(".c-arrow-over");
const arrowC = document.querySelector(".c-arrow-comp");

arrowO.addEventListener('click', () =>{
    addProds(over, 0);
});

arrowC.addEventListener('click', () =>{
    addProds(comp, 1);
});

window.addEventListener('scroll', () => {
     updHeader(window.scrollY);
});

function updHeader(scroll){
    const header = document.querySelector('.header');

        if (scroll > 30) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.6)';
        header.style.opacity = 0.9;
    } else {
        header.style.boxShadow = 'none';
    }
    
}