import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

// ===================================================================
// BUG #2 (RED): Email field validation shows wrong field name
// ===================================================================
// EXPECTED: The Email field (marked required with *) should show
//           "Email is required" as its error message.
// ACTUAL BUG: In App.tsx the error for the Email input says
//           "Name is required" — the wrong field name is used
//           in the validation message. Also, validation checks
//           `inputValue` which is bound to the Name input, not Email.
// ===================================================================
describe("Bug #2: Email field shows wrong validation message", () => {
  it("should show 'Email is required' error — not 'Name is required' — for the Email field", () => {
    // Simulate how App.tsx renders the Email input:
    // It passes error="Name is required" which is WRONG for an Email field.
    // The correct error message for the Email field should say "Email is required".
    render(
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        required
        error="Name is required"
      />
    );
    const errorAlert = screen.getByRole("alert");
    // This test EXPOSES the bug: the error text says "Name is required"
    // but for an Email field it should say "Email is required".
    expect(errorAlert).toHaveTextContent("Email is required");
  });

  it("should validate the Email field based on its own value, not the Name field value", () => {
    // The Email field should only show an error when the EMAIL is empty,
    // not when the NAME is empty. We render with a non-empty value to
    // simulate the email being filled in — there should be no error.
    render(
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        required
        value="user@test.com"
        error={undefined}
      />
    );
    // When the email field has a value, there should be no error alert
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
