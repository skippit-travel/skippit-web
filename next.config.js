/** @type {import('next').NextConfig} */
const nextConfig = {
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
			}
		]
	},
	output: 'standalone'
}

module.exports = nextConfig
