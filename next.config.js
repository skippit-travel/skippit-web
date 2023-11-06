/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		domains: [
			'local.skippit.com',
			'skippitravel.com',
			'stg.skippitravel.com'
		]
	},
	experimental: {
		serverActions: true,
	},
	output: 'standalone'
}

module.exports = nextConfig
