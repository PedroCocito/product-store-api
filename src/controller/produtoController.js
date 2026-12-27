import mongoose from 'mongoose';
import Produto from '../model/Produto.js';

class ProdutoController {

    // POST /products
    async criar(req, res) {
        try {
            const produto = await Produto.create(req.body);

            res.status(201).json({
                sucesso: true,
                dados: produto
            });
        } catch (error) {
            res.status(400).json({
                sucesso: false,
                erro: error.message
            });
        }
    };

    // GET /products
    async listar(req, res) {
        try {
            const page = Math.max(parseInt(req.query.page) || 1, 1);
            const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
            const skip = (page - 1) * limit;

            const filtro = {};

            if (req.query.search) filtro.$text = { $search: req.query.search };
            if (req.query.categoria) filtro.categoria = req.query.categoria;
            if (req.query.destaque) filtro.destaque = req.query.destaque === 'true';
            if (req.query.ativo) filtro.ativo = req.query.ativo === 'true';

            const [produtos, total] = await Promise.all([
                Produto.find(filtro)
                    .sort({ createdAt: -1 })
                    .skip(skip)
                    .limit(limit),

                Produto.countDocuments(filtro)
            ]);

            res.json({
                sucesso: true,
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                dados: produtos
            });
        } catch (error) {
            res.status(500).json({
                sucesso: false,
                erro: error.message
            });
        }
    };

    // GET /products/:id
    async buscar(req, res) {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: 'ID de produto inválido.'
                });
            }

            const produto = await Produto.findById(req.params.id);

            if (!produto) {
                return res.status(404).json({
                    sucesso: false,
                    mensagem: 'Produto não encontrado.'
                });
            }

            res.json({
                sucesso: true,
                dados: produto
            });
        } catch (error) {
            res.status(500).json({
                sucesso: false,
                erro: error.message
            });
        }
    };

    // PUT /products/:id
    async atualizar(req, res) {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: 'ID de produto inválido.'
                });
            }

            const produto = await Produto.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

            if (!produto) {
                return res.status(404).json({
                    sucesso: false,
                    mensagem: 'Produto não encontrado.'
                });
            }

            res.json({
                sucesso: true,
                dados: produto
            });
        } catch (error) {
            res.status(400).json({
                sucesso: false,
                erro: error.message
            });
        }
    };

    // DELETE /products/:id
    async excluir(req, res) {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: 'ID de produto inválido.'
                });
            }

            const produto = await Produto.findByIdAndDelete(req.params.id);

            if (!produto) {
                return res.status(404).json({
                    sucesso: false,
                    mensagem: 'Produto não encontrado.'
                });
            }

            res.json({
                sucesso: true,
                mensagem: 'Produto removido com sucesso.'
            });
        } catch (error) {
            res.status(500).json({
                sucesso: false,
                erro: error.message
            });
        }
    };
}

export default new ProdutoController();