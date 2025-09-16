import NavBar from './components/NavBar/NavBar'
import Singer from './components/Singer/Singer'
import { SingerProvider } from './context/SingerContext'


const Singers = () => {
    return (
        <SingerProvider>
            {/* <NavBar /> */}
            <Singer />
        </SingerProvider>
    )
}

export default Singers