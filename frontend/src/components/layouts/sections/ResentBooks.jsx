import {Link} from "react-router-dom";
import Book from "../../book/Book.jsx";
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {Autoplay, Navigation, Pagination} from 'swiper/modules';

export default function ResentBooks({resentBooks = []}) {
    return (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-indigo-400">
                Just arrived this week
            </h2>
            <p className="mt-2 text-slate-400">
                Fresh on the shelves. Swipe to see them all.
            </p>

            {/* Swiper wrapper container */}
            <div className="mt-8 w-full">
                <Swiper
                    // spaceBetween={24} // Enforces gap between card slides
                    // slidesPerView={1}
                    breakpoints={{
                        // 480: {slidesPerView: 2, spaceBetween: 16},
                        // 640: {slidesPerView: 3, spaceBetween: 20},
                        // 1024: {slidesPerView: 4, spaceBetween: 24},
                        // 1280: {slidesPerView: 5, spaceBetween: 24},
                        480: {slidesPerView: 2},
                        640: {slidesPerView: 3},
                        1024: {slidesPerView: 4},
                        1280: {slidesPerView: 5},
                    }}
                    loop={resentBooks.length > 5}
                    centeredSlides={false}
                    autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                    }}
                    modules={[Autoplay]}
                    className="mySwiper pb-14!"
                >
                    {resentBooks.length > 0 &&
                        resentBooks.map((book) => (
                            <SwiperSlide
                                // slidesPerView="auto"
                                key={book._id}
                                className="flex! justify-center! items-stretch! h-auto!"
                            >
                                <div className="scale-85 origin-top">
                                    <Link to={`/book/${book._id}`}>
                                        <Book book={book} btn={false}/>
                                    </Link>
                                </div>
                            </SwiperSlide>
                        ))
                    }

                </Swiper>
            </div>
        </div>
    );
}