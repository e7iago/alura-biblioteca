export default function trataErros(erro){
    if(erro.code === 'ENOENT'){
        throw new Error(`Erro ao abrir arquivo`)
    }else{
        return `Erro de aplicação`
    }
}

