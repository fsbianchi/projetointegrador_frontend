import { useEffect, useState } from 'react';
import '../../stylo_css/stylo.css';

interface ItemTreino {
    id: number;
    esporte: string;
    descricao: string;
    data: string;
}

// Lista fixa com as 6 opções de avatares
const OPCOES_AVATAR = [
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Felix',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Aneka',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Zoe',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Leo',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Maya',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Lucas',
];

function Usuario() {
    const [atividades, setAtividades] = useState<ItemTreino[]>([]);
    
    // Estados para controle da edição de treinos
    const [idEmEdicao, setIdEmEdicao] = useState<number | null>(null);
    const [textoEdicao, setTextoEdicao] = useState<string>('');

    // Estados para o Avatar e Modal de Edição de Perfil
    const [avatarAtual, setAvatarAtual] = useState(() => {
        // Tenta buscar do localStorage ou usa o primeiro por padrão
        return localStorage.getItem('avatarUsuario') || OPCOES_AVATAR[0];
    });
    const [avatarSelecionado, setAvatarSelecionado] = useState(OPCOES_AVATAR[0]);
    const [editandoPerfil, setEditandoPerfil] = useState(false);

    // Carrega os treinos do localStorage ao montar o componente
    useEffect(() => {
        carregarTreinos();
    }, []);

    const carregarTreinos = () => {
        const treinosSalvos = JSON.parse(localStorage.getItem('historicoTreinos') || '[]');
        setAtividades(treinosSalvos);
    };

    // Função para excluir um treino
    const handleExcluir = (id: number) => {
        if (window.confirm('Tem certeza que deseja excluir esta atividade?')) {
            const listaAtualizada = atividades.filter((item) => item.id !== id);
            setAtividades(listaAtualizada);
            localStorage.setItem('historicoTreinos', JSON.stringify(listaAtualizada));
        }
    };

    // Abre o modo de edição para o item selecionado
    const handleIniciarEdicao = (item: ItemTreino) => {
        setIdEmEdicao(item.id);
        setTextoEdicao(item.descricao);
    };

    // Salva as alterações feitas no treino
    const handleSalvarEdicao = (id: number) => {
        if (!textoEdicao.trim()) {
            alert('A descrição não pode ficar vazia.');
            return;
        }

        const listaAtualizada = atividades.map((item) => {
            if (item.id === id) {
                return { ...item, descricao: textoEdicao };
            }
            return item;
        });

        setAtividades(listaAtualizada);
        localStorage.setItem('historicoTreinos', JSON.stringify(listaAtualizada));
        setIdEmEdicao(null);
        setTextoEdicao('');
    };

    // Cancela a edição
    const handleCancelarEdicao = () => {
        setIdEmEdicao(null);
        setTextoEdicao('');
    };

    // Funções do Perfil / Avatar
    function handleAbrirEdicaoPerfil() {
        setAvatarSelecionado(avatarAtual);
        setEditandoPerfil(true);
    }

    function handleSalvarAvatar() {
        setAvatarAtual(avatarSelecionado);
        localStorage.setItem('avatarUsuario', avatarSelecionado); // Salva para não perder ao recarregar
        setEditandoPerfil(false);
    }

    return (
        <div className="usuario-container">
            {/* Coluna da Esquerda - Perfil */}
            <aside className="usuario-sidebar">
                <img 
                    src={avatarAtual} 
                    alt="Foto de perfil" 
                    className="usuario-avatar" 
                />
                <h2 className="usuario-nome">Mirian</h2>
                <p className="usuario-info">Bauru, SP • mirian@email.com</p>
                <button className="btn-editar" onClick={handleAbrirEdicaoPerfil}>
                    Editar Perfil
                </button>

                {/* Painel / Modal de escolha de avatar (aparece quando editandoPerfil === true) */}
                {editandoPerfil && (
                    <div className="modal-editar-avatar">
                        <h3>Escolha seu avatar</h3>

                        <div className="grade-avatares">
                            {OPCOES_AVATAR.map((url, index) => (
                                <img
                                    key={index}
                                    src={url}
                                    alt={`Opção ${index + 1}`}
                                    onClick={() => setAvatarSelecionado(url)}
                                    className={
                                        avatarSelecionado === url 
                                            ? 'avatar-opcao selecionado' 
                                            : 'avatar-opcao'
                                    }
                                />
                            ))}
                        </div>

                        <div className="modal-acoes">
                            <button onClick={() => setEditandoPerfil(false)}>
                                Cancelar
                            </button>
                            <button onClick={handleSalvarAvatar} className="btn-salvar">
                                Salvar
                            </button>
                        </div>
                    </div>
                )}
            </aside>

            {/* Coluna da Direita - Atividades */}
            <main className="usuario-conteudo">
                <h2 className="conteudo-titulo">Resumo de Atividades</h2>
                
                <div className="lista-atividades">
                    {atividades.length === 0 ? (
                        <p style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Nenhum treino registrado ainda.</p>
                    ) : (
                        atividades.map((item) => (
                            <div className="atividade-item" key={item.id}>
                                {idEmEdicao === item.id ? (
                                    /* Modo de Edição */
                                    <div className="atividade-edicao-container">
                                        <span className="atividade-nome">{item.esporte}</span>
                                        <textarea
                                            className="input-edicao-atividade"
                                            value={textoEdicao}
                                            onChange={(e) => setTextoEdicao(e.target.value)}
                                            rows={2}
                                        />
                                        <div className="botoes-acoes-edicao">
                                            <button 
                                                className="btn-salvar-mini"
                                                onClick={() => handleSalvarEdicao(item.id)}
                                            >
                                                Salvar
                                            </button>
                                            <button 
                                                className="btn-cancelar-mini"
                                                onClick={handleCancelarEdicao}
                                            >
                                                Cancelar
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    /* Modo Visualização */
                                    <>
                                        <div className="atividade-info-box">
                                            <span className="atividade-nome">{item.esporte}</span>
                                            <p className="atividade-descricao">
                                                {item.descricao} • <small>{item.data}</small>
                                            </p>
                                        </div>

                                        <div className="atividade-acoes">
                                            <button 
                                                className="btn-acao-icone btn-editar-atividade"
                                                onClick={() => handleIniciarEdicao(item)}
                                                title="Editar atividade"
                                            >
                                                ✏️
                                            </button>
                                            <button 
                                                className="btn-acao-icone btn-excluir-atividade"
                                                onClick={() => handleExcluir(item.id)}
                                                title="Excluir atividade"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}

export default Usuario;
