# Design System Strategy: The Kinetic Monolith

## 1. Overview & Creative North Star
The North Star for this design system is **"The Kinetic Monolith."** 

Most counter applications feel like digital toys—utilitarian and disposable. This system reimagines the counter as a high-end horological instrument. We move away from the "app-on-a-grid" aesthetic toward an editorial, immersive experience where the interface feels carved out of a single obsidian block. Through intentional asymmetry, massive typographic scales, and the rejection of traditional borders, we create a space where every increment feels like a significant event.

The layout should prioritize "Breathing Room" over density. By utilizing large swaths of `#0c1322` (Surface) and shifting the counter off-center or into dramatic focal points, we elevate a simple utility into a premium digital artifact.

---

## 2. Colors & Tonal Depth
We are moving beyond flat hex codes to a system of **Environmental Depth**. 

### The "No-Line" Rule
Designers are strictly prohibited from using 1px solid borders to define sections. Layout boundaries must be achieved exclusively through background color shifts or tonal nesting. A section change is signaled by moving from `surface` to `surface-container-low`, never by a stroke.

### Surface Hierarchy & Nesting
To create an "editorial" feel, treat the UI as a series of stacked layers:
*   **Base Layer:** `surface` (#0c1322) – The infinite void.
*   **Mid Layer:** `surface-container-low` (#141b2b) – Used for secondary interaction zones.
*   **Focus Layer:** `surface-container-high` (#232a3a) – Reserved for active modal states or floating control panels.

### The "Glass & Gradient" Rule
To add "soul" to the minimalist dark theme, buttons and interactive focal points should not be static blocks of color. Use subtle radial gradients (e.g., `primary` transitioning to `primary-container`) to mimic a soft glow. For floating elements, use `surface-bright` at 60% opacity with a `24px` backdrop-blur to create a "frosted obsidian" effect.

---

## 3. Typography: The Editorial Scale
Typography is our primary architectural tool. We use **Inter** not just for legibility, but as a structural element.

*   **Display-LG (3.5rem):** Reserved for the counter digits. These should be tracked slightly tighter (-0.02em) to feel like a singular visual unit.
*   **Headline-SM (1.5rem):** Used for primary section headers, placed with generous top-padding to create a sense of importance.
*   **Label-MD (0.75rem):** All-caps with increased letter-spacing (0.05em) for utility functions, ensuring they don't compete with the counter's gravity.

The hierarchy is extreme: the gap between the counter digits and the labels creates the "tension" necessary for a premium feel.

---

## 4. Elevation & Depth
We eschew traditional drop shadows for **Tonal Layering**.

*   **The Layering Principle:** A "Reset" button doesn't need a shadow if it sits on a `surface-container-low` base while being `surface-container-highest` itself. The delta in luminance provides the lift.
*   **Ambient Shadows:** If a floating element (like a settings popover) is required, use an ultra-diffused shadow: `0px 24px 48px rgba(0, 0, 0, 0.4)`. The shadow must feel like a natural occlusion of light, not a "glow."
*   **The Ghost Border:** If accessibility requires a container definition (e.g., in high-contrast modes), use the `outline-variant` token at 15% opacity. It should be felt, not seen.

---

## 5. Components

### The Primary Counter (Display)
The heart of the system. Use `display-lg` in `on-background`. The numbers should feel "weighted." Use a monospaced font-variant for the digits to prevent layout jitter during rapid increments.

### Action Buttons (The "Orbs")
*   **Increase (Primary):** Background `primary-container`, text `on-primary-container`. On hover, transition to `primary` with a subtle outer glow using the `surface-tint`.
*   **Decrease (Secondary):** Background `secondary-container`, text `on-secondary-container`. 
*   **Reset (Tertiary):** Avoid a box. Use a `label-md` text style with a `tertiary` color. Interaction is shown through a subtle background shift to `surface-container-highest`.

### Interaction Chips
Used for "History" or "Milestones." These should be `surface-container-low` with no border. On hover, they "lift" by shifting to `surface-container-high`.

### Input Fields
For naming counters, use a "Minimalist Line" approach. No box—just an `outline-variant` bottom border (2px) that transforms into a `primary` color glow when focused.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Asymmetry:** Place the counter in the upper-left or center-right to break the "template" feel.
*   **Use Motion as Feedback:** When the counter increases, use a slight vertical "slide" animation (Ease-out, 200ms).
*   **Prioritize Negative Space:** Ensure the distance between the counter and its controls is at least 2x the height of the controls themselves.

### Don’t:
*   **Don't use Dividers:** Never use a horizontal line to separate the counter from the history list. Use a `surface-container` background shift instead.
*   **Don't use Pure White:** Always use `on-background` (#dce2f7) for text to prevent eye strain against the deep obsidian background.
*   **Don't use Heavy Shadows:** If a component looks like it's "floating" too high, lower its surface tier rather than increasing shadow opacity.