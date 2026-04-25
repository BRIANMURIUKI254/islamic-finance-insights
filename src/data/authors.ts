export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

export const authors: Author[] = [
  {
    id: "amina-rahman",
    name: "Dr. Amina Rahman",
    role: "Senior Markets Editor",
    bio: "Former Goldman Sachs analyst with 15 years covering Sukuk and GCC capital markets.",
    avatar: "https://i.pravatar.cc/200?img=47",
  },
  {
    id: "yusuf-malik",
    name: "Yusuf Malik",
    role: "Banking Correspondent",
    bio: "Reports on Islamic banking from Kuala Lumpur. CFA charterholder.",
    avatar: "https://i.pravatar.cc/200?img=12",
  },
  {
    id: "layla-hassan",
    name: "Layla Hassan",
    role: "Halal Investing Lead",
    bio: "Covers ESG and Shariah-screened equity strategies across MENA and Asia.",
    avatar: "https://i.pravatar.cc/200?img=45",
  },
  {
    id: "omar-siddiq",
    name: "Omar Siddiq",
    role: "Fintech & Crypto Editor",
    bio: "Tracks the intersection of Islamic finance, fintech, and digital assets.",
    avatar: "https://i.pravatar.cc/200?img=33",
  },
];
