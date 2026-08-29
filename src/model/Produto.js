import mongoose from 'mongoose';

const MediaSchema = new mongoose.Schema(
    {
        tipo: {
            type: String,
            required: true,
            enum: ['imagem', 'video']
        },
        link: {
            type: String,
            required: true
        }
    },
    { _id: false }
);

const ProdutoSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: true,
            trim: true
        },
        descricao: {
            type: String,
            required: false,
            trim: true
        },
        preco: {
            type: Number,
            required: true,
            min: 0
        },
        categoria: {
            type: String,
            required: true,
            trim: true
        },
        media: [MediaSchema],
        estoque: {
            type: Number,
            required: true,
            min: 0,
            default: 0
        },
        destaque: {
            type: Boolean,
            default: false
        },
        ativo: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

ProdutoSchema.index({ nome: 'text', descricao: 'text' });

export default mongoose.model('Produto', ProdutoSchema);