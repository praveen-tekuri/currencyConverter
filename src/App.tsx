import { useEffect, useState } from "react"
import { getCurrencies, getRates } from "./api/currencyApi";
import type { CurrencyOption, Rates } from "./api/currencyApi";
import CurrencyDropdown from "./components/CurrencyDropdown";
import { VscArrowSwap } from "react-icons/vsc";
import Timer from "./components/Timer";

function App() {
  const [amount, setAmount] = useState('100');
  const [currencies, setCurrencies] = useState<CurrencyOption[]>([]);
  const [from, setFrom] = useState('GBP');
  const [to, setTo] = useState('EUR');
  const [rates, setRates] = useState<Rates>({});
  const [result, setResult] = useState<number | null>(null);
  const [showTimer, setShowTimer] = useState(false);
  const [error, setError] = useState('');

  // fetch currencies when component mounts
  useEffect(() => {
      getCurrencies().then(data => {
        const formatToArray = Object.entries(data).map(([code, name]) => ({
          code, name 
        }));
        setCurrencies(formatToArray)
      })
  },[]);

  // fetch rates for selected currency
  useEffect(() => {
    getRates(from).then(setRates);
  },[from])

  // swap from and to currency
  const handleSwap = () => {
    setFrom(to);
    setTo(from);
    setResult(null);
  }
  // validate input amount
  const validateInput = (value: string) => {
    if(isNaN(Number(value))) {
      setError(`${value} is a not a valid number`);
    }else{
      setError('');
    } 
  }
  
  // convert the currency on button click
  const handleConvert = () => {
    const rate = rates[to];
    if(rate){
      setResult(parseFloat(amount) * rate);
      setShowTimer(true);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center">
        <div className="w-2xl mx-auto my-10 p-5 bg-white rounded-lg shadow-md">
          <h1 className="text-4xl font-bold text-gray-600 text-center">Currency Converter</h1>
          <div className="input-control my-5 relative">
            <div className="text-gray-500 select-none">Amount</div>
              <input 
                  value={amount} 
                  onChange={(e) => {
                    setAmount(e.target.value);
                    validateInput(e.target.value);
                  }} 
                  autoFocus
                  type="text" data-testid="inputAmount" aria-label="Enter Amount" className="w-full p-2 border mb-10 border-gray-300 rounded-md shadow-sm " />
                <button onClick={handleSwap} data-testid="swapButton" aria-label="Currency Swap button" className="absolute cursor-pointer right-2 top-10 flex items-center pr-3 font-bold"><VscArrowSwap /></button>
                {error && <p className="text-red-500 mt-2">{error}</p>}
          </div>
          <CurrencyDropdown currencies={currencies} value={from} onChange={setFrom}/>
          <CurrencyDropdown currencies={currencies} value={to} onChange={setTo}/>
          <div className="my-5 text-center font-bold text-lg text-[#32589E]">
            {result !== null && (
              <div>
                <h3>{amount} {from} is equivalent to {result.toFixed(2)} {to}</h3>
                {showTimer && (
                  <Timer onExpire={() => {
                    setResult(null)
                    setShowTimer(false);
                  }}/>
                )}
              </div>
            )}
          </div>
          <button onClick={handleConvert} disabled={!!error} data-testid="convertButton" className="w-full py-2 px-5 bg-[#32589E] text-white rounded-md">Convert</button>
        </div>
      </div>
  )
}

export default App
