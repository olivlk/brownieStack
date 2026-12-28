import '../styles/pagesStyle/corujao.css'
import Header from '../component/clientHeader'
import Footer from '../component/clientFooter'

// Troque pelos dados reais do seu Corujão
const dinamicas = [
  {
    nome: 'O que é o Corujão?',
    descricao:
      'O Corujão é um evento da Etec que reúne todos os alunos, nessa brincadeira nós temos que concluir gincanas, arrecadar caixinhas de leite, montar coreografias e muito mais. À medida que alguma sala vai se destacando, mais pontos ela  vai acumulando, assim se torna a sala ganhadora. Se trata de uma tradição que vem sendo seguida desde 2013, é uma forma de se movimentar e se divertir ao mesmo tempo. ',
  },
  {
    nome: 'Como nasceu a brownieStack',
    descricao:
      'A brownieStack foi criada em prol do Corujão. A ideia surgiu quando ao passar dos anos percebemos como é difícil arrecadar fundos, vendo essa dificuldade pensamos em criar esse site e a venda dos brownies para mostrar as nossas competências desenvolvidas durante o curso de Desenvolvimento de Sistemas AMS, e também conseguir chamar mais público para essa causa tão nobre. Dessa forma, quem compra ajuda e ainda por cima sacia a sua vontade de comer um doce.',
  },
  {
    nome: 'Arrecadação de leite',
    descricao:
      'Em uma das etapas do Corujão arrecadamos leite para ajudar diversas casas assistencias de Tatuí-SP. Para participar e ajudar, basta comprar nossos doces ou nos trazer caixinhas de leite na extensão Fatec Tatuí. A sua participação é de extrema importância, cada doação faz diferença! Nós do 3º DS AMS agradecemos imensamente a cada um de vocês.',
  },
]

function Corujao() {
    return (
        <div className="corujao-page">
            <Header />

            <main>
                <section className="corujao-hero">
                    <h1>Corujão</h1>
                    <span>Conheça o corujão e como nos ajudar nessa última missão.</span>
                </section>
                <div className="corujao-titulo">
                    <h2>As dinâmicas do Corujão</h2>
                </div>

                <section className="corujao-grid">
                    {dinamicas.map((dinamica) => (
                        <article key={dinamica.nome}>
                            <h2>{dinamica.nome}</h2>
                            <p>{dinamica.descricao}</p>
                        </article>
                    ))}
                </section>
            </main>

            <Footer />
        </div>
    )
}

export default Corujao
