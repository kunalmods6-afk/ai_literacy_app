import { describe, expect, it } from "vitest";
import { openLessons, parsePlaces, recordPlace } from "./place";

describe("remembering the step you were on", () => {
  it("saves a step and moves that lesson to the front of the line", () => {
    let p = recordPlace({}, "7.3", 1);
    p = recordPlace(p, "2.1", 2);
    p = recordPlace(p, "7.3", 2);
    expect(p).toEqual({ "2.1": 2, "7.3": 2 });
    expect(openLessons(p)).toEqual(["7.3", "2.1"]);
  });

  it("forgets a lesson that's back at the start or finished", () => {
    expect(recordPlace({ "7.3": 2 }, "7.3", 0)).toEqual({});
  });

  it("keeps only the ten latest", () => {
    let p = {};
    for (let i = 1; i <= 14; i++) p = recordPlace(p, `${i}.1`, 1);
    expect(openLessons(p)).toHaveLength(10);
    expect(openLessons(p)[0]).toBe("14.1");
  });

  it("survives a trip through storage, and drops anything odd", () => {
    const p = recordPlace(recordPlace({}, "10.1", 1), "2.1", 3);
    expect(openLessons(parsePlaces(JSON.stringify(p)))).toEqual(["2.1", "10.1"]);
    expect(parsePlaces('{"7.3":2,"x":1,"2.1":"3","4.1":-1,"5.1":999}')).toEqual({ "7.3": 2 });
    for (const bad of [null, "", "nope", "[1]", "7"]) expect(parsePlaces(bad)).toEqual({});
  });
});
