
export function contaPalavras(texto){
    return quebraParagrafos(texto);
}

/*
    Criar um array com as palavras
    Contar as ocorrências de cada palavra
    Criar um resultado
*/
function quebraParagrafos(texto){
    const paragrafos = texto.toLowerCase().split('\n');
    
    const listaPalavras = paragrafos
        .filter((paragrafo) => paragrafo)
        .flatMap((paragrafo) => paragrafo.split(" ") )
    
    return verificaPalavrasDuplicadas(listaPalavras);
}

function limpaPalavra(palavra) {
    return palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
}

function verificaPalavrasDuplicadas(listaPalavras) {

    // const listaPalavras = texto.split(" ");
    const resultado = {};

    listaPalavras.forEach(palavra => {
        if (palavra.length > 3){
            const palavraLimpa = limpaPalavra(palavra)
            resultado[palavraLimpa] = (resultado[palavraLimpa] || 0) + 1;
        }
    });

    return filtraOcorrencias(resultado);
}

function filtraOcorrencias(palavras){
    const palavrasFiltradas = [];

    Object.keys(palavras).forEach(palavra => {
        if(palavras[palavra] > 3){
            palavrasFiltradas.push({ [palavra]: palavras[palavra]})
        }
    });

    return palavrasFiltradas
}