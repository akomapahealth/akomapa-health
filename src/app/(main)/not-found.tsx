import { RouteNotFoundState } from "@/components/shared/RouteBoundaryPrimitives";

// notFound() inside the (main) group renders here, within the main layout's
// header and footer. Without it the root not-found page (which brings its own
// header for unmatched URLs) rendered inside this layout: two headers.
export default function MainNotFound() {
  return (
    <div className="flex items-center justify-center px-4 py-20 sm:px-6 sm:py-28">
      <RouteNotFoundState />
    </div>
  );
}
