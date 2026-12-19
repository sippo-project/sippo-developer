/** True bila `pathname` sama dengan `href` atau berada di bawahnya. */
export function isActivePath(pathname: string, href: string): boolean {
  if (pathname === href) return true;
  return pathname.startsWith(href.endsWith('/') ? href : `${href}/`);
}
