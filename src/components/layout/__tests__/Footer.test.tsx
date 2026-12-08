import { render, screen } from "@testing-library/react";
import Footer from "@/components/layout/Footer";

describe("Footer Component", () => {
  it("renders the temple name and address", () => {
    render(<Footer />);
    expect(screen.getByText("Temple Sanctuary")).toBeInTheDocument();
    expect(screen.getByText(/123 Sacred Path, Banjara Hills/i)).toBeInTheDocument();
  });

  it("renders all primary navigation links", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "About Us" })).toHaveAttribute("href", "/about");
    expect(screen.getByRole("link", { name: "Darshan Timings" })).toHaveAttribute("href", "/darshan");
    expect(screen.getByRole("link", { name: "Festivals" })).toHaveAttribute("href", "/events");
    expect(screen.getByRole("link", { name: "Sacred Seva" })).toHaveAttribute("href", "/services");
    expect(screen.getByRole("link", { name: "Support Sanctuary" })).toHaveAttribute("href", "/donate");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
  });
});
