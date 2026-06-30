import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Deposit = () => {

  // Accounts data
  const [accounts, setAccounts] = useState([])

  // Form data
  const [formData, setFormData] = useState({
    accountID: '',
    accountName: '',
    amount: '',
    description: '',
    depositType: '',
  })

  // Fetch accounts
  useEffect(() => {
    axios
      .get('http://localhost:3000/accounts')
      .then((res) => {
        setAccounts(res.data)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])

  // Handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault()

    // Match account name + ID
    const matchedAccount = accounts.find(
      (acc) =>
        acc.id === formData.accountID &&
        acc.AccName.toLowerCase().trim() ===
        formData.accountName.toLowerCase().trim()
    )

    // Invalid account
    if (!matchedAccount) {
      toast.error('Account ID and Account Name do not match')
      return
    }

    // Deposit amount validation
    if (Number(formData.amount) <= 0) {
      toast.error('Enter a valid deposit amount')
      return
    }

    // Transaction Data
    const transactionData = {
      ...formData,
      type: 'Deposit',
      date: new Date().toLocaleString()
    }

    axios
      .post(
        'http://localhost:3000/transactions',
        transactionData
      )
      .then(() => {

        // Calculate updated balance
        const updatedBalance =
          Number(matchedAccount.InitialBalance) +
          Number(formData.amount)

        // Update account balance
        return axios.patch(
          `http://localhost:3000/accounts/${matchedAccount.id}`,
          {
            InitialBalance: updatedBalance
          }
        )

      })
      .then(() => {

        toast.success('Deposit Added Successfully')

        // Reset form
        setFormData({
          accountID: '',
          accountName: '',
          amount: '',
          description: '',
          depositType: '',
        })

        setTimeout(() => {
          window.location.reload()
        }, 2000)

      })
      .catch(() => {
        toast.error('Something went wrong')
      })
  }

  return (
  <section className="deposit-container">

    <ToastContainer />

    <h2>Deposit Money</h2>

    <form
      className="deposit-form"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        name="accountID"
        placeholder="Enter Account ID"
        value={formData.accountID}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="accountName"
        placeholder="Enter Account Name"
        value={formData.accountName}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="amount"
        placeholder="Enter Deposit Amount"
        value={formData.amount}
        onChange={handleChange}
        required
      />

      <select
        name="depositType"
        value={formData.depositType}
        onChange={handleChange}
        required
      >
        <option value="">
          Select Deposit Type
        </option>

        <option value="Savings Deposit">
          Savings Deposit
        </option>

        <option value="Fixed Deposit">
          Fixed Deposit (FD)
        </option>

        <option value="Recurring Deposit">
          Recurring Deposit (RD)
        </option>

        <option value="Current Deposit">
          Current Deposit
        </option>

        <option value="Salary Deposit">
          Salary Deposit
        </option>

      </select>

      <textarea
        name="description"
        placeholder="Enter Description (Optional)"
        value={formData.description}
        onChange={handleChange}
        rows="4"
      />

      <button
        className="deposit-btn"
        type="submit"
      >
        Deposit Money
      </button>

    </form>

  </section>
)
}

export default Deposit