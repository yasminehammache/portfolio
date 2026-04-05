import { useContent } from "@/context/ContentContext";

export function Footer() {
  const { content } = useContent();
  const { footer, visibility } = content;

  if (!visibility.footer) return null;

  return (
    <footer className="site-footer container">
      <div className="footer-inner">
        <p className="footer-copy">{footer.copyright}</p>
        {footer.socialLinks && footer.socialLinks.length > 0 && (
          <div className="footer-socials">
            {footer.socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
