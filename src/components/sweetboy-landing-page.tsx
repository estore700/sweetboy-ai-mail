import { useState, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  AtSign,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleHelp,
  ContactRound,
  FileText,
  FolderClosed,
  Inbox,
  Layers3,
  LockKeyhole,
  Mail,
  Menu,
  Paperclip,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { z } from "zod";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const destinations = {
  signIn: import.meta.env["VITE_SWEETBOY_SIGN_IN_URL"]?.trim() || null,
  getStarted: import.meta.env["VITE_SWEETBOY_GET_STARTED_URL"]?.trim() || null,
  contact: import.meta.env["VITE_SWEETBOY_CONTACT_SUBMISSION_URL"]?.trim() || null,
};

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Security", href: "#security" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
  note?: string;
};

const features: Feature[] = [
  {
    title: "Professional business mailbox",
    description: "A professional email service hosted within the SweetBoy platform.",
    icon: Mail,
  },
  {
    title: "Multiple mailboxes",
    description: "Manage multiple SweetBoy-hosted mailboxes in one workspace.",
    icon: Layers3,
  },
  {
    title: "Team Inbox",
    description: "Bring team email and collaboration into a shared inbox experience.",
    icon: UsersRound,
  },
  {
    title: "Oyoyo AI identity",
    description: "Meet SweetBoy’s AI identity, with its current OFF-by-default status kept clear.",
    icon: Sparkles,
    note: "OFF by default",
  },
  {
    title: "Private Vault",
    description: "A dedicated private area, described without unsupported security promises.",
    icon: LockKeyhole,
  },
  {
    title: "Privacy and security",
    description: "Privacy-aware product information without unverified certifications or guarantees.",
    icon: ShieldCheck,
  },
  {
    title: "Business contacts",
    description: "Keep the contacts you work with close to your email workspace.",
    icon: ContactRound,
  },
  {
    title: "Folders",
    description: "Organize business email into folders that fit the way your team works.",
    icon: FolderClosed,
  },
  {
    title: "Attachments",
    description: "Keep email attachments alongside the conversations they belong to.",
    icon: Paperclip,
  },
  {
    title: "Inbox workspace",
    description: "A focused home for the business messages that matter to your day.",
    icon: Inbox,
  },
  {
    title: "Team collaboration",
    description: "Support team workflows with SweetBoy’s Team Inbox and mailbox management.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Email organization",
    description: "Bring mail, contacts, folders, and attachments into one work-focused service.",
    icon: FileText,
  },
];

const plans = [
  { name: "Starter", storage: "20 GB", price: "$12.99" },
  { name: "Plus", storage: "50 GB", price: "$29.99" },
  { name: "Business", storage: "100 GB", price: "$44.99", featured: true },
  { name: "Professional", storage: "200 GB", price: "$79.99" },
  { name: "Enterprise", storage: "500 GB", price: "$149.99" },
];

const faqs = [
  {
    question: "Where is SweetBoy email hosted?",
    answer:
      "SweetBoy is presented as a professional business email service hosted within the SweetBoy platform.",
  },
  {
    question: "Is Oyoyo AI switched on automatically?",
    answer:
      "No. Oyoyo is SweetBoy’s AI identity, and it is currently OFF by default. This page does not present inactive AI capabilities as available.",
  },
  {
    question: "What is Private Vault?",
    answer:
      "Private Vault is part of SweetBoy’s privacy and security experience. Specific protections should be described only as they are confirmed in the product.",
  },
  {
    question: "Are the plans and storage allowances final?",
    answer:
      "No. The five plans, monthly prices, and storage amounts shown are proposed and subject to final confirmation.",
  },
  {
    question: "Can I manage more than one mailbox?",
    answer:
      "SweetBoy is designed to support management of multiple mailboxes hosted within the SweetBoy platform.",
  },
  {
    question: "Can I subscribe or pay from this page?",
    answer:
      "No. The pricing cards are informational only. Checkout and payment actions are not enabled on this page.",
  },
];

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(255, "Email must be 255 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(1, "Please add a message.")
    .max(1600, "Message must be 1,600 characters or fewer."),
});

type ContactErrors = Partial<Record<"name" | "email" | "message", string | undefined>>;

function SiteLogo() {
  return (
    <a className="sb-logo" href="#home" aria-label="SweetBoy home">
      <span className="sb-logo-mark" aria-hidden="true">
        <Mail />
      </span>
      <span>SweetBoy</span>
    </a>
  );
}

function AccountAction({
  label,
  destination,
  fallback,
  variant = "default",
  className,
}: {
  label: string;
  destination: string | null;
  fallback?: string;
  variant?: "default" | "outline" | "ghost";
  className?: string;
}) {
  const href = destination ?? fallback;

  if (href) {
    return (
      <Button asChild variant={variant} className={className}>
        <a href={href}>{label}</a>
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant={variant}
      className={className}
      disabled
      title="Sign-in destination is not configured yet"
    >
      {label}
    </Button>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sb-header">
      <div className="sb-shell sb-header-row">
        <SiteLogo />
        <nav className="sb-desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="sb-header-actions">
          <div className="sb-desktop-signin">
            <AccountAction
              label="Sign in"
              destination={destinations.signIn}
              variant="ghost"
              className="sb-header-button"
            />
          </div>
          <AccountAction
            label="Get started"
            destination={destinations.getStarted}
            fallback="#pricing"
            className="sb-header-button sb-header-cta"
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="sb-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="sb-mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {menuOpen && (
        <nav id="sb-mobile-navigation" className="sb-mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
              <ChevronRight aria-hidden="true" />
            </a>
          ))}
          <AccountAction
            label="Sign in"
            destination={destinations.signIn}
            variant="outline"
            className="sb-mobile-signin"
          />
        </nav>
      )}
    </header>
  );
}

function MailboxPreview() {
  return (
    <div className="sb-phone" aria-label="Illustrative SweetBoy mobile inbox preview">
      <div className="sb-phone-status">
        <span>9:41</span>
        <span className="sb-status-icons" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </div>
      <div className="sb-phone-head">
        <span className="sb-preview-overline">MAILBOX</span>
        <div className="sb-phone-heading">
          <div>
            <h2>Inbox</h2>
            <p>hello@company.example</p>
          </div>
          <span className="sb-avatar" aria-label="Account profile">A</span>
        </div>
        <div className="sb-search-bar">
          <AtSign aria-hidden="true" />
          <span>Search your mail</span>
        </div>
      </div>
      <div className="sb-mail-list" aria-label="Illustrative email messages">
        <article className="sb-mail-row sb-mail-unread">
          <span className="sb-mail-avatar sb-avatar-blue">A</span>
          <div className="sb-mail-copy">
            <div className="sb-mail-meta"><strong>Alex Morgan</strong><time>10:24</time></div>
            <strong>Project update</strong>
            <p>Sharing the latest notes for our review…</p>
          </div>
          <span className="sb-unread-dot" aria-label="Unread" />
        </article>
        <article className="sb-mail-row">
          <span className="sb-mail-avatar sb-avatar-cyan">J</span>
          <div className="sb-mail-copy">
            <div className="sb-mail-meta"><strong>Jamie Rivera</strong><time>Yesterday</time></div>
            <strong>Re: Welcome aboard</strong>
            <p>Thanks for sending everything through.</p>
          </div>
        </article>
        <article className="sb-mail-row">
          <span className="sb-mail-avatar sb-avatar-gray">T</span>
          <div className="sb-mail-copy">
            <div className="sb-mail-meta"><strong>Taylor at Northstar</strong><time>Tue</time></div>
            <strong>Meeting follow-up</strong>
            <p>Here are the attachments we discussed.</p>
          </div>
          <Paperclip aria-label="Includes attachment" className="sb-attachment-icon" />
        </article>
      </div>
      <div className="sb-phone-bottom" aria-hidden="true">
        <span className="sb-bottom-active"><Inbox />Mail</span>
        <span><ContactRound />Contacts</span>
        <span><FolderClosed />Folders</span>
      </div>
      <div className="sb-compose-dot" aria-hidden="true"><Mail /></div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="sb-hero" id="home">
      <div className="sb-shell sb-hero-grid">
        <div className="sb-hero-copy">
          <p className="sb-kicker sb-kicker-light"><span /> A better home for business email</p>
          <h1>Email, Reimagined for the Way Business Works.</h1>
          <p className="sb-hero-support">
            AI-Powered Premium Professional Business Mailbox <span aria-hidden="true">|</span> Secured Privacy
          </p>
          <div className="sb-hero-actions">
            <AccountAction
              label="Get started"
              destination={destinations.getStarted}
              fallback="#pricing"
              className="sb-button-large"
            />
            <AccountAction
              label="Sign in"
              destination={destinations.signIn}
              variant="outline"
              className="sb-button-large sb-button-quiet"
            />
          </div>
          <a className="sb-hero-scroll" href="#product">
            Meet your business mailbox <ArrowDownRight aria-hidden="true" />
          </a>
        </div>
        <div className="sb-hero-visual">
          <MailboxPreview />
          <div className="sb-hero-note">
            <span className="sb-note-icon"><Mail aria-hidden="true" /></span>
            <div><strong>Hosted by SweetBoy</strong><span>Business email, within the SweetBoy platform</span></div>
          </div>
        </div>
      </div>
      <div className="sb-hero-bottom-rule" aria-hidden="true" />
    </section>
  );
}

function ProductSection() {
  return (
    <section className="sb-section sb-product-section" id="product">
      <div className="sb-shell sb-product-grid">
        <div className="sb-section-intro">
          <p className="sb-kicker">A home of its own</p>
          <h2>Business email, built around your work.</h2>
        </div>
        <div className="sb-product-copy">
          <p>
            SweetBoy is a professional business mailbox service hosted within the SweetBoy platform. Keep your work mail, contacts, folders, and attachments close at hand.
          </p>
          <a className="sb-text-link" href="#features">Explore the workspace <ArrowRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="sb-shell sb-product-details">
        <div className="sb-product-detail">
          <span className="sb-detail-icon"><Mail aria-hidden="true" /></span>
          <div><strong>Your business mailbox</strong><p>A professional place for business correspondence.</p></div>
        </div>
        <div className="sb-product-detail">
          <span className="sb-detail-icon"><Layers3 aria-hidden="true" /></span>
          <div><strong>More than one mailbox</strong><p>Manage multiple SweetBoy-hosted mailboxes.</p></div>
        </div>
        <div className="sb-product-detail">
          <span className="sb-detail-icon"><UsersRound aria-hidden="true" /></span>
          <div><strong>Team-ready email</strong><p>Bring Team Inbox and collaboration into the picture.</p></div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="sb-section sb-feature-section" id="features">
      <div className="sb-shell">
        <div className="sb-section-heading">
          <div>
            <p className="sb-kicker">The SweetBoy workspace</p>
            <h2>Everything starts with a more considered inbox.</h2>
          </div>
          <p className="sb-section-lede">
            A clear view of the mailbox, people, and shared work described for SweetBoy.
          </p>
        </div>
        <div className="sb-feature-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article className="sb-feature-item" key={feature.title}>
                <div className="sb-feature-topline">
                  <span className="sb-feature-icon"><Icon aria-hidden="true" /></span>
                  <span className="sb-feature-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                {feature.note && <span className="sb-status-pill"><span />{feature.note}</span>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function OyoyoSection() {
  return (
    <section className="sb-oyoyo-section" aria-labelledby="oyoyo-heading">
      <div className="sb-shell sb-oyoyo-grid">
        <div className="sb-oyoyo-mark" aria-hidden="true">
          <span className="sb-oyoyo-orbit"><Sparkles /></span>
          <span className="sb-oyoyo-word">Oyoyo</span>
          <span className="sb-oyoyo-status"><span />OFF by default</span>
        </div>
        <div className="sb-oyoyo-copy">
          <p className="sb-kicker">SweetBoy’s AI identity</p>
          <h2 id="oyoyo-heading">Meet Oyoyo. On your terms.</h2>
          <p>
            Oyoyo is SweetBoy’s AI identity. It is currently OFF by default, and this page makes no promise that inactive AI capabilities are available.
          </p>
          <a className="sb-text-link" href="#faq">Read about Oyoyo <ArrowRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function SecuritySection() {
  return (
    <section className="sb-section sb-security-section" id="security">
      <div className="sb-shell sb-security-grid">
        <div className="sb-security-copy">
          <p className="sb-kicker sb-kicker-light">Privacy, without the overstatement</p>
          <h2>Security belongs in the conversation.</h2>
          <p>
            SweetBoy includes Private Vault in its privacy and security story. We keep the description grounded in what is confirmed, without adding unsupported certifications or guarantees.
          </p>
          <a className="sb-security-link" href="#faq">Explore the FAQs <ArrowRight aria-hidden="true" /></a>
        </div>
        <div className="sb-vault-visual" aria-label="Illustrative Private Vault panel">
          <div className="sb-vault-topline"><span><LockKeyhole aria-hidden="true" /> Private Vault</span><span className="sb-vault-menu">•••</span></div>
          <div className="sb-vault-lock"><ShieldCheck aria-hidden="true" /></div>
          <h3>Your private space</h3>
          <p>Private Vault</p>
          <div className="sb-vault-list">
            <span><FileText aria-hidden="true" /> Project notes</span>
            <span><FolderClosed aria-hidden="true" /> Shared documents</span>
            <span><Paperclip aria-hidden="true" /> Attachments</span>
          </div>
          <small>Illustrative interface</small>
        </div>
      </div>
    </section>
  );
}

function CollaborationSection() {
  return (
    <section className="sb-section sb-collaboration-section" aria-labelledby="collaboration-heading">
      <div className="sb-shell">
        <div className="sb-section-heading sb-collaboration-heading">
          <div>
            <p className="sb-kicker">One workspace, several ways to work</p>
            <h2 id="collaboration-heading">For the people behind every message.</h2>
          </div>
          <p className="sb-section-lede">Manage multiple SweetBoy-hosted mailboxes, share work through Team Inbox, and keep everyday details nearby.</p>
        </div>
        <div className="sb-collab-grid">
          <article className="sb-collab-panel sb-mailbox-panel">
            <div className="sb-panel-heading"><span className="sb-panel-icon"><Layers3 aria-hidden="true" /></span><span>Mailboxes</span></div>
            <h3>Keep work addresses together.</h3>
            <p>Manage multiple mailboxes hosted within the SweetBoy platform.</p>
            <div className="sb-address-list">
              <div><span className="sb-address-icon">A</span><span><strong>hello@company.example</strong><small>Personal mailbox</small></span><Check aria-hidden="true" /></div>
              <div><span className="sb-address-icon sb-address-cyan">S</span><span><strong>sales@company.example</strong><small>Business mailbox</small></span><ChevronRight aria-hidden="true" /></div>
            </div>
          </article>
          <article className="sb-collab-panel sb-team-panel">
            <div className="sb-panel-heading"><span className="sb-panel-icon"><UsersRound aria-hidden="true" /></span><span>Team Inbox</span></div>
            <h3>Make room for shared work.</h3>
            <p>A shared inbox experience for team email and collaboration.</p>
            <div className="sb-team-preview">
              <div className="sb-team-preview-title"><span>Team Inbox</span><span className="sb-team-label">SHARED</span></div>
              <div className="sb-team-message"><span className="sb-team-avatar">M</span><span><strong>New enquiry</strong><small>Can you send over the details?</small></span><span className="sb-team-time">09:18</span></div>
              <div className="sb-team-message"><span className="sb-team-avatar sb-team-avatar-alt">R</span><span><strong>Re: Partnership notes</strong><small>Added my comments to the thread.</small></span><span className="sb-team-time">Yesterday</span></div>
              <div className="sb-team-assignees"><span className="sb-team-person">M</span><span className="sb-team-person">R</span><span>Team correspondence</span></div>
            </div>
          </article>
        </div>
        <div className="sb-tool-strip" aria-label="Email workspace tools">
          <div><ContactRound aria-hidden="true" /><span>Contacts</span></div>
          <div><FolderClosed aria-hidden="true" /><span>Folders</span></div>
          <div><Paperclip aria-hidden="true" /><span>Attachments</span></div>
          <div><Inbox aria-hidden="true" /><span>Business mail</span></div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section className="sb-section sb-pricing-section" id="pricing">
      <div className="sb-shell">
        <div className="sb-section-heading sb-pricing-heading">
          <div>
            <p className="sb-kicker">Proposed plans</p>
            <h2>Find the right room for your work.</h2>
          </div>
          <p className="sb-section-lede">Five proposed options for different mailbox needs. No checkout or payment is enabled here.</p>
        </div>
        <div className="sb-pricing-grid">
          {plans.map((plan) => (
            <article className={`sb-plan-card${plan.featured ? " sb-plan-featured" : ""}`} key={plan.name}>
              {plan.featured && <span className="sb-plan-tag">Business</span>}
              <h3>{plan.name}</h3>
              <p className="sb-plan-storage"><Layers3 aria-hidden="true" /> Proposed storage <strong>{plan.storage}</strong></p>
              <p className="sb-plan-price"><strong>{plan.price}</strong><span>/ month</span></p>
              <Button asChild variant={plan.featured ? "default" : "outline"} className="sb-plan-button">
                <a href="#contact">Discuss {plan.name}</a>
              </Button>
            </article>
          ))}
        </div>
        <p className="sb-pricing-notice">Pricing and storage allowances are subject to final confirmation.</p>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="sb-section sb-faq-section" id="faq">
      <div className="sb-shell sb-faq-grid">
        <div className="sb-faq-intro">
          <p className="sb-kicker">Good to know</p>
          <h2>Questions, answered clearly.</h2>
          <p>What is confirmed, what is proposed, and what is not connected yet.</p>
          <span className="sb-faq-icon"><CircleHelp aria-hidden="true" /></span>
        </div>
        <Accordion type="single" collapsible className="sb-faq-list">
          {faqs.map((faq, index) => (
            <AccordionItem value={`faq-${index + 1}`} key={faq.question} className="sb-faq-item">
              <AccordionTrigger className="sb-faq-trigger">{faq.question}</AccordionTrigger>
              <AccordionContent className="sb-faq-answer">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function ContactSection() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const formData = new FormData(form);
    const result = contactSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    });

    if (!result.success) {
      event.preventDefault();
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        message: fieldErrors.message?.[0],
      });
      setNotice("");
      return;
    }

    setErrors({});
    if (!destinations.contact) {
      event.preventDefault();
      setNotice("Your details are valid, but this preview is not connected to a message destination. Nothing was sent.");
      return;
    }

    const nameField = form.elements.namedItem("name");
    const emailField = form.elements.namedItem("email");
    const messageField = form.elements.namedItem("message");
    if (nameField instanceof HTMLInputElement) nameField.value = result.data.name;
    if (emailField instanceof HTMLInputElement) emailField.value = result.data.email;
    if (messageField instanceof HTMLTextAreaElement) messageField.value = result.data.message;
  }

  return (
    <section className="sb-section sb-contact-section" id="contact">
      <div className="sb-shell sb-contact-grid">
        <div className="sb-contact-copy">
          <p className="sb-kicker">Let’s connect</p>
          <h2>Connect with SweetBoy team</h2>
          <p>Have a question about SweetBoy or the proposed plans? Leave a note for the team.</p>
          <div className="sb-contact-detail"><span><AtSign aria-hidden="true" /></span><div><strong>SweetBoy</strong><small>Professional business email, hosted within SweetBoy</small></div></div>
        </div>
        <form
          className="sb-contact-form"
          action={destinations.contact ?? undefined}
          method="post"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="sb-form-row">
            <div className="sb-form-field">
              <Label htmlFor="contact-name">Your name</Label>
              <Input
                id="contact-name"
                name="name"
                autoComplete="name"
                maxLength={100}
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                onChange={() => { setErrors((current) => ({ ...current, name: undefined })); setNotice(""); }}
              />
              {errors.name && <span className="sb-field-error" id="contact-name-error">{errors.name}</span>}
            </div>
            <div className="sb-form-field">
              <Label htmlFor="contact-email">Work email</Label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={255}
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                onChange={() => { setErrors((current) => ({ ...current, email: undefined })); setNotice(""); }}
              />
              {errors.email && <span className="sb-field-error" id="contact-email-error">{errors.email}</span>}
            </div>
          </div>
          <div className="sb-form-field">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea
              id="contact-message"
              name="message"
              rows={5}
              maxLength={1600}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              onChange={() => { setErrors((current) => ({ ...current, message: undefined })); setNotice(""); }}
            />
            {errors.message && <span className="sb-field-error" id="contact-message-error">{errors.message}</span>}
          </div>
          <div className="sb-form-footer">
            <Button type="submit" className="sb-submit-button">Submit inquiry <ArrowRight aria-hidden="true" /></Button>
            <p className="sb-form-note" role="status" aria-live="polite">{notice}</p>
          </div>
        </form>
      </div>
    </section>
  );
}

function FinalCtaSection() {
  return (
    <section className="sb-final-cta">
      <div className="sb-shell sb-final-cta-inner">
        <div>
          <p className="sb-kicker sb-kicker-light">Your work deserves its own inbox</p>
          <h2>Make room for business email that works your way.</h2>
        </div>
        <div className="sb-final-actions">
          <AccountAction
            label="Get started"
            destination={destinations.getStarted}
            fallback="#pricing"
            className="sb-button-large"
          />
          <a className="sb-final-link" href="#contact">Connect with SweetBoy <ArrowRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="sb-footer">
      <div className="sb-shell sb-footer-top">
        <div className="sb-footer-brand"><SiteLogo /><p>Professional business email, hosted within the SweetBoy platform.</p></div>
        <div className="sb-footer-links">
          <div><strong>Explore</strong><a href="#features">Features</a><a href="#security">Security</a><a href="#pricing">Pricing</a></div>
          <div><strong>Information</strong><a href="#faq">FAQ</a><a href="#contact">Contact</a><a href="#home">Back to top</a></div>
        </div>
      </div>
      <div className="sb-shell sb-footer-bottom">
        <p>© 2026 SweetBoy | eStore700 Limited. All rights reserved.</p>
        <span>SweetBoy</span>
      </div>
    </footer>
  );
}

export function SweetboyLandingPage() {
  return (
    <div className="sb-page">
      <SiteHeader />
      <main>
        <HeroSection />
        <ProductSection />
        <FeaturesSection />
        <OyoyoSection />
        <SecuritySection />
        <CollaborationSection />
        <PricingSection />
        <FaqSection />
        <ContactSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}