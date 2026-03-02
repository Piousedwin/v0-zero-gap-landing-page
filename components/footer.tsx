const footerLinks = {
  Product: ["Platform", "Features", "Pricing", "Integrations", "Changelog"],
  Resources: ["Documentation", "Blog", "Guides", "Community", "Support"],
  Company: ["About", "Careers", "Press", "Contact", "Partners"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
}

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-1">
            <a href="#" className="flex items-baseline">
              <span className="font-serif text-lg font-bold tracking-tight text-primary">
                zerogap
              </span>
              <span className="ml-1 text-[10px] font-medium text-muted-foreground">learning</span>
            </a>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Closing the gap between potential and achievement through adaptive, personalised
              education.
            </p>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">{heading}</h4>
              <ul className="mt-4 flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            {`\u00A9 ${new Date().getFullYear()} ZeroGap Learning. All rights reserved.`}
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Twitter
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              LinkedIn
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
