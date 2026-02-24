import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs } from "./Tabs";

test("renders first tab content by default", () => {
  render(
    <Tabs
      tabs={[
        { label: "Overview", content: <p>Overview content</p> },
        { label: "Features", content: <p>Features content</p> }
      ]}
    />
  );

  expect(screen.getByRole("tablist")).toBeInTheDocument();
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Overview content");
});

test("switches content when clicking another tab", async () => {
  const user = userEvent.setup();

  render(
    <Tabs
      tabs={[
        { label: "Overview", content: <p>Overview content</p> },
        { label: "Features", content: <p>Features content</p> }
      ]}
    />
  );

  await user.click(screen.getByRole("tab", { name: "Features" }));
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Features content");
});

test("respects defaultIndex", () => {
  render(
    <Tabs
      defaultIndex={1}
      tabs={[
        { label: "Overview", content: <p>Overview content</p> },
        { label: "Features", content: <p>Features content</p> }
      ]}
    />
  );

  expect(screen.getByRole("tabpanel")).toHaveTextContent("Features content");
});

test("calls onChange when clicking a tab", async () => {
  const user = userEvent.setup();
  const onChange = jest.fn();

  render(
    <Tabs
      onChange={onChange}
      tabs={[
        { label: "Overview", content: <p>Overview content</p> },
        { label: "Features", content: <p>Features content</p> }
      ]}
    />
  );

  await user.click(screen.getByRole("tab", { name: "Features" }));
  expect(onChange).toHaveBeenCalledWith(2);
});
