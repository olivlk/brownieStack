import '../styles/components/heroSlider.css'
import { useEffect, useState } from 'react'

const photos = ['cortado', 'mordido', 'varios']

function HeroSlider({ titulo, destaque, texto, botao, link }) {
    const [atual, setAtual] = useState(0)
    const [anterior, setAnterior] = useState(null)

    useEffect(() => {
        const timer = setTimeout(() => {
            setAnterior(atual)
            setAtual((atual + 1) % photos.length)
        }, 6000)
        return () => clearTimeout(timer)
    }, [atual])

    return (
        <section className="slider" id="inicio">
            {photos.map((photo, i) => (
                <img
                    key={photo}
                    src={`/brownies/${photo}.jpg`}
                    alt=""
                    className={`slide ${i === atual ? 'ativo' : ''} ${i === anterior ? 'saindo' : ''} ${i === atual && anterior !== null ? 'entrando' : ''}`}
                />
            ))}

            <div className="slider-texto">
                <h1>{titulo} <span>{destaque}</span></h1>
                <p>{texto}</p>
                {botao && <a href={link}>{botao}</a>}      </div>
        </section>
    )
}

export default HeroSlider
