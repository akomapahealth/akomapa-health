import Link from "next/link";
import { EditorialArrow } from "@/components/shared/EditorialPrimitives";
import type { BlogPost } from "@/lib/types";
import { AuthorAvatar } from "./AuthorAvatar";

type BlogAuthorBioProps = {
  post: BlogPost;
  /** Whether the author has other posts to link to. */
  hasMorePosts: boolean;
};

/**
 * Author panel shown at the end of an article: avatar, name, role/institution,
 * a short bio, and — when relevant — a link to more from the same author.
 */
export function BlogAuthorBio({ post, hasMorePosts }: BlogAuthorBioProps) {
  return (
    <aside className="mx-auto mt-12 max-w-3xl border border-night/12 border-l-2 border-l-gold bg-transparent p-6 sm:p-8 dark:border-paper/15 dark:border-l-gold">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
        <AuthorAvatar
          name={post.author}
          image={post.authorImage}
          sizeClassName="h-16 w-16"
          className="text-lg"
        />
        <div className="flex-1">
          <p className="text-sm font-semibold tracking-normal text-teal dark:text-teal-light">
            About the author
          </p>
          <h2 className="mt-1 font-heading text-xl font-medium text-night dark:text-paper">
            {post.author}
          </h2>
          <p className="text-sm font-medium text-ink/70 dark:text-mist/60">
            {post.authorRole}
            {post.authorInstitution ? ` · ${post.authorInstitution}` : ""}
          </p>

          {post.authorBio ? (
            <p className="mt-3 text-sm leading-relaxed text-ink/80 dark:text-mist/75">
              {post.authorBio}
            </p>
          ) : null}

          {hasMorePosts ? (
            <Link
              href={`/blog?author=${encodeURIComponent(post.author)}`}
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-teal transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 dark:text-teal-light dark:hover:text-gold"
            >
              More from {post.author.split(" ")[0]}
              <EditorialArrow />
            </Link>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
