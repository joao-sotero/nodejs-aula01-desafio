const fs = require('fs/promises');
const path = require('path');

module.exports = async () => {
    const dir = path.join(__dirname, 'data');
    let file = path.join(dir, 'info.txt');
    try{
        console.log('Criando diretório...');
        await fs.mkdir(dir, {recursive: true});

        console.log('Criando arquivo...');
        await fs.writeFile(file, 'Olá, este é um teste de manipulação de arquivos com Node.js!');

        console.log('Lendo arquivo...');
        let data = await fs.readFile(file, 'utf8');
        console.log(data);

        console.log('Adicionando data ao arquivo...');
        await fs.appendFile(file, `\n ${new Date().toISOString()}`);

        console.log('Lendo diretório...');
        const dirs = await fs.readdir(dir);
        console.log(dirs);

        console.log('Renomeando arquivo...');
        await fs.rename(file, path.join(dir, 'log.txt'));
        file = path.join(dir, 'log.txt');

        console.log('Lendo arquivo renomeado...');
        data = await fs.readFile(file, 'utf8');
        console.log(data);

        console.log('Excluindo arquivo e diretório...');
        await fs.unlink(file);
        await fs.rmdir(dir);
    }catch(err){
        console.error('Erro ao criar diretório:', err);
    }
}