import { useState, useRef, useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { AiOutlineSearch } from "react-icons/ai";

type Option = {
  code: string;
  name: string;
};

interface CurrencyDropdownProps {
  currencies: Option[];
  value: string;
  onChange: (val: string) => void;
}

const CurrencyDropdown = ({ currencies, value, onChange }:CurrencyDropdownProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // find the selected currency object based on value prop
  const selectedCurrency = currencies.find(currency => currency.code === value);
  
  // close dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
  
  // filter currencies on searching
  const filtered = currencies.filter(currency =>
    currency.code.toLowerCase().includes(search.toLowerCase()) ||
    currency.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div ref={dropdownRef} className="w-full relative">
      <div onClick={() => setIsMenuOpen(!isMenuOpen)} 
        className="flex items-center cursor-pointer p-1 mb-5" data-testid="currencyDropdownControl" aria-labelledby="currencyMenu">
        {selectedCurrency && (
          <div className="relative w-full my-2" tabIndex={0}>
            <div className="flex">
                <img src={`https://flagcdn.com/24x18/${selectedCurrency.code.slice(0,2).toLowerCase()}.png`} alt={selectedCurrency.name}/>
                <span className="pl-3">{selectedCurrency.code} - {selectedCurrency.name}</span>
            </div>
            <div className="absolute inset-y-0 right-0"><IoIosArrowDown /></div>
          </div>
        )}
      </div>

      {isMenuOpen && (
        <div role="combobox" id="currencyMenu" className="border border-gray-500 absolute w-full max-h-52 overflow-y-auto z-10 bg-white">
          <div className="relative">
                <AiOutlineSearch className="absolute top-3 left-3 text-gray-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search Currency" placeholder="Search Currency" className="w-full p-2 pl-10 border-b-2 border-gray-300 border-solid" />
          </div>

          {filtered.length === 0 && <p style={{ padding: 10 }}>No results</p>}

          {filtered.map(currency => (
            <div key={currency.code} onClick={() => {
                onChange(currency.code);
                setIsMenuOpen(false);
              }} role="option"  className="flex items-center gap-2 p-2.5 cursor-pointer" tabIndex={0}>
              <img src={`https://flagcdn.com/24x18/${currency.code.slice(0,2).toLowerCase()}.png`} alt={currency.code}/>
              {currency.code} - {currency.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CurrencyDropdown;