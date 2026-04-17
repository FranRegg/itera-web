import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders the smartphone store heading", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Smartphone Store MVP" })).toBeInTheDocument();
  });
});
