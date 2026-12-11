import { describe, expect, it } from "vitest";
import { upcomingPrograms } from "@/data/upcomingPrograms";

const conference = upcomingPrograms.find((program) => program.id === "new-year-conference");

describe("New Year Conference", () => {
  it("takes place on New Year’s Eve and January 2 and 3", () => {
    expect(conference?.date).toBe("December 31, 2026 · January 2 & 3, 2027");
  });

  it("starts at 6 PM, 5 PM, and 2 PM on the respective dates", () => {
    expect(conference?.time).toBe("New Year’s Eve 6:00 PM · January 2 5:00 PM · January 3 2:00 PM");
  });

  it("includes dinner and fellowship on New Year’s Eve", () => {
    expect(conference?.description).toContain("New Year’s Eve begins at 6:00 PM with dinner and fellowship.");
  });
});