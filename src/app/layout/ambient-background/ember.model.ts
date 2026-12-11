export interface Ember {
  // % of the viewport width
  left: number;
  // px
  size: number;
  // s
  duration: number;
  // s; negative delays start each ember mid-flight, so the page never starts empty
  delay: number;
  // px of sideways sway while rising
  drift: number;
}
