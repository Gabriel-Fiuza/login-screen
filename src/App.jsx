import logo from './assets/logo.png'
import './styles/app.css'

export default function App(){
  return(
    <div className="container">
      <img src={logo} alt="" />
      <div className="box">
        <h3>Acesso ao sistema de Cotações</h3>
        <label htmlFor="email">Email</label>
        <input type="text" name='email' id='email' />
        <label htmlFor="password">Senha</label>
        <input type="text" name='password' id='password' />
        <button type="submit">INICIAR</button>
      </div>

    </div>
  )
}