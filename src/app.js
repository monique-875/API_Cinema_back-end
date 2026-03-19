
const express = require('express')
const pool = require('./config/database')

const app = express()
app.use(express.json())

const queryAsync = (sql, values = [] ) => {// async  tranforma a função em assincrona
    return new Promise((resolve, reject) => { //retornar o resultado da promesa
        pool.query(sql, values, (err, results) => {
            if(err) reject(err)
            else resolve(results)
        })
    })
}


app.get('/', (req,res) => {
    res.send("API CINEMA")
})

// app.get('/filmes', (req,res) => {
//     pool.query('SELECT * FROM filme', (err, results) =>{
//         res.json(results)
//     })
// }) // função normal

//FUNÇÃO ASSINCRONA

app.get('/filmes', async (req,res) => { // resposta será assincrona e tera que esperar o retorno de alguem
    try{// para tratar erros que podem acontecer durante a execução de um código. Ele não impede que erros aconteçam, mas permite que você controle o que acontece quando um erro surge evitando quebramento inesperado
        const filmes = await queryAsync('SELECT * FROM filme')
        res.json({
            sucesso: true,
            dados: filmes,
            total: filmes.length
        })

    } catch (erro){//executado apenas se um erro ocorrerno  no try
        console.log('Erro ao listar filme:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: ' Erro ao listar filmes',
            erro: erro.message

        })
    }
{

}})



app.get('/filmes/:id', async (req,res) => {// listando um filme espessifico
    try {
        const{id} = req.params

        if(!id || isNaN(id)){// isNan é not a number
            return res.status(400).json({
                    sucesso: false,
                    mensagem: ' ID de filme é inválido'

            })
        } 
        const filme = await queryAsync('Select * From filme WHERE id = ?', [id])

        if (filme.length === 0){
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Filme nao encontrado'
            })
        }
        res.json({
            sucesso: true,
            dados: filme[0]
        })

    } catch (erro) {
        console.log('Erro ao encontrar filme:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: ' Erro ao encontrar filmes',
            erro: erro.message

        })
                
    }
})



app.get('/filmes/:id', (req,res) => {
    const {id} = req.params

    pool.query('SELECT * FROM filme WHERE id = ?', [id],(err, results) =>{
        res.json(results)
    })
})

// rota para o post de uma função assincrona//

// app.post('/filmes', async(req,res) =>{
//     try {
//         const {titulo,genero, duracao, classificacao, data_lancamento} = req.body

//         if(!titulo || !genero || !duracao){
//             return res.status(400).json({
//                 sucesso: false,
//                 mensagem: 'Título, Gênero e Duração são obrigatórios!'
//             })
//         }
        
//         if( typeof duracao !== 'number' || duracao <= 0){// typeof para duração ser um numero !== se nao for  duracao <= 0//
//             return res.status(400).json({
//                 sucesso: false,
//                 mensagem: ' Duração deve ser um numeron positivo'
//             })

//         } 
//         const novoFilme = {
//             titulo: titulo.trim(),//modificando
//             genero: genero.trim(),
//             duracao,// nao está modificando
//             classificacao: classificacao || null,
//             data_lancamento: data_lancamento || null
//         }

//         const resultado = await queryAsync('INSERT INT filme SET?', [novoFilme]) //tentativa de salvar no banco de dados

//          res.status(201).json({
//             sucesso: true,
//             mensagem: 'filme cadastrado com sucesso',
//             id: resultado.insertId
//         })
//     } catch (erro) {
//         console.log('Erro ao salvar filme')

//         res.status(500).json({
//             sucesso: false,
//             mensagem: ' Erro ao salvar filme.',
//             erro: erro.message

//         })
        
//     }

// })


// rota para o  post de uma  função assincrona
app.post('/filmes', async(req,res) =>{
    try {
        const {titulo, genero, duracao, classificacao, data_lancamento} = req.body

        if(!titulo || !genero || !duracao){
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Título, genero e ducação são obrigatórios'
            })
        }

        if(typeof duracao !== 'number' || duracao <= 0 ){// typeof para duração ser um numero !== se nao for  duracao <= 0//
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Duração deve ser um número positivo.'
            })
        }

        const novoFilme = {
            titulo: titulo.trim(),
            genero: genero.trim(),
            duracao,
            classificacao: classificacao || null,
            data_lancamento: data_lancamento || null
        }

        const resultado = await queryAsync('INSERT INTO filme SET ?',[novoFilme])//tentativa de salvar no banco de dados

        res.status(201).json({
            sucesso: true,
            mensagem: 'Filme cadastrado com sucesso.',
            id: resultado.insertId
        })
    } catch (erro) {
        console.error('Erro ao salvar filme:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao salvar filme.',
            erro: erro.message
        })
    }
} )


// rota PUT
// app.put('/filmes/:id', async (req,res) => {
//     try {
//         const {id}= req.params
//         const {titulo, genero, duracao, classificacao, data_lancamento} = req.body

//        if(!id || isNaN(id)){
//         return res.status(400).json({
//             sucesso: false,
//             mensagem: ' ID filme invalído.'
//         })
//        } 
//         const filmeExiste = await queryAsync('Select * From filme WHERE id = ?', [id])

//          if (filmeExiste.length === 0){
//             return res.status(404).json({// 404 quando nao localiza uma informação
//                 sucesso: false,
//                 mensagem: 'Filme nao encontrado'
//             })
//         }

//          const filmeAtualizado = {}

//          if(titulo !== undefined)filmeAtualizado.titulo = titulo.trim()
//          if(genero !== undefined)filmeAtualizado.genero = genero.trim()
//          if(duracao !== undefined){
//             if(typeof duracao !== 'number' || duracao <= 0){
//                 return res.status(400).json({
//                     sucesso: false,
//                     mensagem: ' Duração deve ser um numero ´positivo'
//                 })
//             }
//             filmeAtualizado.duracao = duracao
//          }
//         if (classificacao !== undefined)filmeAtualizado.classificacao = classificacao
//         if(data_lancamento !== undefined)filmeAtualizado.data_lancamento = data_lancamento 

//         if(Object.keys(filmeAtualizado). length === 0) {// analiza todos os objetos presentes no java
//             return res.status(400).json({
//             sucesso: false,
//             mensagem: ' Nenhum campo para atualizar'
//         })
//     }
//     await queryAsync(' Update filme SET ? WHERE id = ?', [filmeAtualizado, id])
//     res.json({
//         sucesso: true,
//         mensagem: ' Filme atualizado com sucesso'
//     })
//     }catch (erro) {
//          console.error('Erro ao salvar filme:', erro)
//         res.status(500).json({
//             sucesso: false,
//             mensagem: 'Erro ao atualizar filme.',
//             erro: erro.message
//         })
//     }
// } )

//Rota PUT

app.put('/filmes/:id', async (req,res) =>{
    try {
        const {id} = req.params
        const {titulo, genero, duracao, classificacao, data_lancamento} = req.body

        if(!id || isNaN(id)){
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID filme inválido.'
            })
        }

        const filmeExiste = await queryAsync('SELECT * FROM filme WHERE id = ?', [id])
       
        if(filmeExiste.length === 0){
            return res.status(404).json({// 404 quando nao localiza uma informação
                sucesso: false,
                mensagem: 'Filme não encontrado.'
            })
        }

        const filmeAtualizado = {}

        if(titulo !== undefined) filmeAtualizado.titulo = titulo.trim()
        if(genero !== undefined) filmeAtualizado.genero = genero.trim()
        if(duracao !== undefined){
            if(typeof duracao !== 'number' || duracao <= 0){
                return res.status(400).json({
                    sucesso: false,
                    mensagem: 'Duracao deve ser um número positivo.'
                })
            }
            filmeAtualizado.duracao = duracao
        }
        if(classificacao !== undefined) filmeAtualizado.classificacao = classificacao
        if(data_lancamento !== undefined) filmeAtualizado.data_lancamento = data_lancamento

        if(Object.keys(filmeAtualizado).length === 0){// analiza todos os objetos presentes no java
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Nenhum campo para atualizar'
            })
        }

        await queryAsync('UPDATE filme SET ? WHERE id = ?',[filmeAtualizado, id])
        res.json({
            sucesso: true,
            mensagem: 'Filme atualizado.'
        })

    } catch (erro) {
        console.error('Erro ao atualizar filme:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao atualizar filme.',
            erro: erro.message
        })
       
    }
})

   // Rota com delet
   
 app.delete('/filmes/:id', async (req,res) =>{
    try {
        const {id} = req.params

        if(!id || isNaN(id)){
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID filme inválido.'
            })
        }

        const filmeExiste = await queryAsync('SELECT * FROM filme WHERE id = ?', [id])
       
        if(filmeExiste.length === 0){
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Filme não encontrado.'
            })
        }

        await queryAsync('DELETE FROM filme WHERE id = ?', [id])

        res.status(200).json({
            sucesso: true,
            mensagem:'Filme apagado'
        })
    } catch (erro) {
        console.error('Erro ao apagar filme:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao apagar filme.',
            erro: erro.message
        })
    }
})
        
   

module.exports = app //Comando que cria a conexao de fato com todas as informações sensíveis
