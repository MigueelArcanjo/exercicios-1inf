const prompt = require("prompt-sync")()

let limiteEstoqueBaixo = Number(prompt("Limite de estoque baixo: "))

let quantidade = Number(prompt("Quantidade de produtos: "))

let catalogo = []

for (let i = 0; i < quantidade; i++) {
    let nome = prompt("Nome do produto: ")
    let preco = Number(prompt("Preço do produto: "))
    let estoque = Number(prompt("Estoque do produto: "))

    let produto = {
        nome: nome,
        preco: preco,
        estoque: estoque
    }

    catalogo.push(produto)
}

let produtoMaisCaro = catalogo[0]
for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].preco > produtoMaisCaro.preco) {
        produtoMaisCaro = catalogo[i]
    }
}
produtoMaisCaro = produtoMaisCaro.nome

let estoqueTotal = 0
for (let i = 0; i < catalogo.length; i++) {
    estoqueTotal += catalogo[i].estoque
}

let produtosComEstoqueBaixo = 0 

for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].estoque <= limiteEstoqueBaixo) {
        produtosComEstoqueBaixo++
    }
}

let nomeProdutoAlterar = prompt("Nome do produto que vc quer alterar: ")
let aumentoPreco = Number(prompt("Aumento do preço: "))

for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].nome === nomeProdutoAlterar) {
        catalogo[i].preco = catalogo[i].preco + aumentoPreco
    }
}

let resumo = `
Produto mais caro: ${produtoMaisCaro}
Estoque atual: ${estoqueTotal}
Produtos com estoque baixo: ${produtosComEstoqueBaixo}
`

console.log(resumo)

module.exports = {
    catalogo,
    limiteEstoqueBaixo,
    produtoMaisCaro,
    estoqueTotal,
    produtosComEstoqueBaixo,
    resumo
}
