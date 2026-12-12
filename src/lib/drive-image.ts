export const getDriveImageUrl = (url: string): string => {
    const match =
        url.match(/\/file\/d\/([^/]+)/) ||
        url.match(/\/d\/([^/]+)/) ||
        url.match(/[?&]id=([^&]+)/);

    return match
        ? `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000`
        : url;
};