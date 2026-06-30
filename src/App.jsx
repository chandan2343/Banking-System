import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import HomePage from './pages/HomePage'
import Accounts from './pages/Accounts'
import Loans from './pages/Loans'
import Transactions from './pages/Transactions'
import Deposits from './pages/Deposits'
import Login from './Auth/Login'
import Register from './Auth/Register'
import CreateAccount from './Accountpage/CreateAccount'
import { ToastContainer } from 'react-toastify'
import PrivateRoute from './utils/PrivateRoute'

const App = () => {
    let router=createBrowserRouter([
        {
            path:"/",
            element:<Layout/>,
            children:[
                {
                    path:'/',
                    element:<HomePage/>,
                },
                {
                    path:'/accounts',
                    element:(
                    <PrivateRoute>
                        <Accounts/>
                    </PrivateRoute>
                    ),
                    children:[
                        {
                            path:'/accounts/createAccount',
                            element:<CreateAccount/>
                        }
                    ]
                },
                {
                    path:'/loans',
                    element:(
                    <PrivateRoute>
                        <Loans/>
                    </PrivateRoute>
                    ),
                },
                {
                    path:'/transactions',
                    element:(
                    <PrivateRoute>
                        <Transactions/>
                    </PrivateRoute>
                    ),
                    
                },
                {
                    path:'/deposits',
                    element:(
                        <PrivateRoute>
                            <Deposits/>
                        </PrivateRoute>
                    ),
                },
                {
                    path:'/login',
                    element:<Login/>,
                },
                {
                    path:'/register',
                    element:<Register/>,
                },

            ]
        }
    ])
  return (
    <div>
        <RouterProvider router={router}></RouterProvider>
        <ToastContainer/>
    </div>
  )
}

export default App