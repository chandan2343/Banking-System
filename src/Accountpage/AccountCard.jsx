import React, { useState } from 'react'
import { toast } from 'react-toastify';
import api from '../utils/api';

const AccountCard = ({ acc }) => {
  console.log(acc)
  let [type, setType] = useState('');

  let [form, setForm] = useState({
    amount: "",
    description: "",
    accountNo: "",
    reciverName: ""
  })

  let handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }
  let handleDeposit = () => {

    // Update the Balance
    let updatedBalance = Number(acc.InitialBalance) + Number(form.amount);

    // Updating the balance in db.json
    api.patch(`/accounts/${acc.id}`, {
      InitialBalance: updatedBalance
    })

    // Creating a new deposit Transaction
    api.post(`/transactions`, {
      accountId: acc.id,
      accountName: acc.AccName,
      amount: form.amount,
      description: form.description,
      type: "Deposit",
      date: new Date().toLocaleString()
    })

    // Displaying the toast message

    toast.success("Deposited Successfully");

    // Reloding the page 
    setTimeout(() => {
      window.location.reload()
    }, 2000)
  }

  let handleWithdraw = () => {

    let updatedBalance = Number(acc.InitialBalance) - Number(form.amount);

    api.patch(`/accounts/${acc.id}`, {
      InitialBalance: updatedBalance
    })

    api.post(`/transactions`, {
      accountId: acc.id,
      accountName: acc.AccName,
      amount: form.amount,
      description: form.description,
      type: "Withdraw",
      date: new Date().toLocaleString()
    })

    toast.success("Withdraw Successfully");


    setTimeout(() => {
      window.location.reload()
    }, 2000)
  }

  let handleTransfer = async () => {

    let senderBalance = Number(acc.InitialBalance) - Number(form.amount);

    await api.patch(`/accounts/${acc.id}`, {
      InitialBalance: senderBalance
    })

    let reciciverAccount = await api.get(`/accounts/${form.accountNo}`)


    let reciverBalance = Number(reciciverAccount.data.InitialBalance) + Number(form.amount)

    await api.patch(`/accounts/${form.accountNo}`, {
      InitialBalance: reciverBalance
    })

    await api.post(`/transactions`, {
      fromAccountNo: acc.id,
      fromAccountName: acc.AccName,

      toAccountNo: form.accountNo,
      toAccountName: form.reciverName,
      amount: form.amount,
      type: "Transfer",
      date: new Date().toLocaleString()
    })

    toast.success("Money Transfer Successfully")

    setTimeout(() => {
      window.location.reload();
    }, 3000)
  }

  let handleAccountDelete = async () => {

    let AccDelete = window.confirm("Are you sure you want to delete your Account in our Bank?😔")

    if (!AccDelete) {
      return
    }

    let transactions = await api.get(`/transactions`)
    console.log(transactions)

    let relatedTransaction = transactions.data.filter((item) => {
      return item.accountId === acc.id || item.fromAccountNo === acc.id
    })
    console.log(relatedTransaction)

    for (let item of relatedTransaction) {
      await api.delete(`/transactions/${item.id}`)
    }

    await api.delete(`/accounts/${acc.id}`)

    toast.success("Account Deleted Successfully")

    setTimeout(() => {
      window.location.reload();
    }, 3000)

  }



  return (
    <div className="account-card">

      <h2>Account Name: {acc.AccName}</h2>

      <h4>Account No: {acc.id}</h4>

      <p>Account Type: {acc.AccType}</p>

      <h3>Balance :₹ {acc.InitialBalance}</h3>

      <div className="card-buttons">

        <button onClick={() => { setType('deposit') }}>Deposit</button>
        <button onClick={() => { setType('withdraw') }}>Withdraw </button>
        <button onClick={() => { setType('transfer') }}>Transfer</button>
        <button onClick={() => { setType('delete') }}>Delete</button>

      </div>

      {
        type === "deposit" && (
          <>
            <input type="number" placeholder='Enter Amount' name='amount' onChange={handleChange} />
            <input type="text" placeholder='Enter Description' name='description' onChange={handleChange} />
            <button onClick={handleDeposit}>Confirm Deposit</button>
          </>
        )
      }
      {
        type === "withdraw" && (
          <>
            <input type="number" placeholder='Enter Amount' name='amount' onChange={handleChange} />
            <input type="text" placeholder='Enter Description' name='description' onChange={handleChange} />

            <button onClick={handleWithdraw}>Confirm Withdraw</button>
          </>
        )
      }
      {
        type === "transfer" && (
          <>   <input type="number" placeholder='Enter Amount' name='amount' onChange={handleChange} />
            <input type="text" placeholder='Enter Description' name='description' onChange={handleChange} />
            <input type="text" placeholder='Enter Account No' onChange={handleChange} name='accountNo' />
            <input type="text" placeholder='Enter Reciver Name' onChange={handleChange} name='reciverName' />
            <button onClick={handleTransfer}>Confirm Transfer</button>
          </>
        )
      }
      {
        type === "delete" && (
          <>
            <button onClick={handleAccountDelete} >Confirm Delete</button>
          </>
        )
      }
    </div>
  )
}

export default AccountCard;