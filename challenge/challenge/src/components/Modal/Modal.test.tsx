import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "./Modal";

test("renders dialog when open", () => {
  render(
    <Modal isOpen onClose={() => undefined} title="Example Modal">
      <p>Body</p>
    </Modal>
  );

  expect(screen.getByRole("dialog", { name: "Example Modal" })).toBeInTheDocument();
});

test("calls onClose when close button clicked", async () => {
  const user = userEvent.setup();
  const onClose = jest.fn();

  render(
    <Modal isOpen onClose={onClose} title="Example Modal">
      <p>Body</p>
    </Modal>
  );

  await user.click(screen.getByRole("button", { name: /close/i }));
  expect(onClose).toHaveBeenCalledTimes(1);
});

test("calls onClose when Escape pressed", async () => {
  const user = userEvent.setup();
  const onClose = jest.fn();

  render(
    <Modal isOpen onClose={onClose} title="Example Modal">
      <p>Body</p>
    </Modal>
  );

  await user.keyboard("{Escape}");
  expect(onClose).toHaveBeenCalledTimes(1);
});

test("renders when open without title", () => {
  render(
    <Modal isOpen onClose={() => undefined}>
      <p>Body</p>
    </Modal>
  );

  expect(screen.getByRole("dialog")).toBeInTheDocument();
});
