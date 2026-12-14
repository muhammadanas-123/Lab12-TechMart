import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductList from "./ProductList";

const products = [
  { id: 1, name: "Laptop", price: 85000 },
  { id: 2, name: "Smartphone", price: 55000 },
  { id: 3, name: "Headphones", price: 4500 }
];

describe("ProductList Component", () => {
  it("displays product names and prices", () => {
    render(
      <ProductList products={products} onAddToCart={vi.fn()} />
    );

    expect(screen.getByText("Laptop")).toBeInTheDocument();
    expect(screen.getByText("Smartphone")).toBeInTheDocument();
    expect(screen.getByText("Headphones")).toBeInTheDocument();

    expect(screen.getByText("Rs. 85,000")).toBeInTheDocument();
    expect(screen.getByText("Rs. 55,000")).toBeInTheDocument();
    expect(screen.getByText("Rs. 4,500")).toBeInTheDocument();
  });

  it("calls Add to Cart when button is clicked", async () => {
    const user = userEvent.setup();
    const addToCartMock = vi.fn();

    render(
      <ProductList
        products={products}
        onAddToCart={addToCartMock}
      />
    );

    const buttons = screen.getAllByRole("button", {
      name: "Add to Cart"
    });

    await user.click(buttons[0]);

    expect(addToCartMock).toHaveBeenCalledTimes(1);
    expect(addToCartMock).toHaveBeenCalledWith(products[0]);
  });
});
