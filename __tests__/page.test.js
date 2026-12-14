import { render, screen, fireEvent } from "@testing-library/react";
import Home from "../app/page";

function addTask(name) {
  fireEvent.change(screen.getByLabelText("Task name"), {
    target: { value: name },
  });
  fireEvent.click(screen.getByRole("button", { name: "Add" }));
}

test("shows the title", () => {
  render(<Home />);
  expect(screen.getByText("Study Tracker")).toBeInTheDocument();
});

test("adds a task", () => {
  render(<Home />);
  addTask("Japanese");
  expect(screen.getByText("Japanese (30 min)")).toBeInTheDocument();
});

test("updates progress when a task is checked", () => {
  render(<Home />);
  addTask("Coding");
  fireEvent.click(screen.getByRole("checkbox"));
  expect(screen.getByText("30 / 120 min (25%)")).toBeInTheDocument();
});