import axios from 'axios';
import api from '../utils/api';
import React, { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import AccountCard from '../Accountpage/AccountCard';


const Accounts = () => {
  let [accounts, setAccounts] = useState([]);

  let location = useLocation();


  useEffect(() => {
    api.get(`/accounts`)
      .then((res) => {
        console.log(res.data)
        setAccounts(res.data)
      })
  }, [location.pathname])
  return (
    <section className="accounts-container">
      {
        location.pathname !== "/accounts/createAccount" && (
          <>
            <aside className="accounts-header">
              <button><NavLink to='/accounts/createAccount'>Create Account</NavLink></button>
            </aside>
            <aside className="accounts-card">
              {
                accounts.map((acc) => {
                  console.log(acc)
                  return (
                    <AccountCard acc={acc} />
                  )
                })
              }
            </aside>
          </>
        )
      }

      <Outlet />
    </section>
  )
}

export default Accounts