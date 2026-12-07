import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
const money = n => new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:2}).format(n);
export function calculateEMI(p, annualRate, months) {
  const r = annualRate / 1200;
  const emi = r === 0 ? p / months : p * r / -Math.expm1(-months * Math.log1p(r));
  return {emi, interest: Math.max(0, emi * months - p), total: emi * months};
}
export function LoanCalculator() {
  const [values,setValues] = useState({amount:'500000',rate:'8.5',tenure:'60'});
  const [errors,setErrors] = useState({});
  const [result,setResult] = useState(null);
  const fields = [{key:'amount',label:'Loan amount (₹)',step:'0.01'},{key:'rate',label:'Annual interest rate (%)',step:'0.01'},{key:'tenure',label:'Loan tenure (months)',step:'1'}];
  function submit(e) {
    e.preventDefault();
    const {amount,rate,tenure}=values;
    const p=Number(amount), a=Number(rate), n=Number(tenure), next={};
    if (!amount.trim() || !Number.isFinite(p) || p<=0 || p>1e12) next.amount='Enter an amount greater than 0 and up to ₹1 trillion.';
    if (!rate.trim() || !Number.isFinite(a) || a<0 || a>100) next.rate='Enter an annual rate between 0 and 100.';
    if (!tenure.trim() || !Number.isInteger(n) || n<1 || n>600) next.tenure='Enter a whole number from 1 to 600 months.';
    setErrors(next); setResult(Object.keys(next).length ? null : calculateEMI(p,a,n));
  }
  return <main className="card"><header><span className="eyebrow">FINANCIAL TOOLS</span><h1>Loan EMI Calculator</h1><p>Estimate your monthly loan repayment.</p></header><form onSubmit={submit} noValidate>{fields.map(({key,label,step})=><div className="field" key={key}><label htmlFor={key}>{label}</label><input id={key} type="number" step={step} value={values[key]} aria-invalid={!!errors[key]} aria-describedby={errors[key]?`${key}-error`:undefined} onChange={e=>{setValues(v=>({...v,[key]:e.target.value}));setErrors(v=>({...v,[key]:undefined}));setResult(null);}}/>{errors[key]&&<small id={`${key}-error`} role="alert">{errors[key]}</small>}</div>)}<button type="submit">Calculate EMI</button></form><section className="results" aria-live="polite"><span>Monthly EMI</span><h2>{result?money(result.emi):'—'}</h2><div><span>Total interest</span><strong>{result?money(result.interest):'—'}</strong></div><div><span>Total repayment</span><strong>{result?money(result.total):'—'}</strong></div></section><footer>Estimates assume a fixed interest rate and monthly repayments. Fees are excluded.</footer></main>;
}
createRoot(document.getElementById('root')).render(<LoanCalculator/>);
