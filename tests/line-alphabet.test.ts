import { expect, test } from "bun:test"
import { lineAlphabet, svgAlphabet } from "../index"

test("lineAlphabet omits zero-length segments for every glyph", () => {
  expect(Object.keys(lineAlphabet).sort()).toEqual(
    Object.keys(svgAlphabet).sort(),
  )

  for (const [glyph, segments] of Object.entries(lineAlphabet)) {
    expect(segments.length).toBeGreaterThan(0)
    for (const segment of segments) {
      const length = Math.hypot(
        segment.x2 - segment.x1,
        segment.y2 - segment.y1,
      )
      expect(
        length,
        `glyph "${glyph}" has a zero-length segment`,
      ).toBeGreaterThan(0)
    }
  }

  expect(lineAlphabet["<"]).toHaveLength(2)
  expect(lineAlphabet[">"]).toHaveLength(2)
})
