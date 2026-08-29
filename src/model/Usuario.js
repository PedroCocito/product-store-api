import mongoose from 'mongoose';

const UsuarioSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Email inválido']
        },
        senha: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ['admin', 'usuario'],
            default: 'usuario'
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model('Usuario', UsuarioSchema);