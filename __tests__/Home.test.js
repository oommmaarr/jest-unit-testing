import { render } from "@testing-library/react";
import Home from "../src/app/page";
import page2 from "../src/app/page2";
import mock from "../src/app/mock";

// ---------------- Numbers Test ----------------
describe("Test Home Function", () => {
  test("No Numbers", () => {
    expect(Home()).toBe(0);
  });

  test("One Number", () => {
    expect(Home(5)).toBe(5);
  });

  test("Two Numbers", () => {
    expect(Home(1, 2)).toBe(3);
  });

  test("Infinite Numbers", () => {
    expect(Home(1, 2, 3, 4, 5, 6, 7, 8, 14)).toBe(50);
  });
});

// ---------------- Array Tests ----------------
describe("Test page2 Function", () => {
  test("Length", () => {
    expect(page2()).toHaveLength(6);
  });

  test("Contain Number", () => {
    expect(page2()).toContain(4);
  });

  test("Not Contain Number", () => {
    expect(page2()).not.toContain(7);
  });

  test("Each Number Not 0", () => {
    for (let i = 0; i < page2().length; i++) {
      expect(page2()[i]).not.toBe(0);
    }
  });

  test("Each Item is Number", () => {
    for (let i = 0; i < page2().length; i++) {
      expect(isNaN(page2()[i])).toBeFalsy();
    }
  });
});

// ---------------- Matchers Tests ----------------
test("Undefined Check", () => {
  let a;
  expect(a).toBeUndefined();
});

test("Substring Inside String", () => {
  let str = "Hello I am Omar";
  expect(str).toMatch(/Omar/);
});

test("Property inside Object", () => {
  let exmObj = { Name: "omar", Age: 21 };
  expect(exmObj).toHaveProperty("Name");
});

test("Property with Value inside Object", () => {
  let exmObj = { Name: "omar", Age: 21 };
  expect(exmObj).toHaveProperty("Age", 21);
});

// ---------------- Custom Matcher ----------------
expect.extend({
  toBeLargerThan(received, target) {
    const pass = received > target;
    if (pass) {
      return {
        message: () => `Expected ${received} to be Larger Than ${target}`,
        pass: true,
      };
    } else {
      return {
        message: () => `${received} is Less Than ${target}`,
        pass: false,
      };
    }
  },
});

test("Custom Matcher", () => {
  expect(10).toBeLargerThan(5);
});

// ---------------- Jest Built-in Matchers ----------------
test("Anything Matcher", () => {
  expect(10).toEqual(expect.anything());
  expect("Omar").toEqual(expect.anything());
});

test("Constructor Matcher", () => {
  expect(10).toEqual(expect.any(Number));
  expect("Omar").toEqual(expect.any(String));
});

test("Array Containing", () => {
  let arr = [1, 2, 3, 4, 5, 6];
  expect(arr).toEqual(expect.arrayContaining([1, 2, 3]));
});

// ---------------- Mock Function ----------------
test("Mock Function", () => {
  expect(mock("Omar")).toBe("Hello Omar");

  const mocker = jest.fn((name) => `Hello ${name}`);
  expect(mocker("Omar")).toBe("Hello Omar");
});
