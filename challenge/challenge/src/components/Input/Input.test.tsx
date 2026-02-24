import { render, screen } from "@testing-library/react";
import { Input } from "./Input";

test("associates label with input", () => {
  render(<Input label="Email" />);
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
});

test("renders error text when error provided", () => {
  render(<Input label="Email" error="Invalid email" />);
  expect(screen.getByRole("alert")).toHaveTextContent("Invalid email");
});

test("renders input without label", () => {
  render(<Input placeholder="Enter value" />);
  expect(screen.getByPlaceholderText("Enter value")).toBeInTheDocument();
});

test("renders required marker when required and label present", () => {
  render(<Input label="Name" required />);
  expect(screen.getByText("*")).toBeInTheDocument();
});
