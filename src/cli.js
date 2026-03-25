import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import trataErros from './erros/handleErros.js';
import { contaPalavras } from './index.js';
import { Command } from 'commander';

const program = new Command();

program
    .version(`0.0.1`)
    .option('-t, --texto <string>', 'caminho do texto a ser processado')
    .action((options) => {
        const { texto } = options;

        if( !texto ){
            console.error(chalk.red('Erro: inserir caminho de origem'));
            program.help();
            return;
        }

        const caminhoTexto = path.resolve(texto);

        try {
            processaArquivo(caminhoTexto);
            console.log(chalk.green('Texto processado com sucesso')) ;
        } catch (error) {
            console.error('Erro no processamento', error)
        }
    })

program.parse()

//const caminhoArquivo = process.argv[2];

function processaArquivo(caminhoTexto) {
    
    fs.readFile(caminhoTexto, 'utf-8', (erro, texto) => {
        try {
            if(erro) throw erro;
            console.log(contaPalavras(texto));   
        } catch (error) {
            console.log(trataErros(error));
        }
    });

}
