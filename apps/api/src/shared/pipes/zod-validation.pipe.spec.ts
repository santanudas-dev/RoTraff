import { BadRequestException } from "@nestjs/common";
import { z } from "zod";
import { describe, expect, it } from "vitest";
import { ZodValidationPipe } from "./zod-validation.pipe";

describe("ZodValidationPipe", () => {
  const schema = z.object({ email: z.string().email(), age: z.number().min(18) });
  const pipe = new ZodValidationPipe(schema);

  it("returns the parsed value when validation succeeds", () => {
    const input = { email: "user@example.com", age: 25 };
    expect(pipe.transform(input)).toEqual(input);
  });

  it("throws BadRequestException when validation fails", () => {
    expect(() => pipe.transform({ email: "not-an-email", age: 10 })).toThrow(
      BadRequestException,
    );
  });

  it("includes per-field issues in the exception response", () => {
    try {
      pipe.transform({ email: "not-an-email", age: 10 });
      throw new Error("Expected transform to throw");
    } catch (error) {
      expect(error).toBeInstanceOf(BadRequestException);
      const response = (error as BadRequestException).getResponse() as {
        issues: Array<{ path: string }>;
      };
      const paths = response.issues.map((issue) => issue.path);
      expect(paths).toContain("email");
      expect(paths).toContain("age");
    }
  });
});
