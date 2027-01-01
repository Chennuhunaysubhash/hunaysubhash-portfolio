import { Helmet } from 'react-helmet-async';

const siteConfig = {
  name: 'Hunay Subhash Chennu',
  title: 'Hunay Subhash Chennu | Senior Software Engineer',
  description: 'Senior Software Engineer with 4+ years of experience building scalable systems, microservices, and cloud-native applications. Expert in Java, Spring Boot, React, Kubernetes, and AWS.',
  url: 'https://Chennuhunaysubhash.github.io/my-portfolio1/',
  ogImage: 'https://chennuhunaysubhash.github.io/hunaysubhash-portfolio/og-image.png',
  twitterHandle: '@hunaysubhash',
  keywords: [
    'Senior Software Engineer',
    'Full Stack Developer',
    'Backend Engineer',
    'System Designer',
    'Java',
    'Spring Boot',
    'React',
    'Kubernetes',
    'AWS',
    'Microservices',
    'Cloud Native',
  ],
};

export function SEO({ 
  title, 
  description, 
  image, 
  url, 
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
  tags,
  noIndex = false,
  noFollow = false,
}) {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const pageDescription = description || siteConfig.description;
  const pageImage = image || siteConfig.ogImage;
  const pageUrl = url ? `${siteConfig.url}${url}` : siteConfig.url;
  const pageKeywords = tags ? [...siteConfig.keywords, ...tags] : siteConfig.keywords;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: 'Senior Software Engineer',
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    sameAs: [
      'https://www.linkedin.com/in/hunaysubhash-chennu',
      'https://github.com/Chennuhunaysubhash',
      'https://twitter.com/hunaysubhash',
    ],
    knowsAbout: siteConfig.keywords,
    worksFor: {
      '@type': 'Organization',
      name: 'TechCorp Solutions',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'JNTU Hyderabad',
    },
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={pageKeywords.join(', ')} />
      <meta name="author" content={siteConfig.name} />
      <meta name="robots" content={`${noIndex ? 'noindex' : 'index'}, ${noFollow ? 'nofollow' : 'follow'}`} />
      <link rel="canonical" href={pageUrl} />
      
      <meta property="og:type" content={type} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={`${siteConfig.url}${pageImage}`} />
      <meta property="og:site_name" content={siteConfig.name} />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {authors && authors.map((author, i) => <meta key={i} property="article:author" content={author} />)}
      {tags && tags.map((tag, i) => <meta key={i} property="article:tag" content={tag} />)}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={siteConfig.twitterHandle} />
      <meta name="twitter:creator" content={siteConfig.twitterHandle} />
      <meta name="twitter:url" content={pageUrl} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={`${siteConfig.url}${pageImage}`} />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>

      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" />
    </Helmet>
  );
}

export function StructuredData({ data }) {
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}