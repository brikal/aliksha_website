// Sanity Studio page
// NOTE: This route requires server mode (not compatible with output: 'export')
// For static export, use the hosted Sanity Studio at your-project.sanity.studio

'use client'

export default function StudioPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="text-center">
                <h1 className="text-2xl font-semibold text-gray-800">Sanity Studio</h1>
                <p className="mt-2 text-gray-500">
                    The Sanity Studio requires server-side rendering.
                </p>
                <p className="mt-1 text-sm text-gray-400">
                    Please access the hosted studio at your Sanity project URL,
                    or switch to server mode deployment to use this route.
                </p>
            </div>
        </div>
    )
}
