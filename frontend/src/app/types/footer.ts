export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  icon: string;
  href: string;
  label: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  info: string;
  liveChat: string;
}

export interface FooterData {
  columns: FooterColumn[];
  contact: ContactInfo;
  socialLinks: SocialLink[];
  copyright: string;
}
