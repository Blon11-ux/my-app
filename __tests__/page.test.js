import { render, screen, fireEvent } from "@testing-library/react";
import Home from "../app/page";

function addTask(name) {
  fireEvent.change(screen.getByLabelText("タスク名"), {
    target: { value: name },
  });
  fireEvent.click(screen.getByRole("button", { name: "追加" }));
}

test("タイトルが表示される", () => {
  render(<Home />);
  expect(screen.getByText("勉強トラッカー")).toBeInTheDocument();
});

test("タスクを追加できる", () => {
  render(<Home />);
  addTask("日本語");
  expect(screen.getByText("日本語（30分）")).toBeInTheDocument();
});

test("チェックすると進捗が増える", () => {
  render(<Home />);
  addTask("コーディング");
  fireEvent.click(screen.getByRole("checkbox"));
  expect(screen.getByText("30 / 120 分（25%）")).toBeInTheDocument();
});