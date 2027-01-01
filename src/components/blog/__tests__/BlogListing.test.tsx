import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BlogListing } from "@/components/blog/BlogListing";
import { blogPosts } from "@/data/blog";

describe("BlogListing author filter", () => {
  it("lists every story with category filters when no author is given", () => {
    render(<BlogListing />);

    expect(
      screen.queryByRole("link", { name: /clear author filter/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /follow the ideas that move you/i }),
    ).toBeInTheDocument();
  });

  it("shows only that author's stories when the server passes an author", () => {
    const author = blogPosts[0].author;
    render(<BlogListing authorFilter={author} />);

    expect(
      screen.getByRole("heading", { name: `Stories by ${author}` }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /clear author filter/i }),
    ).toHaveAttribute("href", "/blog");
  });
});
