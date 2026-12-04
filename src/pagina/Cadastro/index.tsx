import React, { useState } from 'react'; // Adicionada a importação do React
import '../../stylo_css/stylo.css';

function Cadastro() {
    const [nome, setNome] = useState('');
    const [idade, setIdade] = useState('');
    const [cidade, setCidade] = useState('');
    const [email, setEmail] = useState('');
    const [telefone,setTelefone] = useState('');
    const [senha, setSenha] = useState('');
    const [endereço, setEndereço] = useState('');

    // Correção aplicada: Adicionado ': React.FormEvent' ao parâmetro 'e'
    const handleCadastro = (e: React.FormEvent) => {
        e.preventDefault(); 
        
        console.log("Dados do formulário:", { nome, idade, cidade, email, telefone, senha, endereço });
        alert(`Conta criada com sucesso para: ${nome}\n(Simulação Front-end)`);
        
        setNome('');
        setIdade('');
        setCidade('');
        setEmail('');
        setTelefone('');
        setSenha('');
        setEndereço('');
    };

    return (
        <div className="cadastro-master">
            <div className="cadastro-card">
                <h1>Criar Conta</h1>
                <p>Registe-se para começar a usar a plataforma.</p>

                <form className="cadastro-form" onSubmit={handleCadastro}>
                    <div className="input-group">
                        <label>Nome</label>
                        <input 
                            type="text" 
                            placeholder="O seu nome completo"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Idade</label>
                        <input 
                            type="idade" 
                            placeholder="A sua idade"
                            value={idade}
                            onChange={(e) => setIdade(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Cidade</label>
                        <input 
                            type="cidade" 
                            placeholder="Qual a sua cidade"
                            value={cidade}
                            onChange={(e) => setCidade(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Email</label>
                        <input 
                            type="email" 
                            placeholder="O seu endereço de email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Telefone</label>
                        <input 
                            type="telefone" 
                            placeholder="O seu telefone"
                            value={telefone}
                            onChange={(e) => setTelefone(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Senha</label>
                        <input 
                            type="password" 
                            placeholder="Crie uma palavra-passe segura"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Endereço</label>
                        <input 
                            type="endereço" 
                            placeholder="O seu endereço"
                            value={endereço}
                            onChange={(e) => setEndereço(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-cadastrar">REGISTRAR</button>
                </form>
            </div>
        </div>
    )
}

export default Cadastro;