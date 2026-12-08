import { render, screen } from "@testing-library/react";
import AboutPage from "@/app/about/page";

describe("About Page", () => {
  it("renders all four sections with their distinct UIs correctly", () => {
    const { container } = render(<AboutPage />);

    // Section 1: Hero - Awaken the Divine Within (Previous UI)
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Awaken the Divine Within/i);
    expect(container.querySelector("#about-temple")).toBeInTheDocument();
    expect(screen.getByText(/Living Devotion/i)).toBeInTheDocument();

    // Section 2: History - A Legacy of Light & Wisdom (Previous UI)
    expect(screen.getByRole("heading", { level: 2, name: /A Legacy of Light & Wisdom/i })).toBeInTheDocument();
    expect(container.querySelector("#temple-history")).toBeInTheDocument();
    expect(screen.getByText(/The Spiritual Visionaries/i)).toBeInTheDocument();

    // Section 3: Architecture (Distinct UI)
    expect(container.querySelector("#architecture")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /Cosmic Geometry & Dry-Stone Architecture/i })).toBeInTheDocument();
    expect(screen.getByText(/Manduka Mandala Blueprint/i)).toBeInTheDocument();

    // Section 4: About Trust (Distinct UI)
    expect(container.querySelector("#about-trust")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /The Temple Sanctuary Trust/i })).toBeInTheDocument();
    expect(screen.getByText(/Nitya Annadanam/i)).toBeInTheDocument();
  });
});
