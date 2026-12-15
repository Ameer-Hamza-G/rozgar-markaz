import React, { useState } from 'react';
import { Sparkles, CreditCard, AlertCircle, CheckCircle, Star } from 'lucide-react';

export default function Modals({
  selectedJob, setSelectedJob, submitProposal, proposalText, setProposalText,
  handleAIHelper, aiLoading, bidAmount, setBidAmount,
  paymentModalJob, setPaymentModalJob, processDummyPayment
}) {
  const [rating, setRating] = useState(5);
  const clientBudget = selectedJob ? Number(selectedJob.budget) : 0;
  const maxAllowedBid = Math.round(clientBudget * 1.20);
  const numericBid = Number(bidAmount) || 0;
  const isOverLimit = numericBid > maxAllowedBid;
  const isHigherThanClient = numericBid > clientBudget && !isOverLimit;
  const isDiscounted = numericBid > 0 && numericBid < clientBudget;

  return (
    <>
      {selectedJob && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-black mb-1">Submit Smart Proposal</h3>
            <p className="text-xs text-gray-500 mb-4">{selectedJob.title} (Client Budget: <b>PKR {clientBudget}</b>)</p>
            <form onSubmit={submitProposal} className="space-y-4">
              <textarea placeholder="Explain why you are the best fit..." rows="4" required
                className="w-full p-3 border rounded-xl text-sm" value={proposalText}
                onChange={e => setProposalText(e.target.value)} />
              
              <button type="button" onClick={() => handleAIHelper('proposal')}
                className="text-xs bg-purple-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold">
                <Sparkles className="w-3.5 h-3.5" /> {aiLoading ? 'Writing...' : 'Write Proposal with Gemini AI'}
              </button>

              <div>
                <label className="text-xs font-bold text-gray-600">Your Bid Amount (Max Allowed: PKR {maxAllowedBid})</label>
                <input type="number" placeholder={`Enter bid (up to PKR ${maxAllowedBid})`} required
                  className={`w-full p-3 border rounded-xl text-sm mt-1 ${isOverLimit ? 'border-red-500 bg-red-50' : ''}`}
                  value={bidAmount} onChange={e => setBidAmount(e.target.value)} />

                {isOverLimit && (
                  <p className="text-xs text-red-600 font-bold mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> Maximum allowed bid is PKR {maxAllowedBid}!
                  </p>
                )}
                {isHigherThanClient && (
                  <p className="text-xs text-amber-600 font-bold mt-1.5">
                    Note: Your bid is PKR {numericBid - clientBudget} higher than client's budget.
                  </p>
                )}
                {isDiscounted && (
                  <p className="text-xs text-emerald-600 font-bold mt-1.5 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Discounted bid increases hiring chance!
                  </p>
                )}
                {numericBid > 0 && !isOverLimit && (
                  <p className="text-[11px] text-gray-500 mt-1">
                    Your Net Earning (80%): <b>PKR {(numericBid * 0.80).toLocaleString()}</b>
                  </p>
                )}
              </div>
              
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setSelectedJob(null)} className="px-4 py-2 text-sm text-gray-500">Cancel</button>
                <button disabled={isOverLimit} className="bg-emerald-600 disabled:bg-gray-300 text-white px-5 py-2 rounded-xl text-sm font-bold">
                  Submit Bid
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {paymentModalJob && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center gap-2 text-emerald-700 font-black text-xl mb-4">
              <CreditCard /> RozgarPay Escrow Checkout
            </div>
            <div className="bg-slate-50 p-4 rounded-xl space-y-2 text-sm mb-4 border">
              <div className="flex justify-between"><span>Agreed Order Amount:</span><span className="font-bold">PKR {paymentModalJob.budget}</span></div>
              <div className="flex justify-between text-emerald-700"><span>Platform Commission (20%):</span><span className="font-bold">PKR {paymentModalJob.budget * 0.20}</span></div>
              <div className="flex justify-between text-blue-700 border-t pt-2"><span>Freelancer Payout (80%):</span><span className="font-bold">PKR {paymentModalJob.budget * 0.80}</span></div>
            </div>

            <div className="mb-4">
              <p className="text-xs font-bold text-gray-600 mb-1.5">Rate Freelancer's Work (1 to 5 Stars):</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(num => (
                  <button key={num} type="button" onClick={() => setRating(num)}
                    className={`p-2 rounded-xl border flex items-center gap-1 text-xs font-bold ${rating >= num ? 'bg-amber-50 border-amber-400 text-amber-600' : 'text-gray-400'}`}>
                    <Star className={`w-4 h-4 ${rating >= num ? 'fill-amber-400' : ''}`} /> {num}
                  </button>
                ))}
              </div>
            </div>

            <input type="text" defaultValue="4242 •••• •••• 4242 (JazzCash / Card)" className="w-full p-3 border rounded-xl mb-4 bg-gray-50 text-sm" />
            <div className="flex justify-end gap-2">
              <button onClick={() => setPaymentModalJob(null)} className="px-4 py-2 text-sm text-gray-500">Cancel</button>
              <button onClick={() => processDummyPayment(rating)} className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold">
                Confirm & Release Funds
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

