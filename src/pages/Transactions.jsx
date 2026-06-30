import React, { useEffect, useState } from 'react'
import api from '../utils/api'
import { toast } from 'react-toastify'

const Transactions = () => {

  const [transactions, setTransactions] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    api.get('/transactions')
      .then((res) => {
        setTransactions(res.data)
      })
      .catch(() => {
        toast.error('Unable to fetch transactions')
      })
      .finally(() => {
        setLoading(false)
      })

  }, [])

  const filteredTransactions =
    filter === 'All'
      ? transactions
      : transactions.filter(
          (item) => item.type === filter
        )

  return (

    <section className="transactions-container">

      <h2>Transaction Details</h2>

      <div className="transaction-filter">

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All"> All Transactions </option>
          <option value="Deposit"> Deposit </option>
          <option value="Withdraw"> Withdraw </option>
          <option value="Transfer"> Transfer </option>
          <option value="Loan"> Loan </option>
        </select>

      </div>

      {
        loading ? (

          <p className="loading"> Loading Transactions... </p>

        ) : filteredTransactions.length === 0 ? (

          <p className="no-data"> No Transactions Found </p>

        ) : (

          <table className="transaction-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Account Name</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Description</th>
                <th>Date & Time</th>
              </tr>
            </thead>
            
            <tbody>
              {
                filteredTransactions.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td> {item.accountName || item.fromAccountName}</td>
                    <td> ₹ {Number(item.amount).toLocaleString()} </td>
                    <td className={ item.type === 'Deposit' ? 'deposit': item.type === 'Withdraw' ? 'withdraw': 'transfer' }> {item.type} </td>
                    <td> {item.description || '-'}</td>
                    <td> {item.date} </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        )
      }
      
    </section>

  )
}

export default Transactions