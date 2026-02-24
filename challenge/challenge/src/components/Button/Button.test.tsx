import { render, screen } from "@testing-library/react";
import { Button } from "./Button";

test("renders a button with children text", () => {
  render(<Button>Click me</Button>);
  expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
});

test("renders loading spinner text when loading", () => {
  render(<Button loading>Save</Button>);
  expect(screen.getByText("Loading...")).toBeInTheDocument();
});

test("adds disabled class when disabled", () => {
  render(<Button disabled>Disabled</Button>);
  expect(screen.getByRole("button", { name: "Disabled" })).toHaveClass(
    "btn-disabled"
  );
});

test("applies variant class", () => {
  render(<Button variant="danger">Danger</Button>);
  expect(screen.getByRole("button", { name: "Danger" })).toHaveClass(
    "btn-danger"
  );
});
