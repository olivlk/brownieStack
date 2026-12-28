import '../styles/pagesStyle/sobre.css'
import Header from '../component/clientHeader'
import Footer from '../component/clientFooter'
import Revelar from '../component/revelar'

// fotos em public/turma (nome do arquivo com a extensão)
const fotos = ['turma1.jpg', 'turma2.jpg', 'turma3.jpg']

const capitulos = [
  {
    titulo: 'O começo',
    texto: 'Nessa sala já enfrentamos de tudo um pouco: causamos problemas logo nos primeiros dias de aula, proibiram bola no intervalo por nossa culpa, um colega de sala quase apanhou para 40 pessoas e outro perdeu o tênis na árvore da Fatec. Toda semana do primeiro ano levamos xingo, sermão e tudo o que se possa imaginar — traumatizamos professores e muito mais.',
  },
  {
    titulo: 'O que fica',
    texto: 'O importante é que cada vivência nunca será esquecida; toda risada e brincadeira permanecerão na memória. Hoje estamos vivendo o último ano de um ciclo muito importante, um tempo que não tem como voltar (a não ser que o Dylan repita de ano). Fomos uma sala bem difícil de lidar, mas sempre fomos os mais unidos. Somos uma das únicas turmas em que não há tanta separação de grupos, porque aqui a brincadeira sempre foi coletiva.',
  },
  {
    titulo: 'Por que este site',
    texto: 'Por ser o encerramento de um momento tão marcante, resolvemos desenvolver este site com todo carinho. Talvez a gente nem ganhe o Corujão, porém o importante é viver isso ao máximo. O tempo não vai voltar e, mesmo que a fábrica do brownieStack feche, a fábrica de saudades nunca vai parar a produção. Essa é a nossa forma de nos redimir; é a nossa forma de ser a melhor sala.',
  },
]

function SobreNos() {
  return (
    <div className="sobre-page">
      <Header />

      <main>
        <section className="sobre-hero">
          <span className="sobre-selo">ETEC · ÚLTIMO ANO</span>
          <h1>3º DS AMS</h1>
          <p>Somos a turma por trás de cada brownie.</p>
        </section>

        <section className="sobre-historia">
          <h2>O melhor DS AMS</h2>
          {capitulos.map((capitulo, i) => (
            <Revelar key={capitulo.titulo}>
              <article className="capitulo">
                <span>{`0${i + 1}`}</span>
                <div>
                  <h3>{capitulo.titulo}</h3>
                  <p>{capitulo.texto}</p>
                </div>
              </article>
            </Revelar>
          ))}
        </section>

        <Revelar>
          <blockquote className="sobre-frase">
            “A fábrica de saudades nunca vai parar a produção.”
          </blockquote>
        </Revelar>

        <section className="sobre-galeria">
          <h2>Nossos momentos</h2>
          <div className="sobre-fotos">
            {fotos.map((foto, i) => (
              <img key={foto} src={`/turma/${foto}`} alt={`Turma 3º DS AMS, foto ${i + 1}`} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default SobreNos
