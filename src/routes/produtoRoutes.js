import { Router } from 'express';
import ProdutoController from '../controller/produtoController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Lista produtos
 *     tags:
 *       - Produtos
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: categoria
 *         schema:
 *           type: string
 *       - in: query
 *         name: destaque
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: Lista de produtos.
 *       500:
 *         description: Erro interno.
 */
router.get('/', ProdutoController.listar);

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Busca um produto pelo ID
 *     tags:
 *       - Produtos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Produto encontrado.
 *       404:
 *         description: Produto não encontrado.
 */
router.get('/:id', ProdutoController.buscar);

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Cria um novo produto
 *     tags:
 *       - Produtos
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Produto criado com sucesso.
 *       401:
 *         description: Não autenticado.
 */
router.post('/', authMiddleware, ProdutoController.criar);

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Atualiza um produto
 *     tags:
 *       - Produtos
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Produto atualizado com sucesso.
 *       401:
 *         description: Não autenticado.
 *       404:
 *         description: Produto não encontrado.
 */
router.put('/:id', authMiddleware, ProdutoController.atualizar);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Remove um produto
 *     tags:
 *       - Produtos
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Produto removido com sucesso.
 *       401:
 *         description: Não autenticado.
 *       404:
 *         description: Produto não encontrado.
 */
router.delete('/:id', authMiddleware, ProdutoController.excluir);

export default router;