import Home from './pages/Home';
import About from './pages/About';
import Project from './pages/Project';

import Layout from './components/layout/Layout';


function App() {

  return (
    <Layout>
        <Home/>
        <About/>
        <Project/>
    </Layout>
  )
}

export default App
