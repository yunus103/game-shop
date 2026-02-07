export const shopLoader = async ({request}) => {
  const url = new URL(request.url);

  const genre = url.searchParams.get("genre") || "all";
  const page = url.searchParams.get("page") || "all";

  return {genre, page}
}