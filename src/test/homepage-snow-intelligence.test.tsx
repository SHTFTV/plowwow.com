import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import PlowWowBot from "../components/PlowWowBot";
import SnowIntelligencePreview from "../components/SnowIntelligencePreview";

afterEach(cleanup);

describe("homepage contact panel stays collapsed", () => {
  it("starts as the Contact PlowWow pill and still opens every contact action", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <PlowWowBot />
      </MemoryRouter>,
    );
    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
    const pill = screen.getByRole("button", { name: "Open PlowWow contact panel" });
    expect(pill).toHaveTextContent("Contact PlowWow");
    expect(pill).toHaveClass("fixed", "bottom-4", "right-4");

    fireEvent.click(pill);
    expect(screen.getByRole("link", { name: "Call PlowWow at 604-761-1518" })).toHaveAttribute("href", "tel:+16047611518");
    expect(screen.getByRole("link", { name: "Text PlowWow at 604-761-1518" })).toHaveAttribute("href", "sms:+16047611518");
    expect(screen.getByRole("link", { name: "Email PlowWow at wow@plowwow.com" })).toHaveAttribute("href", "mailto:wow@plowwow.com");
    expect(screen.getByRole("link", { name: "Find PlowWow on Google" })).toHaveAttribute("target", "_blank");
    fireEvent.click(screen.getByRole("button", { name: "Hide PlowWow contact panel" }));
    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open PlowWow contact panel" })).toHaveClass("fixed", "bottom-4", "right-4");
  });
});

describe("Snow Intelligence demo map follows the sample status", () => {
  it("shows the example truck only while the crew is on the way", () => {
    render(<SnowIntelligencePreview />);

    expect(screen.getByRole("button", { name: "On our way" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("example-crew-pin")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /snowplow on an example approach road/i })).toHaveAttribute("data-map-view", "approach");
    expect(screen.getByText("Example truck location · 6:45 a.m.")).toBeInTheDocument();
    expect(screen.getByText("Approx. 20 minutes")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Awaiting dispatch" }));
    expect(screen.queryByTestId("example-crew-pin")).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: /no crew truck on the approach/i })).toHaveAttribute("data-map-view", "building");
    expect(screen.getByText("Example property · no crew on the approach")).toBeInTheDocument();
    expect(screen.queryByText(/6:45/)).not.toBeInTheDocument();
    expect(screen.queryByText(/truck location/i)).not.toBeInTheDocument();
    expect(screen.getByText("The crew is preparing the route.")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Service complete" }));
    expect(screen.queryByTestId("example-crew-pin")).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: /after the visit, with no crew truck/i })).toHaveAttribute("data-map-view", "building");
    expect(screen.getByText("Example property · visit finished at 7:05 a.m.")).toBeInTheDocument();
    expect(screen.getByText("Visit finished at 7:05 a.m.")).toBeInTheDocument();
    expect(screen.getByText("The front walkway, entrance and parkade approach were serviced.")).toBeInTheDocument();
    expect(screen.queryByText(/6:45/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Example truck location/)).not.toBeInTheDocument();
  });
});
