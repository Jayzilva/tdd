import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toggle } from "./Toggle";

test("toggles aria-checked when clicked", async () => {
  const user = userEvent.setup();

  render(<Toggle label="Dark mode" />);
  const toggle = screen.getByRole("switch", { name: "Dark mode" });

  expect(toggle).toHaveAttribute("aria-checked", "false");
  await user.click(toggle);
  expect(toggle).toHaveAttribute("aria-checked", "true");
});

test("reflects controlled checked state", () => {
  render(<Toggle label="Dark mode" checked />);
  expect(screen.getByRole("switch", { name: "Dark mode" })).toHaveAttribute(
    "aria-checked",
    "true"
  );
});

test("does not toggle when disabled", async () => {
  const user = userEvent.setup();

  render(<Toggle label="Dark mode" disabled />);
  const toggle = screen.getByRole("switch", { name: "Dark mode" });

  expect(toggle).toHaveAttribute("aria-checked", "false");
  await user.click(toggle);
  expect(toggle).toHaveAttribute("aria-checked", "false");
});
