import { useState } from 'react'; // 1. Importamos o useState do React
import '../../stylo_css/stylo.css';

interface PostProps {
    autor: string;
    arroba: string;
    tempo: string;
    conteudo: string;
}

function Post({ autor, arroba, tempo, conteudo }: PostProps) {
    // 2. Criamos dois estados: um para saber se está curtido (true/false) e outro para a contagem
    const [curtido, setCurtido] = useState(false);
    const [totalCurtidas, setTotalCurtidas] = useState(0);

    // 3. Função que roda toda vez que o botão é clicado
    function handleCurtir() {
        if (curtido) {
            setCurtido(false);
            setTotalCurtidas(totalCurtidas - 1);
        } else {
            setCurtido(true);
            setTotalCurtidas(totalCurtidas + 1);
        }
    }

    return (
        <div className="post-container">
            <div className="post-header">
                <div className="post-avatar">
                    {autor ? autor.charAt(0).toUpperCase() : 'U'}
                </div>

                <div className="post-user">
                    <strong>{autor}</strong>
                    <span>{arroba} · {tempo}</span>
                </div>
            </div>

            <div className="post-content">
                <p>{conteudo}</p>
            </div>

            <div className="post-actions">
                {/* 4. Adicionamos o onClick, uma classe dinâmica e mudamos o ícone/texto */}
                <button 
                    onClick={handleCurtir}
                    className={curtido ? 'btn-curtido' : ''}
                >
                    {curtido ? '❤️ Curtido' : '♡ Curtir'} ({totalCurtidas})
                </button>   
            </div>
        </div>
    );
}

export default Post;
