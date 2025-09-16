
import Header from './components/header/Header'
import Singer from './components/singer/Singer'
import { SingerProvider } from './context/SingerContext'


const Singers = () => {
    return (
        <SingerProvider>
            <Header />
            <Singer />
        </SingerProvider>
    )
}

export default Singers