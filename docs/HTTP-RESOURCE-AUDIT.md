# HTTP Resource Audit

This audit records remaining `http://` occurrences in the repository after the metadata migration.

## External Production Resources

- [js/sendemail.js](../js/sendemail.js): placeholder form endpoint still references `http://www.yourdomain.com/send-email.php` in legacy code.
- [send-email.php](../send-email.php): legacy email template still references `http://www.yourdomain.com/images/logo.png` in the outgoing message markup.

## Documentation / Historical References

- [docs/ASSET-MIGRATION.md](../docs/ASSET-MIGRATION.md): migration notes preserve original `http://` source URLs for audit history.
- [LICENSE](../LICENSE): Apache license text includes `http://www.apache.org/licenses/` as part of the canonical license notice.
- [js/jquery.fitvids.js](../js/jquery.fitvids.js): copyright and attribution comments reference historical project URLs.
- [js/jquery.jscrollpane.js](../js/jquery.jscrollpane.js): project comments include historical documentation links.

## Non-Network XML / SVG Namespaces

- [fonts/fontawesome-webfont.svg](../fonts/fontawesome-webfont.svg): XML namespace declarations use `http://www.w3.org` identifiers and are not network requests.
- [images/neutral-placeholder.svg](../images/neutral-placeholder.svg): SVG namespace declarations use `http://www.w3.org` identifiers and are not network requests.

## Notes

- The main HTML pages no longer rely on raw `http://` production assets.
- Remaining `http://` strings are either documentation, legacy placeholder content, or XML namespace declarations.