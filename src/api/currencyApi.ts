export const EXCHANGE_RATES_URL = 'https://api.exchangerate-api.com/v4/latest';
export const CURRENCIES_URL = 'https://openexchangerates.org/api/currencies.json';

export type CurrencyMap = Record<string, string>

export interface CurrencyOption {
    code: string,
    name: string
}

export interface Rates {
    [key: string]: number;
}
export const getCurrencies = async () => {
    try {
        const resp = await fetch(CURRENCIES_URL);
        const data: CurrencyMap = await resp.json();
        return data;
    } catch (error) {
        console.log('failed to fetch', error)
    }
}

export const getRates = async(base: string): Promise<Rates> => {
    try {
        const resp = await fetch(`${EXCHANGE_RATES_URL}/${base}`);
        const data = await resp.json();
        return data.rates;
    } catch (error) {
        console.log('failed to fetch rates', error)
    }

}