/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'standalone',
	compiler: {
		styledComponents: true,
	},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'local.skippit.com',
				pathname: '**',
			},
			{
				protocol: 'https',
				hostname: 'skippitravel.com',
				pathname: '**',
			},
			{
				protocol: 'https',
				hostname: 'stg.skippitravel.com',
				pathname: '**',
			},
			{
				protocol: 'https',
				hostname: 'skippit.gr',
				pathname: '**',
			},
			{
				protocol: 'https',
				hostname: 'stg.skippit.gr',
				pathname: '**',
			}
		]
	}
}

module.exports = nextConfig
