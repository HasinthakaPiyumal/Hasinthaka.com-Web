import React from 'react'
import Photo384 from "@/assets/images/hasinthaka-384.webp"
import Photo600 from "@/assets/images/hasinthaka-600.webp"

const ProfilePhoto = ({ priority = false }: { priority?: boolean }) => (
    // next/image can't resize in a static export, so the sizes are pre-generated
    // eslint-disable-next-line @next/next/no-img-element
    <img
        src={Photo384.src}
        srcSet={`${Photo384.src} 384w, ${Photo600.src} 600w`}
        sizes="192px"
        width={Photo384.width}
        height={Photo384.height}
        alt="Hasinthaka Piyumal"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="absolute transition-transform duration-500 group-hover:scale-110"
        style={{ transform: `translate(0, -15px)`, transformOrigin: 'center' }}
    />
)

export default ProfilePhoto
