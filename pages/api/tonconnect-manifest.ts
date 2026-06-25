import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const host = req.headers.host || 'localhost:3000';
  const protocol = host.startsWith('localhost') || host.startsWith('127.0.0.1') ? 'http' : 'https';
  const baseUrl = `${protocol}://${host}`;

  res.status(200).json({
    url: baseUrl,
    name: 'Getgems Clone',
    iconUrl: `${baseUrl}/favicon.ico`,
    termsOfUseUrl: `${baseUrl}/terms-of-service`,
    privacyPolicyUrl: `${baseUrl}/privacy-policy`,
  });
}
