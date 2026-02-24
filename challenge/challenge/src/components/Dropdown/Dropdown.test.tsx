import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dropdown } from "./Dropdown";

test("opens and selects an item", async () => {
  const user = userEvent.setup();
  const onChange = jest.fn();

  render(
    <Dropdown
      label="Framework"
      items={[
        { value: "react", label: "React" },
        { value: "vue", label: "Vue" }
      ]}
      onChange={onChange}
      placeholder="Choose..."
    />
  );

  await user.click(screen.getByRole("combobox"));
  expect(screen.getByRole("listbox")).toBeInTheDocument();

  await user.click(screen.getByRole("option", { name: "Vue" }));
  expect(onChange).toHaveBeenCalledWith("vue");
});

test("shows selected label when value matches an item", () => {
  render(
    <Dropdown
      label="Framework"
      items={[
        { value: "react", label: "React" },
        { value: "vue", label: "Vue" }
      ]}
      value="react"
    />
  );

  expect(screen.getByRole("combobox")).toHaveTextContent("React");
});

test("opens with Enter and closes with Escape", async () => {
  const user = userEvent.setup();

  render(
    <Dropdown
      label="Framework"
      items={[{ value: "react", label: "React" }]}
      placeholder="Choose..."
    />
  );

  const trigger = screen.getByRole("combobox");
  trigger.focus();
  await user.keyboard("{Enter}");
  expect(screen.getByRole("listbox")).toBeInTheDocument();

  await user.keyboard("{Escape}");
  expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
});
