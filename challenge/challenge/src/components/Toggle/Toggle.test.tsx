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

// ===================================================================
// BUG #3 (RED): Toggle onChange callback is never called
// ===================================================================
// EXPECTED: When the user clicks the toggle, the onChange callback
//           should fire with the new checked value, so the parent
//           component can update its state (e.g. dark mode ON/OFF).
// ACTUAL BUG: handleClick() only calls setInternalChecked() but
//             never calls onChange(). In controlled mode (checked +
//             onChange from parent), clicking does nothing because
//             the parent state never updates.
// ===================================================================
describe("Bug #3: Toggle onChange callback is never fired", () => {
  it("should call onChange with true when toggled from unchecked state", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();

    render(<Toggle label="Dark mode" onChange={handleChange} />);
    const toggle = screen.getByRole("switch", { name: "Dark mode" });

    await user.click(toggle);
    // onChange MUST be called with the new value (true)
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it("should call onChange with false when toggled from checked state", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();

    render(<Toggle label="Dark mode" checked onChange={handleChange} />);
    const toggle = screen.getByRole("switch", { name: "Dark mode" });

    await user.click(toggle);
    // onChange MUST be called with the new value (false)
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(false);
  });

  it("should work in controlled mode — parent state drives the toggle", async () => {
    const user = userEvent.setup();
    let checked = false;
    const handleChange = jest.fn((val: boolean) => {
      checked = val;
    });

    const { rerender } = render(
      <Toggle label="Dark mode" checked={checked} onChange={handleChange} />
    );
    const toggle = screen.getByRole("switch", { name: "Dark mode" });

    expect(toggle).toHaveAttribute("aria-checked", "false");

    await user.click(toggle);
    expect(handleChange).toHaveBeenCalledWith(true);

    // Simulate parent re-rendering with updated state
    rerender(
      <Toggle label="Dark mode" checked={checked} onChange={handleChange} />
    );
    expect(toggle).toHaveAttribute("aria-checked", "true");
  });
});
