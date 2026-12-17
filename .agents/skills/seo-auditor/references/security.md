# Security and SEO

Verified 2026-12-17. Security is primarily a user and service-protection concern. Google lists secure serving among page-experience considerations, but a security-header checklist is not a direct ranking formula.

## Review scope

- Confirm public pages use a valid HTTPS certificate and consistent HTTPS URLs; redirect HTTP variants where appropriate and update internal links, canonicals and sitemaps.
- Review mixed content, exposed staging/admin pages, accidental indexing of private content and unsafe redirects. Authentication and access-control decisions must be made by the owner; never expose or copy credentials into an audit report.
- Inspect security headers such as Content-Security-Policy, HSTS, X-Content-Type-Options and frame-ancestors against actual application behavior and the OWASP guidance. Do not blindly copy a policy; a strict but incorrect CSP/HSTS setting can break availability.
- Assess whether compromised pages, malware warnings, injected links or deceptive redirects are present. Use Search Console Security Issues and provider logs if authorized.
- Do not perform intrusive scans, exploit testing, login attempts or changes to remote services unless explicitly authorized for the target and method.

## Official references

- [Google page experience](https://developers.google.com/search/docs/appearance/page-experience)
- [OWASP HTTP Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
- [OWASP Transport Layer Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html)
- [Google Search Console Security Issues report](https://support.google.com/webmasters/answer/9044101)
