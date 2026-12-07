# Loan EMI Calculator
A responsive React component that calculates monthly EMI, total interest and total repayment for a fixed-rate loan.

## Setup
Requires Node.js 18+ (Node.js 22 recommended).
```sh
npm install
npm run dev
```
Open the local URL printed by Vite. Run `npm run build` for a production build.

## Features
- Loan amount in INR, annual interest rate in percent, tenure in months.
- Inline validation, including empty, negative and invalid inputs.
- Supports zero-interest loans and clears stale results when inputs change.
- Responsive layout and accessible labels.

## Formula
EMI = P × r × (1+r)^n / ((1+r)^n − 1), where P is principal, r is annual percentage rate divided by 1200, and n is months. At zero interest, EMI = P/n. Total interest = EMI × n − P. Calculations use unrounded values; displayed currency is rounded. Fees are excluded.

## Manual test cases
- ₹120,000, 0%, 12 months: EMI ₹10,000; interest ₹0.
- ₹100,000, 12%, 12 months: EMI approximately ₹8,884.88; interest ₹6,618.55.
- Empty amount, negative rate, or fractional tenure: validation error.

## Technology
React, Vite, JavaScript, CSS.
