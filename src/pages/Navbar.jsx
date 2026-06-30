import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
      let navigate=useNavigate()
      let user=JSON.parse(localStorage.getItem('user'))


      let handlelogout=()=>{
        localStorage.removeItem('user')
        navigate('/')
      }


  return (
    <nav className="navbarContainer">
        <aside className="logo">
          <img src="https://static.vecteezy.com/system/resources/thumbnails/013/948/616/small/bank-icon-logo-design-vector.jpg" alt="" />
          <div className="bankName">
          <h2>Mandya City Bank</h2>
          <p>Secure • Simple • Smart Banking</p>
         </div>
        </aside>
        <aside className="menu">
            <NavLink to="/">Home Page</NavLink>
            <NavLink to="/accounts">Accounts</NavLink>
            <NavLink to="/loans">Loans</NavLink>
            <NavLink to="/transactions">Transactions</NavLink>
            <NavLink to="/deposits">Deposits</NavLink>

            {
              user? (
                <div className="userData">
                  <span>Hi {user.username}</span>
                  <button onClick={handlelogout}>LogOut</button>
                </div>
              ) :
              (
                <>
                  <NavLink to="/login">Login</NavLink>
                  <NavLink to="/register">Register</NavLink>
                </>
              )
            }
            
        </aside>
    </nav>
  )
}

export default Navbar