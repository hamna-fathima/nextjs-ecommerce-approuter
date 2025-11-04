import React from 'react'
import Image from 'next/image'

export default function Contactus() {
  return (
    <div>
       <Image
        src="/images/contactus.jpg"       // image placed in public/images/about-us.jpg
        width={600}                      // adjust width as needed
        height={400}                     // adjust height to match aspect ratio
        alt="About us"
        style={{ maxWidth: "100%", height: "auto" }}
      />
       <p>Email: support@mystore.com</p>
    </div>
  )
}
