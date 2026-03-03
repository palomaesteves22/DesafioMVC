let musicas = [
    { id: 1, nome: ' Shape of you', link: 'https://www.youtube.com/watch?v=JGwWNGJdvx8;' },
    { id: 2, nome: 'Exagerado', link: 'https://www.youtube.com/watch?v=u5u48yCp08Q; '},
    { id: 3, nome: 'ChrisStapleton', link: 'https://www.youtube.com/watch?v=l6_w3887Rwo&list=PL3HHaEUegyKeQjAxmzunbMseV3WzZ3790&index=5&#39; '},
];

let proximoId = 4;

//Gets

function listarTodos() {
    return musicas;
}

function buscarPorId(id) {
    return musicas.find(m => m.id === id);
}

function buscarPorNome(nome) {
    return musicas.find((m) => m.nome.toLowerCase() === nome.toLowerCase());
}

//Post

function criar(dados) {
    const novaMusica = {
        id: proximoId++,
        autor: dados.autor,
        link: dados.link,
    };
    musicas.push(novaMusica);
    return novaMusica;
}

//Put

function atualizar(id, dados) {
    const indice = musicas.findIndex(m => m.id === id);
    if (indice === -1){
        return null;
    }

    musicas[indice] = {
        id,
        autor: dados.autor,
        link: dados.link,
    };
    return musicas[indice];
}
   
//Delete

function deletar(id) {
    const indice = musicas.findIndex(m => m.id === id);
    if (indice === -1) {
        return false;
    }

    musicas.splice(indice, 1);
    return true;
}

module.exports = {
    listarTodos,
    buscarPorId,
    buscarPorNome,
    criar,
    atualizar,
    deletar,
};