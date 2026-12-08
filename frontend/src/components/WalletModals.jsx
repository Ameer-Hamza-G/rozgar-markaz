import React, { useState } from 'react';
import { X, ArrowDownCircle, ArrowUpCircle, ShieldCheck, CheckCircle2, Wallet } from 'lucide-react';

export default function WalletModals({
  user,
  showDeposit,
  setShowDeposit,
  showWithdraw,
  setShowWithdraw,
  onDepositSubmit,
  onWithdrawSubmit
}) {
  const [depositAmount, setDepositAmount] = useState('');
  const [depositMethod, setDepositMethod] = useState('JazzCash');
  const [transactionId, setTransactionId] = useState('');

  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawMethod, setWithdrawMethod] = useState('JazzCash');
  const [accountTitle, setAccountTitle] = useState('');
  const [accountNumber, setAccountNumber] = useState('');

  const handleDeposit = (e) => {
    e.preventDefault();
    if (!depositAmount || Number(depositAmount) <= 0) return;
    if (onDepositSubmit) {
      onDepositSubmit({
        amount: Number(depositAmount),
        method: depositMethod,
        transactionId: transactionId.trim()
      });
    }
    setDepositAmount('');
    setTransactionId('');
    setShowDeposit(false);
  };

  const handleWithdraw = (e) => {
    e.preventDefault();
    const amt = Number(withdrawAmount);
    if (!amt || amt <= 0) return;
    if (amt > (user?.balance || 0)) {
      alert('Insufficient wallet balance!');
      return;
    }
    if (onWithdrawSubmit) {
      onWithdrawSubmit({
        amount: amt,
        method: withdrawMethod,
        accountTitle: accountTitle.trim(),
        accountNumber: accountNumber.trim()
      });
    }
    setWithdrawAmount('');
    setAccountTitle('');
    setAccountNumber('');
    setShowWithdraw(false);
  };

  return (
    <>
      {showDeposit && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-center border-b pb-3">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <ArrowDownCircle className="w-5 h-5 text-emerald-600" /> Add Funds to Wallet
              </h2>
              <button onClick={() => setShowDeposit(false)} className="p-1.5 rounded-xl bg-slate-100 text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-2xl text-xs text-emerald-900 space-y-1">
              <p className="font-bold">Official Payment Accounts:</p>
              <p>• <b>JazzCash / EasyPaisa:</b> 0300-1234567 (Platform Escrow)</p>
              <p>• <b>Meezan Bank:</b> PK12MEZN000123456789 (Platform Escrow)</p>
            </div>

            <form onSubmit={handleDeposit} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Payment Method</label>
                <select
                  value={depositMethod}
                  onChange={e => setDepositMethod(e.target.value)}
                  className="w-full p-2.5 border rounded-xl text-xs bg-slate-50"
                >
                  <option value="JazzCash">JazzCash</option>
                  <option value="EasyPaisa">EasyPaisa</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Amount (PKR)</label>
                <input
                  type="number"
                  required
                  min="100"
                  placeholder="e.g. 5000"
                  value={depositAmount}
                  onChange={e => setDepositAmount(e.target.value)}
                  className="w-full p-2.5 border rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Transaction ID (TID)</label>
                <input
                  type="text"
                  required
                  placeholder="Enter payment receipt TID..."
                  value={transactionId}
                  onChange={e => setTransactionId(e.target.value)}
                  className="w-full p-2.5 border rounded-xl text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Submit Deposit Request
              </button>
            </form>
          </div>
        </div>
      )}


      {showWithdraw && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-center border-b pb-3">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <ArrowUpCircle className="w-5 h-5 text-blue-600" /> Withdraw Earnings
              </h2>
              <button onClick={() => setShowWithdraw(false)} className="p-1.5 rounded-xl bg-slate-100 text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-900 text-white p-4 rounded-2xl flex justify-between items-center">
              <div>
                <p className="text-[11px] text-slate-400 uppercase font-bold">Available Balance</p>
                <p className="text-xl font-black text-emerald-400">PKR {(user?.balance || 0).toLocaleString()}</p>
              </div>
              <Wallet className="w-7 h-7 text-emerald-400" />
            </div>

            <form onSubmit={handleWithdraw} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Withdrawal Method</label>
                <select
                  value={withdrawMethod}
                  onChange={e => setWithdrawMethod(e.target.value)}
                  className="w-full p-2.5 border rounded-xl text-xs bg-slate-50"
                >
                  <option value="JazzCash">JazzCash</option>
                  <option value="EasyPaisa">EasyPaisa</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Account Title</label>
                <input
                  type="text"
                  required
                  placeholder="Full Name on Account"
                  value={accountTitle}
                  onChange={e => setAccountTitle(e.target.value)}
                  className="w-full p-2.5 border rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Account / IBAN / Mobile Number</label>
                <input
                  type="text"
                  required
                  placeholder="03XX-XXXXXXX or IBAN"
                  value={accountNumber}
                  onChange={e => setAccountNumber(e.target.value)}
                  className="w-full p-2.5 border rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Withdraw Amount (PKR)</label>
                <input
                  type="number"
                  required
                  min="500"
                  max={user?.balance || 0}
                  placeholder="e.g. 2000"
                  value={withdrawAmount}
                  onChange={e => setWithdrawAmount(e.target.value)}
                  className="w-full p-2.5 border rounded-xl text-xs"
                />
              </div>

              <p className="text-[11px] text-gray-500 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Processed securely within 24 hours.
              </p>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-xs font-bold"
              >
                Confirm Withdrawal Request
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

