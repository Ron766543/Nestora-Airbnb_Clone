import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { FreeMode, Navigation, Pagination, Thumbs } from 'swiper/modules'
import SafeImg from './ui/SafeImg'

export default function ImageGallery({ images = [], title }) {
  const [thumbs, setThumbs] = useState(null)

  return (
    <div>
      <Swiper
        modules={[Navigation, Pagination, Thumbs]}
        navigation
        pagination={{ clickable: true }}
        thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
        className="card h-64 sm:h-[28rem]"
      >
        {images.map((image) => (
          <SwiperSlide key={image.publicId || image.url}>
            <SafeImg src={image.url} alt={title} className="h-full w-full object-cover" />
          </SwiperSlide>
        ))}
      </Swiper>

      {images.length > 1 && (
        <Swiper
          onSwiper={setThumbs}
          modules={[FreeMode, Thumbs]}
          slidesPerView={4.3}
          spaceBetween={10}
          freeMode
          watchSlidesProgress
          className="thumb-strip mt-3"
          breakpoints={{ 640: { slidesPerView: 6.3 } }}
        >
          {images.map((image) => (
            <SwiperSlide key={image.publicId || image.url} className="overflow-hidden rounded-xl border border-slate-200">
              <SafeImg src={image.url} alt="" className="h-16 w-full object-cover" />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  )
}
