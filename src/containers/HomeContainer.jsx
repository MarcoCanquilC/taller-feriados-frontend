import HomeView from '../components/HomeView.jsx'

function HomeContainer() {
  const integrante = {
    nombre: 'Marco Antonio Canquil Concha',
    rol: '201849518-2',
    correo: 'mcanquil@usm.cl',
  }

  return <HomeView integrante={integrante} />
}

export default HomeContainer
