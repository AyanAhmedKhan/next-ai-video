import { getUploadAuthParams } from "@imagekit/next/server"

export async function GET() {

    try {
        const authenticationParamenters = getUploadAuthParams({
            privateKey: process.env.IMAGEKIT_PRIVATE_KEY as string, // Never expose this on client side
            publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY as string,
    
        })
    
        return Response.json
            ({
                ...authenticationParamenters,
                publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY
            })
    } catch (error) {
        console.error(error);
        return Response.json
            ({
               error: "Failed to get upload authentication parameters",
            }, { status: 500 })
    }
}