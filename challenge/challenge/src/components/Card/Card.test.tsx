import { render, screen } from "@testing-library/react";
import { Card } from "./Card";

test("renders title and children", () => {
  render(
    <Card title="Getting Started">
      <p>Content</p>
    </Card>
  );

  expect(
    screen.getByRole("heading", { level: 3, name: "Getting Started" })
  ).toBeInTheDocument();
  expect(screen.getByText("Content")).toBeInTheDocument();
});

test("renders image when provided", () => {
  render(
    <Card title="Card Title" image="/example.png">
      <p>Content</p>
    </Card>
  );

  expect(screen.getByRole("img", { name: "Card Title" })).toBeInTheDocument();
});

test("renders actions when provided", () => {
  render(
    <Card title="Card Title" actions={<button type="button">Action</button>}>
      <p>Content</p>
    </Card>
  );

  expect(screen.getByRole("button", { name: "Action" })).toBeInTheDocument();
});
