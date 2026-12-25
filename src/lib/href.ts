export const isPastEditions =
	window.location.pathname.replace(/\/+$/, "") === "/past-editions";

/** Makes home-page anchors work from other pages. */
export const resolveHref = (href: string): string => {
	if (href === "#editions") return "/past-editions";
	return isPastEditions && href.startsWith("#") ? `/${href}` : href;
};
