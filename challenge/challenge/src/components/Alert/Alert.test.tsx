import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Alert } from "./Alert";

test("renders children", () => {
  render(<Alert>This is an informational message.</Alert>);
  expect(screen.getByText("This is an informational message.")).toBeInTheDocument();
});

test("dismisses when dismiss button clicked", async () => {
  const user = userEvent.setup();

  render(<Alert dismissible>Dismiss me</Alert>);
  await user.click(screen.getByRole("button", { name: /dismiss alert/i }));

  expect(screen.queryByText("Dismiss me")).not.toBeInTheDocument();
});

test("calls onDismiss when dismissed", async () => {
  const user = userEvent.setup();
  const onDismiss = jest.fn();

  render(
    <Alert dismissible onDismiss={onDismiss}>
      Dismiss me
    </Alert>
  );
  await user.click(screen.getByRole("button", { name: /dismiss alert/i }));

  expect(onDismiss).toHaveBeenCalledTimes(1);
});
