import Aviso from '../../components/Aviso/Aviso'

export default function Inicio() {
  return (
    <section className="inicio">
      <h1>Oscila</h1>
      <p>Boas-vindas. Respire com calma: vamos aprender juntos, um passo de cada vez.</p>
      <Aviso titulo="Antes de começar">
        Recomendamos ligar o modo avião durante as sessões, para que notificações e
        chamadas não interrompam o seu momento.
      </Aviso>
    </section>
  )
}
