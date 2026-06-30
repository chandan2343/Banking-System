import React, { useEffect, useState } from 'react'
import api from '../utils/api'
import { toast } from 'react-toastify'

const Loan = () => {

  const [accounts, setAccounts] = useState([])

  const [formData, setFormData] = useState({
    accountId: '',
    loanType: '',
    amount: '',
    tenureMonths: '',
    interestRate: ''
  })

  useEffect(() => {
    api.get('/accounts')
      .then((res) => {
        setAccounts(res.data)
      })
      .catch((err) => {
        console.log(err)
        toast.error('Unable to fetch accounts')
      })
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const calculateEMI = () => {

    if (
      !formData.amount ||
      !formData.tenureMonths ||
      !formData.interestRate
    ) {
      return ''
    }

    const principal = Number(formData.amount)
    const monthlyRate =
      Number(formData.interestRate) / 100 / 12
    const months =
      Number(formData.tenureMonths)

    if (monthlyRate === 0) {
      return (principal / months).toFixed(2)
    }

    const emi =
      (
        principal *
        monthlyRate *
        Math.pow(1 + monthlyRate, months)
      ) /
      (
        Math.pow(1 + monthlyRate, months) - 1
      )

    return emi.toFixed(2)
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    const selectedAccount = accounts.find(
      (acc) => acc.id === formData.accountId
    )

    if (!selectedAccount) {
      toast.error('Please select an account')
      return
    }

    if (Number(formData.amount) <= 0) {
      toast.error('Enter a valid loan amount')
      return
    }

    const emi = calculateEMI()

    try {

      await api.post('/loans', {
        username: selectedAccount.AccName,
        accountId: selectedAccount.id,
        loanType: formData.loanType,
        amount: Number(formData.amount),
        tenureMonths: Number(formData.tenureMonths),
        interestRate: Number(formData.interestRate),
        emi: emi,
        status: 'Active',
        appliedDate: new Date().toLocaleString()
      })

      const updatedBalance =
        Number(selectedAccount.InitialBalance) +
        Number(formData.amount)

      await api.patch(
        `/accounts/${selectedAccount.id}`,
        {
          InitialBalance: updatedBalance
        }
      )
      await api.post('/transactions', {
      accountId: selectedAccount.id,
      accountName: selectedAccount.AccName,
     amount: Number(formData.amount),
     description: `${formData.loanType} Loan Approved`,
     type: "Loan",
     date: new Date().toLocaleString()
    })
      toast.success(
        'Loan Applied Successfully'
      )

      setFormData({
        accountId: '',
        loanType: '',
        amount: '',
        tenureMonths: '',
        interestRate: ''
      })

      setTimeout(() => {
        window.location.reload()
      }, 2000)

    } catch (err) {
      console.log(err)
      toast.error('Something went wrong')
    }

  }
  

  return (

    <section className="loan-container">

      <h2> Apply Loan</h2>

      <form className="loan-form" onSubmit={handleSubmit}>

        <select
          name="accountId"
          value={formData.accountId}
          onChange={handleChange}
          required
        >

          <option value="">Select Account</option>

          {
            accounts.map((acc) => (
              <option  key={acc.id} value={acc.id} >
              {acc.AccName} ({acc.id})
              </option>
            ))
          }

        </select>

        <select name="loanType" value={formData.loanType}  onChange={handleChange} required>
          <option value=""> Select Loan Type </option>
          <option value="Home Loan"> Home Loan </option>
          <option value="Car Loan"> Car Loan </option>
          <option value="Personal Loan"> Personal Loan</option>
          <option value="Education Loan"> Education Loan </option>
          <option value="Business Loan"> Business Loan </option>
        </select>

        <input
          type="number"
          name="amount"
          placeholder="Loan Amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="tenureMonths"
          placeholder="Loan Tenure (Months)"
          value={formData.tenureMonths}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="interestRate"
          placeholder="Interest Rate (%)"
          value={formData.interestRate}
          onChange={handleChange}
          required
        />

                {calculateEMI() && (
          <div className="emi-box">
            Estimated EMI : ₹{calculateEMI()} / month
          </div>
        )}

        <button type="submit" className="loan-btn" > Apply Loan</button>

      </form>

    </section>
  )
}

export default Loan