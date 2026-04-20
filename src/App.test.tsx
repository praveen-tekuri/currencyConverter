import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";

import App from "./App";

describe("App component test cases", () => {
  afterEach(cleanup)
  
  it("renders the app component", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /Currency Converter/i })).toBeInTheDocument();
  });
  
  it("should render the app component with input field, swapButton and convert button", () => {
    render(<App />);
    expect(screen.getByTestId("inputAmount")).toBeInTheDocument();
    expect(screen.getByTestId("swapButton")).toBeInTheDocument();
    expect(screen.getByTestId("convertButton")).toBeInTheDocument();
  });
  
  it("should show error message when invalid input is entered", () => {
    render(<App />);
    const input = screen.getByTestId("inputAmount");
    fireEvent.change(input, { target: { value: "100.0.0" } });
    expect(screen.getByText("100.0.0 is a not a valid number")).toBeInTheDocument();
  })
}); 