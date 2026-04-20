import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";

import CurrencyDropdown from "./CurrencyDropdown";

// mock data for currencies
const currencies = [
    { code: "USD", name: "United States Dollar" },
    { code: "EUR", name: "Euro" },
    { code: "GBP", name: "British Pound" }
];

describe("CurrencyDropdown component", () => {
    afterEach(cleanup);
    
    it("renders the dropdown component with given props", () => {
        render(<CurrencyDropdown currencies={currencies} value="USD" onChange={() => {}} />);
        expect(screen.getByText("USD - United States Dollar")).toBeInTheDocument();
    });

    it("should call onChange method when user selects new country from dropdown", () => {
        const handleChange = vi.fn();
        render(<CurrencyDropdown currencies={currencies} value="USD" onChange={handleChange} />);
        const dropdown = screen.getByTestId("currencyDropdownControl");
        fireEvent.click(dropdown);
        const option = screen.getByText("EUR - Euro");
        fireEvent.click(option);
        expect(handleChange).toHaveBeenCalledWith("EUR");
    });
    it("should open dropdown menu when user clicks on dropdown control", () => {
        render(<CurrencyDropdown currencies={currencies} value="USD" onChange={() => {}} />);
        const dropdown = screen.getByTestId("currencyDropdownControl");
        fireEvent.click(dropdown);
        expect(screen.getByRole("combobox")).toBeInTheDocument();
    });
    it("should close dropdown menu after selecting an option", () => {
        render(<CurrencyDropdown currencies={currencies} value="USD" onChange={() => {}} />);
        const dropdown = screen.getByTestId("currencyDropdownControl");
        fireEvent.click(dropdown);
        const option = screen.getByText("EUR - Euro");
        fireEvent.click(option);
        expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
    })
}); 