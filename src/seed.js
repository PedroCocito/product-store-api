import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from './config/database.js';
import Usuario from './model/Usuario.js';
import Produto from './model/Produto.js';

const seed = async () => {
    await connectDB();

    try {
        const adminEmail = 'admin@email.com';
        const existingAdmin = await Usuario.findOne({ email: adminEmail });

        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash('senha123', 10);
            await Usuario.create({
                nome: 'Administrador',
                email: adminEmail,
                senha: hashedPassword,
                role: 'admin'
            });
            console.log(`Usuário padrão criado: ${adminEmail} / senha123`);
        } else {
            console.log(`Usuário ${adminEmail} já existe.`);
        }

        const productCount = await Produto.countDocuments();
        if (productCount === 0) {
            await Produto.insertMany([
                {
                    nome: 'Tênis Running Pro',
                    descricao: 'Tênis leve com amortecimento responsivo para treinos e corridas.',
                    preco: 399.9,
                    categoria: 'Calçados',
                    media: [
                        { tipo: 'imagem', link: 'https://example.com/images/tenis-running-pro.jpg' }
                    ],
                    estoque: 25,
                    destaque: true,
                    ativo: true
                },
                {
                    nome: 'Camiseta Dry-Fit Performance',
                    descricao: 'Camiseta esportiva respirável de secagem rápida.',
                    preco: 119.9,
                    categoria: 'Vestuário',
                    media: [
                        { tipo: 'imagem', link: 'https://example.com/images/camiseta-dryfit.jpg' }
                    ],
                    estoque: 60,
                    destaque: true,
                    ativo: true
                },
                {
                    nome: 'Garrafa Térmica Sport 750ml',
                    descricao: 'Garrafa em aço inox que mantém a temperatura por até 12 horas.',
                    preco: 89.9,
                    categoria: 'Acessórios',
                    media: [
                        { tipo: 'imagem', link: 'https://example.com/images/garrafa-sport.jpg' }
                    ],
                    estoque: 40,
                    destaque: false,
                    ativo: true
                }
            ]);
            console.log('3 produtos de exemplo inseridos com sucesso.');
        } else {
            console.log(`Coleção de produtos já possui ${productCount} item(ns).`);
        }
    } finally {
        await mongoose.connection.close();
    }
};

seed().catch((error) => {
    console.error('Erro ao executar seed:', error.message);
    process.exit(1);
});
