import { render, screen, fireEvent } from "@testing-library/react";
import ContactPage from "@/app/contact/page";

describe("Contact Page", () => {
  it("renders heading and contact information", () => {
    render(<ContactPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Contact Us/i);
    expect(screen.getAllByText(/123 Sacred Path, Banjara Hills/i).length).toBeGreaterThanOrEqual(1);
  });

  it("handles form submission state correctly", () => {
    render(<ContactPage />);
    
    const nameInput = screen.getByLabelText(/Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const messageInput = screen.getByLabelText(/Inquiry Details/i);
    const submitBtn = screen.getByRole("button", { name: /Submit Inquiry/i });

    fireEvent.change(nameInput, { target: { value: "Test Devotee" } });
    fireEvent.change(emailInput, { target: { value: "devotee@example.com" } });
    fireEvent.change(messageInput, { target: { value: "Blessings and peace" } });

    fireEvent.click(submitBtn);

    expect(screen.getByText("Message Received")).toBeInTheDocument();
    expect(screen.getByText(/Thank you for reaching out/i)).toBeInTheDocument();
  });
});
