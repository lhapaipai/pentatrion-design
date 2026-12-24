import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { HrefButton } from "./HrefButton";

afterEach(cleanup);

describe("<HrefButton />", () => {
  it("is exposed as a link to its destination, without any state", () => {
    render(<HrefButton href="/events">Events</HrefButton>);

    const link = screen.getByRole("link", { name: "Events" });
    expect(link).toHaveAttribute("href", "/events");
    expect(link).not.toHaveAttribute("aria-current");
    expect(link).not.toHaveAttribute("aria-disabled");
  });

  it("stays a link announced as disabled, but is skipped by the keyboard and has no destination", async () => {
    const user = userEvent.setup();
    render(
      <>
        <HrefButton href="/previous" disabled>
          Previous
        </HrefButton>
        <HrefButton href="/next">Next</HrefButton>
      </>,
    );

    const disabledLink = screen.getByRole("link", { name: "Previous" });
    expect(disabledLink).toHaveAttribute("aria-disabled", "true");
    expect(disabledLink).not.toHaveAttribute("href");

    await user.tab();
    expect(screen.getByRole("link", { name: "Next" })).toHaveFocus();
  });

  it("announces the selected link as the current page, unless the caller is more specific", () => {
    render(
      <>
        <HrefButton href="/page/2" selected>
          Page 2
        </HrefButton>
        <HrefButton href="/step/2" selected aria-current="step">
          Step 2
        </HrefButton>
      </>,
    );

    expect(screen.getByRole("link", { name: "Page 2", current: "page" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Step 2", current: "step" })).toBeInTheDocument();
  });
});
