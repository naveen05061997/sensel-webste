/**
 * ============================================================================
 *  SENSEL — CUSTOMER TESTIMONIALS CONTENT
 * ============================================================================
 *
 *  ⚠️  TEMPORARY / DUMMY CONTENT — NOT REAL CUSTOMER REVIEWS
 *  Every testimonial below is placeholder copy for layout and testing only.
 *  Names and companies are deliberately generic ("Customer Name", "ABC ...").
 *  Replace them with genuine, customer-approved reviews before going live.
 *
 *  HOW TO EDIT
 *  For each testimonial, change only the values inside the quotes:
 *    review:      the customer's quote (no need to add quotation marks)
 *    name:        the customer's name
 *    designation: their job title / role
 *    company:     their company name
 *    rating:      a whole number from 1 to 5 (5 = five stars)
 *
 *  - Add a testimonial by copying one { ... } block.
 *  - Remove a testimonial by deleting its block.
 *  - Order here = order in the carousel.
 *  - The carousel automatically adapts to any number of testimonials.
 *
 *  You do NOT need to edit the component (components/sections/Testimonials.tsx).
 * ============================================================================
 */

export type Testimonial = {
  title?: string;
  review: string;
  name: string;
  designation: string;
  company: string;
  /** 1–5 */
  rating: number;
};

export const testimonialData: Testimonial[] = [
  // ─── Real Customer Review — Atlas Copco India ──────────────────────────────
  {
    title: "Excellent Mobile Asset Management Solution",
    review:
      "Sensel Telematics has helped us improve tracking and management of our tools through accurate location monitoring, ensuring better utilization of our mobile assets. We are also highly satisfied with the responsive service support from Sensel Telematics and the priority they give to customer concerns.",
    name: "Panchu Saha",
    designation: "Energy Manager",
    company: "Atlas Copco India Pvt. Ltd.",
    rating: 5,
  },

  // ─── Real Customer Review — M/S Biswakarma Transport & Co. ──────────────────
  {
    review:
      "Sensel Telematics has made our fleet management more efficient and convenient. We appreciate their reliable tracking solutions and excellent customer support. Their team is responsive, values our concerns, and gives them the attention they deserve. We are satisfied with the service and look forward to continuing our association with Sensel Telematics.",
    name: "Manti Sarkar",
    designation: "Office Executive",
    company: "M/S Biswakarma Transport & Co.",
    rating: 4.5,
  },

  // ─── Real Customer Review — Nokia ───────────────────────────────────────────
  {
    review:
      "Associated with Sensel Telematics since 2017, their reliable vehicle tracking solutions and exceptional technical support have played a key role in helping Nokia achieve its operational goals. We truly value the team's responsiveness and look forward to continuing our long-standing partnership.",
    name: "Rajesh Saini",
    designation: "",
    company: "Nokia",
    rating: 5,
  },
];
