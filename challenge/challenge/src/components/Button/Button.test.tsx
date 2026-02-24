import { render, screen, fireEvent } from "@testing-library/react";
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

// ===================================================================
// BUG #1 (RED): Disabled button should have the HTML disabled attribute
// ===================================================================
// EXPECTED: A disabled button should have the native `disabled` attribute
//           so the browser prevents clicks and assistive tech marks it disabled.
// ACTUAL BUG: The Button component only adds a CSS class "btn-disabled"
//             but never sets the HTML `disabled` attribute on the <button>.
// ===================================================================
describe("Bug #1: Disabled button is still clickable", () => {
  it("should have the HTML disabled attribute when disabled prop is true", () => {
    render(<Button disabled>Disabled</Button>);
    const button = screen.getByRole("button", { name: "Disabled" });
    // The native `disabled` attribute should be present
    expect(button).toBeDisabled();
  });

  it("should NOT fire onClick when the button is disabled", () => {
    const handleClick = jest.fn();
    render(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>
    );
    const button = screen.getByRole("button", { name: "Disabled" });
    fireEvent.click(button);
    // onClick must NOT have been called
    expect(handleClick).not.toHaveBeenCalled();
  });
});
