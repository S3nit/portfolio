// Use a public issuer URL for real records. Empty URLs open the sample image.
export const credentials: {
  name: string;
  issuer: string;
  logo: string;
  image: string;
  issued: string;
  url: string;
  sample: boolean;
  skills: { label: string; href: string }[];
}[] = [
  {
    "name": "Embedded Systems Fundamentals",
    "issuer": "Circuit Lab",
    "logo": "credentials/embedded-logo.svg",
    "image": "credentials/embedded-sample.svg",
    "issued": "",
    "url": "",
    "sample": true,
    "skills": [
      {
        "label": "Electronics",
        "href": "#skill-electronics"
      },
      {
        "label": "Embedded systems",
        "href": "#skill-embedded-systems"
      },
      {
        "label": "Programming",
        "href": "#skill-programming"
      }
    ]
  },
  {
    "name": "Typography and Visual Identity",
    "issuer": "Form Studio",
    "logo": "credentials/type-logo.svg",
    "image": "credentials/type-sample.svg",
    "issued": "",
    "url": "",
    "sample": true,
    "skills": [
      {
        "label": "Design",
        "href": "#skill-design"
      },
      {
        "label": "Typography and visual identity",
        "href": "#skill-typography-and-visual-identity"
      }
    ]
  }
];
