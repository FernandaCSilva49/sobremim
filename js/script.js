
// marrie

const imagensM = ["imagens/marrie.jpeg", "imagens/marrie1.jpeg", "imagens/marrie2.jpeg"];
let indiceM = 0;

function trocarImagemM() {
    // Avança para a próxima imagem
    indiceM = (indiceM + 1) % imagensM.length;

     // Troca o src da imagem
    const img = document.getElementById("murrie");
    img.src = imagensM[indiceM];
}

// ---------------------

// chise

const imagensC = ["imagens/chise.jpeg", "imagens/chise1.jpeg", "imagens/chise2.jpeg"];
let indiceC = 0;

function trocarImagemC() {
    // Avança para a próxima imagem
    indiceC = (indiceC + 1) % imagensC.length;

     // Troca o src da imagem
    const img = document.getElementById("chise");
    img.src = imagensC[indiceC];
}

// ------------------

// howl 

const imagensH = ["imagens/howl.jpeg", "imagens/howl1.jpeg", "imagens/howl2.jpeg"];
let indiceH = 0;

function trocarImagemH() {
    // Avança para a próxima imagem
    indiceH = (indiceH + 1) % imagensH.length;

     // Troca o src da imagem
    const img = document.getElementById("howl");
    img.src = imagensH[indiceH];
}

// ------------------

// gina 

const imagensG = ["imagens/gina.jpeg", "imagens/gina1.jpeg", "imagens/gina2.jpeg"];
let indiceG = 0;

function trocarImagemG() {
    // Avança para a próxima imagem
    indiceG = (indiceG + 1) % imagensG.length;

     // Troca o src da imagem
    const img = document.getElementById("gina");
    img.src = imagensG[indiceG];
}

