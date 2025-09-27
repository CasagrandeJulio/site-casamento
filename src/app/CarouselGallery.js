"use client";
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";

const imageList = [
  "IMG-20240624-WA0007.jpg",
  "IMG-20240809-WA0021.jpeg",
  "IMG-20240817-WA0073.jpg",
  "IMG-20241110-WA0041.jpg",
  "IMG-20241217-WA0055.jpg",
  "IMG_20240727_103044508_HDR.jpg",
  "IMG_20240818_121241935.jpg",
  "IMG_20240831_115719171_MF_PORTRAIT.jpg",
  "IMG_20241026_180231490.jpg",
  "IMG_20241027_185452480.jpg",
  "IMG_20241126_195709393.jpg",
  "IMG_20241225_003755054.jpg",
  "IMG_20250125_165415581.jpg",
  "IMG_20250309_112602605.jpg",
  "IMG_20250407_151056067_HDR.jpg",
  "IMG_20250420_185206534_HDR.jpg",
  "IMG_20250621_134632779_HDR.jpg",
  "IMG_20250720_125827923_HDR.jpg",
  "IMG_20250727_134109996.jpg",
  "IMG_20250727_153310354_HDR.jpg",
  "Screenshot_20241215_173224_WhatsApp.jpg"
];

export default function CarouselGallery() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <Carousel showThumbs={false} infiniteLoop={true} autoPlay={true} interval={3000}>
        {imageList.map((img, idx) => (
          <img
            key={img}
            src={`/fotos/${img}`}
            alt={img}
            className="rounded-lg shadow-md"
          />
        ))}
      </Carousel>
    </div>
  );
}
